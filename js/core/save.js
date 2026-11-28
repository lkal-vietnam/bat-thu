// Lưu / tải game bằng bộ nhớ của trình duyệt (localStorage)
window.G = window.G || {};

(function () {
  const KEY = 'rung_thu_save_v1';

  G.save = {
    exists() {
      try { return !!localStorage.getItem(KEY); } catch (e) { return false; }
    },
    write(state) {
      try {
        localStorage.setItem(KEY, JSON.stringify({ version: 1, savedAt: Date.now(), state }));
        return true;
      } catch (e) {
        return false;
      }
    },
    read() {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return null;
        return JSON.parse(raw).state || null;
      } catch (e) {
        return null;
      }
    },
    clear() {
      try { localStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ }
    },
  };
})();
