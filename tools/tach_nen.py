"""Tách nền ảnh thú Gemini vẽ: nền xanh #00FF00 hoặc hồng #FF00FF.

Cách dùng: python3 tach_nen.py <thư mục ảnh gốc> <thư mục ra> [cỡ=256]
- Tách nền theo độ lệch màu so với nền (giữ viền mịn, khử ám màu nền ở mép)
- Bỏ dấu ngôi sao nhỏ ở góc phải dưới của ảnh Gemini
- Cắt sát con thú, đặt vào khung vuông: căn giữa ngang, chân sát đáy
"""
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage


def key_info(rgb):
    h, w, _ = rgb.shape
    pts = [rgb[2:8, 2:8], rgb[2:8, w - 8:w - 2], rgb[h - 8:h - 2, 2:8], rgb[h - 8:h - 2, w - 8:w - 2]]
    k = np.mean([p.reshape(-1, 3).mean(0) for p in pts], axis=0)
    kind = 'green' if k[1] > k[0] + 80 and k[1] > k[2] + 80 else 'magenta'
    return k, kind


def score(arr, kind):
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    if kind == 'green':
        return g - np.maximum(r, b)
    return np.minimum(r, b) - g


def remove_bg(rgb):
    k, kind = key_info(rgb)
    s = score(rgb, kind)
    ks = float(score(k[None, None, :], kind)[0, 0])
    lo, hi = 0.17 * ks, 0.85 * ks
    a = 1.0 - np.clip((s - lo) / (hi - lo), 0, 1)
    # Gỡ phần màu nền trộn vào pixel bán trong suốt
    safe = np.maximum(a, 1e-3)[..., None]
    f = (rgb - (1 - a[..., None]) * k[None, None, :]) / safe
    f = np.clip(f, 0, 255)
    # Khử ám màu nền: bán trong suốt khử hết, pixel đặc chỉ khử phần lố
    sf = score(f, kind)
    spill = np.where(a < 0.999, np.maximum(sf, 0), np.maximum(sf - 25, 0))
    if kind == 'green':
        f[..., 1] -= spill
    else:
        f[..., 0] -= spill
        f[..., 2] -= spill
    f = np.clip(f, 0, 255)
    a[a < 0.04] = 0
    return f, a, kind


def drop_corner_mark(a):
    """Bỏ các mảng nhỏ nằm gọn trong góc phải dưới (dấu ngôi sao của ảnh Gemini)."""
    h, w = a.shape
    lab, n = ndimage.label(a > 0.08, structure=np.ones((3, 3)))
    if n == 0:
        return a, 0
    removed = 0
    sizes = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
    biggest = sizes.max()
    for i, sl in enumerate(ndimage.find_objects(lab), start=1):
        ys, xs = sl
        if xs.start >= 0.84 * w and ys.start >= 0.84 * h and sizes[i - 1] < 0.02 * biggest:
            a[lab == i] = 0
            removed += 1
    return a, removed


def fit_square(f, a, size):
    ys, xs = np.where(a > 0.1)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.dstack([f, a * 255]).astype(np.uint8)
    crop = Image.fromarray(rgba[y0:y1, x0:x1], 'RGBA')
    bw, bh = crop.size
    side = int(max(bw, bh) * 1.05)
    sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    sq.paste(crop, ((side - bw) // 2, side - bh - int(side * 0.015)))
    out = sq.convert('RGBa').resize((size, size), Image.LANCZOS).convert('RGBA')
    return out


def main():
    src, dst = sys.argv[1], sys.argv[2]
    size = int(sys.argv[3]) if len(sys.argv) > 3 else 256
    os.makedirs(dst, exist_ok=True)
    for name in sorted(os.listdir(src)):
        if not name.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            continue
        im = Image.open(os.path.join(src, name)).convert('RGB')
        rgb = np.asarray(im).astype(np.float32)
        f, a, kind = remove_bg(rgb)
        a, removed = drop_corner_mark(a)
        out = fit_square(f, a, size)
        stem = os.path.splitext(name)[0]
        out.save(os.path.join(dst, stem + '.png'), optimize=True)
        print(f'{stem}: nền {kind}, bỏ {removed} dấu góc')


if __name__ == '__main__':
    main()
