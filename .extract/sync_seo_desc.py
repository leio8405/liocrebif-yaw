# -*- coding: utf-8 -*-
"""把 seo_override.json 的 seoDesc / seoTitle 精确同步进 src/data/products/*.ts

为什么不用 gen_ts.py 重跑：gen_ts 会把 devices.ts 回退到 V3.0 规格
（V4.0 是直接改 .ts 提交的，产品目录 md 源已不存在），故只能定点同步。

为什么不能按 slug 匹配：devices.ts 里 LKF-G652 的三个型号共用 slug 'lkf-g652'
（slug 由 model 推导时撞车），按 slug 匹配会错配覆盖。→ 一律按块内 model 定位，
并要求 seo_override 里存在同名 slug 才动。

用法: python sync_seo_desc.py [--check]
  --check 只报告差异，不写入
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PROD_DIR = os.path.join(ROOT, "src", "data", "products")

ov = json.load(open(os.path.join(HERE, "seo_override.json"), encoding="utf-8"))
CHECK = "--check" in sys.argv


def slugify(model):
    return re.sub(r"\s+", "-", model.lower())


total, changed_files = 0, []
for fn in sorted(os.listdir(PROD_DIR)):
    if not fn.endswith(".ts") or fn in ("types.ts", "index.ts", "slug.ts"):
        continue
    path = os.path.join(PROD_DIR, fn)
    raw = open(path, encoding="utf-8", newline="").read()
    nl = "\r\n" if "\r\n" in raw else "\n"
    lines = raw.split(nl)
    out, n, i = [], 0, 0
    while i < len(lines):
        m = re.match(r"^    model: '([^']+)',$", lines[i])
        if not m:
            out.append(lines[i])
            i += 1
            continue
        # 块尾 = 下一个 '  {'
        end = len(lines)
        for j in range(i + 1, len(lines)):
            if lines[j].rstrip() == "  {":
                end = j
                break
        block = "\n".join(lines[i:end])
        sm = re.search(r"^    slug: '([^']+)',$", block, re.M)
        slug = sm.group(1) if sm else slugify(m.group(1))
        target = ov.get(slug)
        for j in range(i, end):
            if target:
                for field in ("seoDesc", "seoTitle"):
                    fm = re.match(r"^    %s: '(.*)',$" % field, lines[j])
                    if fm and fm.group(1) != target[field]:
                        lines[j] = "    %s: '%s'," % (field, target[field])
                        n += 1
            out.append(lines[j])
        i = end
    if n:
        changed_files.append((fn, n))
        total += n
        if not CHECK:
            open(path, "w", encoding="utf-8", newline="").write(nl.join(out))

print(("待同步" if CHECK else "已同步") + ":", changed_files, "共", total, "处")
