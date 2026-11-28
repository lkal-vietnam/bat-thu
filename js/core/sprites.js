// =============================================================
// ẢNH THÚ VÀ ẢNH NỀN
// Game tự tìm ảnh PNG theo mã thú:
//   assets/monsters/<mã thú>.png       (ví dụ assets/monsters/hoa_khuyen.png)
//   assets/backgrounds/<mã vùng>.png   (dong_co, rung_sau)
// Ảnh thú nên: nền trong suốt, hướng mặt sang TRÁI, vuông (vd 256x256).
// Chưa có ảnh thì game vẽ hình giữ chỗ bằng code.
// =============================================================
window.G = window.G || {};

(function () {
  G.sprites = {
    images: {},
    _icons: {},

    load() {
      const jobs = [];
      for (const id in G.MONSTERS) jobs.push(this._try('mon:' + id, `assets/monsters/${id}.png`));
      for (const z of G.MAP.zones) jobs.push(this._try('bg:' + z.id, `assets/backgrounds/${z.id}.png`));
      return Promise.all(jobs);
    },

    _try(key, src) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => { this.images[key] = img; resolve(); };
        img.onerror = () => { this.images[key] = null; resolve(); };
        img.src = src;
      });
    },

    // Vẽ thú: cx = tâm ngang, by = vị trí chân (đáy), size = cỡ khung
    // o.faceRight: quay mặt sang phải | o.white: 0–1 phủ trắng | o.alpha | o.t: thời gian (để nhún nhảy)
    drawMonster(ctx, id, cx, by, size, o = {}) {
      const alpha = o.alpha ?? 1;
      if (alpha <= 0) return;
      if (o.white > 0) {
        const S = Math.ceil(size * 1.9);
        const c = this._off || (this._off = document.createElement('canvas'));
        c.width = S; c.height = S;
        const oc = c.getContext('2d');
        this._raw(oc, id, S / 2, S - 6, size, o);
        oc.globalCompositeOperation = 'source-atop';
        oc.fillStyle = `rgba(255,255,255,${o.white})`;
        oc.fillRect(0, 0, S, S);
        oc.globalCompositeOperation = 'source-over';
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(c, cx - S / 2, by - S + 6);
        ctx.restore();
        return;
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      this._raw(ctx, id, cx, by, size, o);
      ctx.restore();
    },

    _raw(ctx, id, cx, by, size, o) {
      const sp = G.MONSTERS[id];
      const img = this.images['mon:' + id];
      const t = o.t || 0;
      if (img) {
        // Ảnh thật đã tự thể hiện độ to nhỏ, nên chỉ phóng thêm một nửa hệ số scale
        const sc = (sp.look && sp.look.scale) || 1;
        const s = size * 1.05 * (1 + (sc - 1) * 0.5);
        const r = Math.min(s / img.width, s / img.height);
        const w = img.width * r, h = img.height * r;
        G.art.ell(ctx, cx, by - 2, w * 0.36, 7, 'rgba(0,0,0,0.22)');
        ctx.save();
        ctx.translate(cx, by + Math.sin(t * 3) * 1.6);
        if (o.faceRight) ctx.scale(-1, 1);
        ctx.drawImage(img, -w / 2, -h, w, h);
        ctx.restore();
      } else {
        G.art.monster(ctx, sp, cx, by, size, !!o.faceRight, t);
      }
    },

    // Ảnh nhỏ dùng trong menu (đường dẫn ảnh hoặc data URL)
    icon(id) {
      const img = this.images['mon:' + id];
      if (img) return img.src;
      if (this._icons[id]) return this._icons[id];
      const c = document.createElement('canvas');
      c.width = 128; c.height = 128;
      G.art.monster(c.getContext('2d'), G.MONSTERS[id], 64, 122, 88, false, 0);
      return (this._icons[id] = c.toDataURL());
    },

    // Vẽ ảnh phủ kín khung (dùng cho ảnh nền trận đấu)
    drawCover(ctx, img, x, y, w, h) {
      const r = Math.max(w / img.width, h / img.height);
      const iw = img.width * r, ih = img.height * r;
      ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    },
  };
})();
