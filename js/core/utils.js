// Các hàm tiện ích dùng chung
window.G = window.G || {};

G.util = {
  randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  chance(p) {
    return Math.random() < p;
  },
  clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  },
  // Chọn ngẫu nhiên theo trọng số: [{ weight: 30, ... }, ...]
  pickWeighted(list) {
    const total = list.reduce((s, e) => s + (e.weight || 1), 0);
    let r = Math.random() * total;
    for (const e of list) {
      r -= e.weight || 1;
      if (r < 0) return e;
    }
    return list[list.length - 1];
  },
  wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  },
  clone(o) {
    return JSON.parse(JSON.stringify(o));
  },
  // Làm sáng (amt > 0) hoặc tối (amt < 0) một màu #rrggbb
  shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round(r + (t - r) * p);
    g = Math.round(g + (t - g) * p);
    b = Math.round(b + (t - b) * p);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  },
  esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = (h ^ (h >>> 13)) * 1274126177;
    return (h ^ (h >>> 16)) >>> 0;
  },
  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  },
};
