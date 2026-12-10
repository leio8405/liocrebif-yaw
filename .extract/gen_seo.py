# -*- coding: utf-8 -*-
"""生成 sitemap.xml + robots.txt（自动化任务每日调用，确保新文章自动进 sitemap）

两个数据源必须与站点实际生成的路由一致：
- 产品：src/data/products/*.ts（站点真实渲染的产品集，slug 用连字符代替空格）
- 文章：src/data/resources.ts（仅当文章对象含 zh 内容时才收录中文页）

lastmod 语义：每个 URL 的 lastmod = 该页「源内容最后被修改的日期」，不是脚本运行日期。
旧版给所有 URL 写同一个 TODAY → 全站每天都在「更新」，Google 无法区分新旧，
lastmod 信号作废。这里改为按内容块逐行取真实修改时间（见 lastmod 段）。
"""
import re, os, subprocess
from datetime import date, datetime

BASE = "https://www.liocrebif-yaw.top"
TODAY = date.today().isoformat()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def slugify(model):
    """型号 -> URL slug（与 src/data/products/slug.ts 保持一致）"""
    return re.sub(r"\s+", "-", model.lower())


# ─────────────────────────────────────────────────────────────
# lastmod：按内容块取真实最后修改日期
#   - git blame 按行给出每行最后被修改的提交时间
#   - 未提交的行（本次刚写入的新文章/新规格）blame 返回文件 mtime
#     = 内容实际被改动的时刻，正是我们要的（本脚本在 commit 之前跑，
#     所以 git commit 日期永远滞后一轮，不能用）
#   - git 不可用时回退到文件 mtime
# ─────────────────────────────────────────────────────────────
BLAME_CACHE = {}


def blame_dates(rel_path):
    """{行号(1-based): 'YYYY-MM-DD'}；失败返回 None"""
    if rel_path in BLAME_CACHE:
        return BLAME_CACHE[rel_path]
    result = None
    try:
        r = subprocess.run(
            ["git", "blame", "--line-porcelain", "--", rel_path],
            cwd=ROOT, capture_output=True, text=True,
            encoding="utf-8", errors="replace", timeout=120,
        )
        if r.returncode == 0:
            dates, lines, i = {}, r.stdout.split("\n"), 0
            while i < len(lines):
                parts = lines[i].split()
                if len(parts) >= 3 and len(parts[0]) == 40:
                    ts, j = None, i + 1
                    while j < len(lines) and not lines[j].startswith("\t"):
                        if lines[j].startswith("author-time "):
                            ts = int(lines[j].split()[1])
                        j += 1
                    if ts:
                        dates[int(parts[2])] = datetime.fromtimestamp(ts).date().isoformat()
                    i = j + 1
                    continue
                i += 1
            result = dates or None
    except Exception:
        result = None
    BLAME_CACHE[rel_path] = result
    return result


def file_mtime_date(abs_path):
    try:
        return datetime.fromtimestamp(os.path.getmtime(abs_path)).date().isoformat()
    except OSError:
        return TODAY


def rel_of(abs_path):
    return os.path.relpath(abs_path, ROOT).replace("\\", "/")


def block_lastmod(abs_path, rel_path, start, end):
    """内容块 [start,end]（1-based 闭区间）的最后修改日期"""
    dates = blame_dates(rel_path)
    if dates:
        hits = [dates[ln] for ln in range(start, end + 1) if ln in dates]
        if hits:
            return max(hits)
    return file_mtime_date(abs_path)


def file_lastmod(abs_path):
    """整个文件最后修改日期（blame 取全部行的最大值）"""
    dates = blame_dates(rel_of(abs_path))
    if dates:
        return max(dates.values())
    return file_mtime_date(abs_path)


def deps_lastmod(abs_files):
    """一组文件的最后修改日期取最大（静态页用）"""
    out = []
    for abs_path in abs_files:
        if not os.path.exists(abs_path):
            continue
        dates = blame_dates(rel_of(abs_path))
        if dates:
            out.extend(dates.values())
        else:
            out.append(file_mtime_date(abs_path))
    return max(out) if out else TODAY


IMPORT_RE = re.compile(r"""(?:from|import)\s+['"](\.[^'"]+)['"]""")


