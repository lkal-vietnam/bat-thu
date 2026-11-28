// =============================================================
// ĐIỀU KHIỂN: bàn phím + nút cảm ứng trên điện thoại
// Hành động: up / down / left / right / a (chọn) / b (quay lại, menu)
// =============================================================
window.G = window.G || {};

(function () {
  const DIRS = ['up', 'down', 'left', 'right'];
  const KEYS = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    KeyZ: 'a', Space: 'a', Enter: 'a', NumpadEnter: 'a',
    KeyX: 'b', Escape: 'b', Backspace: 'b',
    KeyM: 'mute',
  };

  G.input = {
    held: { up: false, down: false, left: false, right: false },
    lastDir: null,

    init() {
      window.addEventListener('keydown', (e) => {
        const act = KEYS[e.code];
        if (!act) return;
        e.preventDefault();
        G.audio.unlock();
        if (act === 'mute') { if (!e.repeat) G.audio.toggle(); return; }
        if (DIRS.includes(act)) {
          if (!this.held[act]) this.lastDir = act;
          this.held[act] = true;
        } else if (e.repeat) {
          return;
        }
        this.dispatch(act);
      });
      window.addEventListener('keyup', (e) => {
        const act = KEYS[e.code];
        if (act && DIRS.includes(act)) this.held[act] = false;
      });
      window.addEventListener('blur', () => this.releaseAll());
      document.addEventListener('pointerdown', () => G.audio.unlock());

      // Nút cảm ứng
      document.querySelectorAll('#touch [data-dir]').forEach((btn) => {
        const d = btn.dataset.dir;
        const down = (e) => { e.preventDefault(); this.held[d] = true; this.lastDir = d; this.dispatch(d); };
        const up = (e) => { e.preventDefault(); this.held[d] = false; };
        btn.addEventListener('pointerdown', down);
        btn.addEventListener('pointerup', up);
        btn.addEventListener('pointerleave', up);
        btn.addEventListener('pointercancel', up);
      });
      document.querySelectorAll('#touch [data-act]').forEach((btn) => {
        btn.addEventListener('pointerdown', (e) => { e.preventDefault(); G.audio.unlock(); this.dispatch(btn.dataset.act); });
      });
    },

    releaseAll() {
      for (const d of DIRS) this.held[d] = false;
    },

    // Hướng đang giữ (ưu tiên phím bấm gần nhất)
    dir() {
      if (this.lastDir && this.held[this.lastDir]) return this.lastDir;
      return DIRS.find((d) => this.held[d]) || null;
    },

    dispatch(act) {
      if (G.ui.handle(act)) return;
      if (G.scene && G.scene.onAction) G.scene.onAction(act);
    },
  };
})();
