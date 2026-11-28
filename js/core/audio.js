// =============================================================
// ÂM THANH
// - Hiệu ứng (sfx): tạo bằng code, không cần file.
// - Nhạc nền: đặt file vào assets/music/ với tên:
//     title, world, battle, boss  (đuôi .mp3, .ogg, .m4a hoặc .mp4)
//   Không có file thì game vẫn chạy, chỉ là không có nhạc.
// =============================================================
window.G = window.G || {};

(function () {
  const EXTS = ['mp3', 'ogg', 'm4a', 'mp4'];
  const FALLBACK = { title: 'world', boss: 'battle' };

  G.audio = {
    enabled: true,
    ctx: null,
    el: null,
    current: null,
    found: {}, // tên nhạc -> đường dẫn tìm được, hoặc null nếu không có

    unlock() {
      if (!this.ctx) {
        try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; }
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      if (this.enabled && this.el && this.el.paused) this.el.play().catch(() => {});
    },

    toggle() {
      this.enabled = !this.enabled;
      if (!this.enabled) {
        if (this.el) this.el.pause();
      } else {
        const name = this.current;
        this.current = null;
        if (name) this.music(name);
      }
      return this.enabled;
    },

    // Tìm file nhạc theo tên, thử lần lượt các đuôi file
    _find(name) {
      if (name in this.found) return Promise.resolve(this.found[name]);
      return new Promise((resolve) => {
        let i = 0;
        const tryNext = () => {
          if (i >= EXTS.length) { this.found[name] = null; resolve(null); return; }
          const src = `assets/music/${name}.${EXTS[i++]}`;
          const a = new Audio();
          a.preload = 'metadata';
          a.onloadedmetadata = () => { this.found[name] = src; resolve(src); };
          a.onerror = tryNext;
          a.src = src;
        };
        tryNext();
      });
    },

    async music(name) {
      if (this.current === name) return;
      this.current = name;
      if (this.el) { this.el.pause(); this.el = null; }
      if (!this.enabled) return;
      let src = await this._find(name);
      if (!src && FALLBACK[name]) src = await this._find(FALLBACK[name]);
      if (!src || this.current !== name) return;
      const el = new Audio(src);
      el.loop = true;
      el.volume = 0.35;
      this.el = el;
      el.play().catch(() => {}); // trình duyệt có thể chặn cho tới khi người chơi bấm phím
    },

    tone(freq, dur, o = {}) {
      const c = this.ctx;
      if (!c) return;
      const t0 = c.currentTime + (o.at || 0);
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = o.type || 'square';
      osc.frequency.setValueAtTime(freq, t0);
      if (o.slide) osc.frequency.linearRampToValueAtTime(Math.max(30, freq + o.slide), t0 + dur);
      g.gain.setValueAtTime(o.vol || 0.05, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },

    sfx(name) {
      if (!this.enabled || !this.ctx) return;
      const T = (f, d, o) => this.tone(f, d, o);
      const seq = (notes, step, o = {}) => notes.forEach((f, i) => T(f, o.dur || 0.12, { ...o, at: i * step }));
      switch (name) {
        case 'move':      T(520, 0.04, { vol: 0.025 }); break;
        case 'select':    T(700, 0.05, { vol: 0.035 }); T(1050, 0.06, { vol: 0.03, at: 0.05 }); break;
        case 'back':      T(420, 0.06, { vol: 0.03 }); break;
        case 'bump':      T(110, 0.07, { vol: 0.05, type: 'triangle' }); break;
        case 'hit':       T(180, 0.14, { type: 'sawtooth', vol: 0.07, slide: -120 }); break;
        case 'super':     T(260, 0.1, { type: 'sawtooth', vol: 0.08, slide: -80 }); T(160, 0.18, { type: 'sawtooth', vol: 0.08, slide: -100, at: 0.08 }); break;
        case 'weak':      T(140, 0.1, { type: 'triangle', vol: 0.05, slide: -40 }); break;
        case 'miss':      T(600, 0.14, { type: 'sine', vol: 0.04, slide: -300 }); break;
        case 'faint':     T(420, 0.45, { type: 'triangle', vol: 0.07, slide: -360 }); break;
        case 'levelup':   seq([523, 659, 784, 1047], 0.09, { vol: 0.05 }); break;
        case 'heal':      seq([392, 523, 659, 784], 0.07, { type: 'sine', vol: 0.05, dur: 0.1 }); break;
        case 'throw':     T(300, 0.22, { type: 'sine', vol: 0.04, slide: 500 }); break;
        case 'shake':     T(200, 0.07, { vol: 0.04 }); break;
        case 'catch':     seq([659, 784, 988, 1319], 0.1, { vol: 0.05, dur: 0.14 }); break;
        case 'encounter': seq([330, 392, 330, 392, 494], 0.07, { vol: 0.04, dur: 0.08 }); break;
        case 'buy':       T(880, 0.06, { vol: 0.04 }); T(1320, 0.08, { vol: 0.04, at: 0.06 }); break;
        case 'sleep':     T(500, 0.3, { type: 'sine', vol: 0.04, slide: -200 }); break;
        case 'evolve':    seq([392, 494, 587, 784, 988, 1175], 0.12, { type: 'triangle', vol: 0.06, dur: 0.2 }); break;
      }
    },
  };
})();