def resolve_deps(entry_abs, depth=0, seen=None):
    """递归解析 .astro/.ts 的相对 import，收集依赖文件绝对路径"""
    if seen is None:
        seen = set()
    if depth > 3 or entry_abs in seen:
        return []
    seen.add(entry_abs)
    found = []
    try:
        src = open(entry_abs, encoding="utf-8").read()
    except OSError:
        return found
    base = os.path.dirname(entry_abs)
    for spec in IMPORT_RE.findall(src):
        target = os.path.normpath(os.path.join(base, spec))
        cands = [target, target + ".ts", target + ".astro",
                 os.path.join(target, "index.ts")]
        for c in cands:
            if os.path.isfile(c):
                found.append(c)
                found.extend(resolve_deps(c, depth + 1, seen))
                break
    return found


# 1. 产品详情页：以站点数据为准（型号含空格→连字符；同型号多规格用条目自带的 slug）
#    同时记录每个 slug 的源文件与行范围，供 lastmod 取该产品的真实修改时间
prod_dir = os.path.join(ROOT, "src", "data", "products")
products = {}          # slug -> (abs_file, rel, start_line, end_line)
for fn in sorted(os.listdir(prod_dir)):
    if not fn.endswith(".ts") or fn in ("types.ts", "index.ts", "slug.ts"):
        continue
    ts_path = os.path.join(prod_dir, fn)
    ts = open(ts_path, encoding="utf-8").read()
    ts_lines = ts.split("\n")
    rel = rel_of(ts_path)
    # 以「  {」开头的块为一个产品条目
    starts = [i for i, l in enumerate(ts_lines) if l.rstrip() == "  {"]
    for bi, s in enumerate(starts):
        e = (starts[bi + 1] - 1) if bi + 1 < len(starts) else len(ts_lines) - 1
        block = "\n".join(ts_lines[s:e + 1])
        m = re.search(r"^\s{4}model: '([^']+)'", block, re.M)
        if not m:
            continue
        sl = re.search(r"^\s{4}slug: '([^']+)'", block, re.M)
        slug = sl.group(1) if sl else slugify(m.group(1))
        products.setdefault(slug, (ts_path, rel, s + 1, e + 1))

# 2. 资源文章：slug + 是否有中文版 + EN/ZH 各自的行范围
articles = {}          # slug -> {"zh": bool, "file","rel","en_start","en_end","zh_start","zh_end"}
ts_path = os.path.join(ROOT, "src", "data", "resources.ts")
if os.path.exists(ts_path):
    ts = open(ts_path, encoding="utf-8").read()
    ts_lines = ts.split("\n")
    rel = rel_of(ts_path)
    starts = [i for i, l in enumerate(ts_lines) if l.rstrip() == "  {"]
    for bi, s in enumerate(starts):
        e = (starts[bi + 1] - 1) if bi + 1 < len(starts) else len(ts_lines) - 1
        block = "\n".join(ts_lines[s:e + 1])
        m = re.search(r"^\s{4}slug: '([^']+)'", block, re.M)
        if not m:
            continue
        slug = m.group(1)
        # zh 子块起点（zh 是对象最后一个字段，其后到块尾即中文内容）
        zh_start = None
        for i in range(s, e + 1):
            if ts_lines[i].rstrip() == "    zh: {":
                zh_start = i
                break
        articles[slug] = {
            "zh": zh_start is not None,
            "file": ts_path, "rel": rel,
            "en_start": s + 1,
            "en_end": (zh_start if zh_start is not None else e + 1),
            "zh_start": (zh_start + 1) if zh_start is not None else None,
            "zh_end": e + 1,
        }


def page_file_for(path, zh=False):
    """静态路径 -> 对应 .astro 源文件绝对路径（找不到返回 None）"""
    pages = os.path.join(ROOT, "src", "pages")
    if zh:
        pages = os.path.join(pages, "zh")
    if path == "/":
        cands = [os.path.join(pages, "index.astro")]
    elif path.endswith("/"):
        cands = [os.path.join(pages, path.strip("/"), "index.astro"),
                 os.path.join(pages, path.strip("/") + ".astro")]
    else:
        cands = [os.path.join(pages, path.strip("/") + ".astro")]
    for c in cands:
        if os.path.isfile(c):
            return c
    return None


