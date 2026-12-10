# -*- coding: utf-8 -*-
"""生成首页图片尺寸表 src/data/image-dims.json（供 <img width/height> 用，消除 CLS）

只收录 public/images 下真实存在的图，尺寸从 PNG/JPG 头读出。
用法: python gen_image_dims.py
"""
import json, os, struct

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, "public", "images")
OUT = os.path.join(ROOT, "src", "data", "image-dims.json")


def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    if head[:8] != b"\x89PNG\r\n\x1a\n":
        return None
    w, h = struct.unpack(">II", head[16:24])
    return w, h


def jpg_size(path):
    with open(path, "rb") as f:
        data = f.read()
    i = 2
    while i < len(data) - 9:
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB):
            h, w = struct.unpack(">HH", data[i + 5:i + 9])
            return w, h
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            i += 2
            continue
        seg = struct.unpack(">H", data[i + 2:i + 4])[0]
        i += 2 + seg
    return None


dims = {}
for dirpath, _dirs, files in os.walk(IMG_DIR):
    for fn in files:
        p = os.path.join(dirpath, fn)
        rel = "/" + os.path.relpath(p, os.path.join(ROOT, "public")).replace("\\", "/")
        size = png_size(p) if fn.lower().endswith(".png") else (jpg_size(p) if fn.lower().endswith((".jpg", ".jpeg")) else None)
        if size:
            dims[rel] = {"w": size[0], "h": size[1]}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(dims, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1, sort_keys=True)
print("已写 %s：%d 张图" % (os.path.relpath(OUT, ROOT), len(dims)))