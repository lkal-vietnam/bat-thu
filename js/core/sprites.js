// =============================================================
// ẢNH THÚ VÀ ẢNH NỀN
// Game tự tìm ảnh PNG theo mã thú:
//   assets/monsters/<mã thú>.png       (ví dụ assets/monsters/hoa_khuyen.png)
//   assets/monsters/<mã thú>_bien_di.png  (ảnh riêng cho thú biến dị, không bắt buộc)
//   assets/backgrounds/<mã vùng>.png   (dong_co, rung_sau)
// Thú biến dị chưa có ảnh riêng thì game tự đổi màu ảnh thường.
// Ảnh thú nên: nền trong suốt, hướng mặt sang TRÁI, vuông (vd 256x256).
// Chưa có ảnh thì game vẽ hình giữ chỗ bằng code.
// =============================================================
window.G = window.G || {};

(function () {
  G.sprites = {
    images: {},
    _icons: {},
    _var: {},

    load() {
      const jobs = [];
      for (const id in G.MONSTERS) {
        jobs.push(this._try('mon:' + id, `assets/monsters/${id}.png`));
        if (G.Mon.canBeVariant(id)) jobs.push(this._try('monv:' + id, `assets/monsters/${id}_bien_di.png`));
      }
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
      const t = o.t || 0;
      let img = this.images['mon:' + id];
      if (o.variant != null) {
        img = this.images['monv:' + id] || this._variant(id, o.variant, size);
        if (img && img.isProc) {
          // hình giữ chỗ đã đổi màu, vẽ lại với nhún nhảy
          G.art.ell(ctx, cx, by - 2, size * 0.36, 7, 'rgba(0,0,0,0.22)');
          ctx.save();
          ctx.translate(cx, by + Math.sin(t * 3) * 1.6);
          if (o.faceRight) ctx.scale(-1, 1);
          ctx.drawImage(img, -img.width / 2, -img.height + 6);
          ctx.restore();
          return;
        }
      }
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

    // Tạo bản đổi màu cho thú biến dị (lưu sẵn). Ưu tiên đổi từng điểm ảnh,
    // nếu trình duyệt chặn (mở bằng file://) thì dùng ctx.filter.
    _variant(id, hue, size) {
      const img = this.images['mon:' + id];
      const key = id + ':' + (img ? 'img' : size);
      if (key in this._var) return this._var[key];
      const c = document.createElement('canvas');
      const cx = c.getContext('2d');
      const paint = (g) => {
        if (img) g.drawImage(img, 0, 0);
        else G.art.monster(g, G.MONSTERS[id], c.width / 2, c.height - 6, size, false, 0);
      };
      if (img) { c.width = img.width; c.height = img.height; }
      else { c.width = c.height = Math.ceil(size * 1.9); }
      let ok = false;
      paint(cx);
      try {
        const d = cx.getImageData(0, 0, c.width, c.height);
        this._hueShift(d.data, hue, 1.25);
        cx.putImageData(d, 0, 0);
        ok = true;
      } catch (e) {
        if ('filter' in cx) {
          cx.clearRect(0, 0, c.width, c.height);
          cx.filter = `hue-rotate(${hue}deg) saturate(1.25)`;
          paint(cx);
          cx.filter = 'none';
          ok = true;
        }
      }
      if (!ok) return (this._var[key] = img || null);
      c.isProc = !img;
      return (this._var[key] = c);
    },

    // Xoay màu giống CSS hue-rotate rồi tăng độ bão hòa
    _hueShift(px, deg, sat) {
      const a = (deg * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
      const m = [
        0.213 + cos * 0.787 - sin * 0.213, 0.715 - cos * 0.715 - sin * 0.715, 0.072 - cos * 0.072 + sin * 0.928,
        0.213 - cos * 0.213 + sin * 0.143, 0.715 + cos * 0.285 + sin * 0.140, 0.072 - cos * 0.072 - sin * 0.283,
        0.213 - cos * 0.213 - sin * 0.787, 0.715 - cos * 0.715 + sin * 0.715, 0.072 + cos * 0.928 + sin * 0.072,
      ];
      for (let i = 0; i < px.length; i += 4) {
        if (!px[i + 3]) continue;
        const r = px[i], g = px[i + 1], b = px[i + 2];
        let R = m[0] * r + m[1] * g + m[2] * b, Gc = m[3] * r + m[4] * g + m[5] * b, B = m[6] * r + m[7] * g + m[8] * b;
        const L = 0.2126 * R + 0.7152 * Gc + 0.0722 * B;
        R = L + (R - L) * sat; Gc = L + (Gc - L) * sat; B = L + (B - L) * sat;
        px[i] = R; px[i + 1] = Gc; px[i + 2] = B;
      }
    },

    // Ảnh nhỏ cho một cá thể (dùng ảnh biến dị riêng nếu có)
    monIcon(m) {
      if (m.variant && this.images['monv:' + m.species]) return this.images['monv:' + m.species].src;
      return this.icon(m.species);
    },

    // CSS đổi màu cho ảnh nhỏ của thú biến dị chưa có ảnh riêng
    iconStyle(m) {
      if (!m || !m.variant || this.images['monv:' + m.species]) return '';
      const h = G.Mon.variantHue(m);
      return h == null ? '' : `filter:hue-rotate(${h}deg) saturate(1.25)`;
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