# 3. 组装 URL（每条带真实 lastmod）
static_pages = ["/", "/about/", "/contact/", "/products/",
                "/products/fog-gyroscopes/", "/products/mems-gyroscopes/", "/products/imu/",
                "/products/inertial-navigation-systems/", "/products/accelerometers/", "/products/fiber-optic/",
                "/resources/", "/catalog/"]
urls = []
for p in static_pages:
    pri = "1.0" if p == "/" else ("0.9" if p in ("/products/", "/resources/", "/catalog/") else "0.8")
    for zh in (False, True):
        pf = page_file_for(p, zh=zh)
        # 静态页内容 = 页面文件 + 它递归依赖的数据文件
        lm = deps_lastmod([pf] + resolve_deps(pf)) if pf else TODAY
        urls.append((BASE + ("/zh" + p if zh else p), pri, lm))

tpl_model = os.path.join(ROOT, "src", "pages", "products", "[model].astro")
tpl_model_zh = os.path.join(ROOT, "src", "pages", "zh", "products", "[model].astro")
for slug in sorted(products):
    abs_f, rel_f, s, e = products[slug]
    lm_en = max(block_lastmod(abs_f, rel_f, s, e), file_lastmod(tpl_model))
    lm_zh = max(lm_en, file_lastmod(tpl_model_zh))
    urls.append((f"{BASE}/products/{slug}/", "0.7", lm_en))
    urls.append((f"{BASE}/zh/products/{slug}/", "0.7", lm_zh))

tpl_article = os.path.join(ROOT, "src", "pages", "resources", "[slug].astro")
tpl_article_zh = os.path.join(ROOT, "src", "pages", "zh", "resources", "[slug].astro")
for sl in sorted(articles):
    info = articles[sl]
    lm_en = max(block_lastmod(info["file"], info["rel"], info["en_start"], info["en_end"]),
                file_lastmod(tpl_article))
    urls.append((f"{BASE}/resources/{sl}/", "0.7", lm_en))
    if info["zh"]:
        lm_zh = max(block_lastmod(info["file"], info["rel"], info["zh_start"], info["zh_end"]),
                    file_lastmod(tpl_article_zh))
        urls.append((f"{BASE}/zh/resources/{sl}/", "0.7", lm_zh))

xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for loc, pri, lm in urls:
    xml.append(f'  <url><loc>{loc}</loc><lastmod>{lm}</lastmod><priority>{pri}</priority></url>')
xml.append('</urlset>')
open(os.path.join(ROOT, "public", "sitemap.xml"), "w", encoding="utf-8").write("\n".join(xml))

robots = (
    "User-agent: *\nAllow: /\n"
    "\n# AI crawlers explicitly allowed (GEO)\n"
    "User-agent: GPTBot\nAllow: /\n"
    "\nUser-agent: ClaudeBot\nAllow: /\n"
    "\nUser-agent: PerplexityBot\nAllow: /\n"
    "\nUser-agent: Google-Extended\nAllow: /\n"
    f"\nSitemap: {BASE}/sitemap.xml\n"
)
open(os.path.join(ROOT, "public", "robots.txt"), "w", encoding="utf-8").write(robots)

lm_dist = {}
for _loc, _pri, _lm in urls:
    lm_dist[_lm] = lm_dist.get(_lm, 0) + 1
print(f"sitemap: {len(urls)} URLs | 产品 {len(products)} | "
      f"文章 {len(articles)}（含中文 {sum(1 for v in articles.values() if v['zh'])}）| {TODAY}")
print(f"lastmod 分布（{len(lm_dist)} 个不同日期，Top8）: "
      + " | ".join(f"{d}×{n}" for d, n in sorted(lm_dist.items(), reverse=True)[:8]))

# 同步重建 _redirects：新增文章若无中文版，其 /zh/ 页必须 301 到英文原文，否则成 404
try:
    import runpy
    runpy.run_path(os.path.join(ROOT, ".extract", "gen_redirects.py"), run_name="__main__")
except Exception as e:
    print(f"[warn] _redirects 重建失败，需手动跑 gen_redirects.py：{e}")
