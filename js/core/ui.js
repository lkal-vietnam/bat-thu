// =============================================================
// GIAO DIỆN: hộp thoại (say), bảng chọn (choose), bảng thông tin (info),
// bảng nhiều trang vuốt được (tabs)
// Tất cả đều trả về Promise để viết kịch bản kiểu:
//   await G.ui.say('Xin chào!');
//   const i = await G.ui.choose([{ label: 'Có' }, { label: 'Không' }]);
// =============================================================
window.G = window.G || {};

(function () {
  const esc = (s) => G.util.esc(s);

  G.ui = {
    handler: null,
    sayHandler: null,
    _timer: null,

    init() {
      this.dialog = document.getElementById('dialog');
      this.dialogText = document.getElementById('dialog-text');
      this.panel = document.getElementById('panel');
      this.dialog.addEventListener('click', () => {
        G.audio.unlock();
        if (this.sayHandler) this.sayHandler('a');
      });
    },

    handle(act) {
      if (this.handler) { this.handler(act); return true; }
      return false;
    },

    busy() {
      return !!this.handler;
    },

    // Hiện một câu thoại, chờ người chơi bấm A / click
    // opts.narrow: thu hẹp (trong trận đấu) | opts.auto: tự qua sau N ms | opts.keep: không ẩn sau khi xong
    say(text, opts = {}) {
      return new Promise((resolve) => {
        const d = this.dialog;
        this.panel.classList.add('hidden');
        d.classList.remove('hidden', 'static');
        d.classList.toggle('narrow', !!opts.narrow);
        d.classList.add('typing');
        const chars = Array.from(text);
        let i = 0;
        clearInterval(this._timer);
        this.dialogText.textContent = '';
        const finishTyping = () => {
          clearInterval(this._timer);
          this._timer = null;
          this.dialogText.textContent = text;
          d.classList.remove('typing');
        };
        this._timer = setInterval(() => {
          i += 2;
          this.dialogText.textContent = chars.slice(0, i).join('');
          if (i >= chars.length) finishTyping();
        }, 16);
        const started = performance.now();
        const h = (act) => {
          if (act !== 'a' && act !== 'b') return;
          if (this._timer) { finishTyping(); return; }
          if (performance.now() - started < 150) return;
          this.handler = null;
          this.sayHandler = null;
          if (!opts.keep) d.classList.add('hidden');
          resolve();
        };
        this.handler = h;
        this.sayHandler = h;
        if (opts.auto) {
          setTimeout(() => {
            if (this.handler === h) { finishTyping(); h('a'); }
          }, opts.auto);
        }
      });
    },

    // Hiện chữ trong hộp thoại mà không chờ bấm (dùng kèm bảng chọn)
    prompt(text, opts = {}) {
      clearInterval(this._timer);
      this._timer = null;
      const d = this.dialog;
      d.classList.remove('hidden', 'typing');
      d.classList.add('static');
      d.classList.toggle('narrow', !!opts.narrow);
      this.dialogText.textContent = text;
    },

    // Bảng chọn. options: [{ label, sub, icon, iconStyle, disabled, labelHTML, subHTML }]
    // opts: { title, prompt, html, pos: corner|side|battle|battle-tall|center|title, grid, cancel, start, className }
    // Trả về chỉ số đã chọn, hoặc -1 nếu bấm quay lại.
    choose(options, opts = {}) {
      return new Promise((resolve) => {
        const p = this.panel;
        const pos = opts.pos || 'corner';
        p.className = 'pos-' + pos + (opts.className ? ' ' + opts.className : '');
        if (opts.prompt) this.prompt(opts.prompt, { narrow: pos === 'battle' || pos === 'battle-tall' });
        else this.dialog.classList.add('hidden');

        let html = '';
        if (opts.title) html += `<div class="panel-title">${esc(opts.title)}</div>`;
        if (opts.html) html += opts.html;
        html += `<div class="opts${opts.grid ? ' grid' : ''}">`;
        options.forEach((o, i) => {
          html += `<button class="opt" data-i="${i}"${o.disabled ? ' disabled' : ''}>` +
            (o.icon ? `<img src="${o.icon}" alt=""${o.iconStyle ? ` style="${o.iconStyle}"` : ''}>` : '') +
            `<span class="lbl">${o.labelHTML || esc(o.label)}</span>` +
            (o.sub || o.subHTML ? `<span class="sub">${o.subHTML || esc(o.sub)}</span>` : '') +
            '</button>';
        });
        html += '</div>';
        if (opts.cancel !== false) html += '<div class="hint">X / Esc: quay lại</div>';
        p.innerHTML = html;
        p.classList.remove('hidden');

        const btns = [...p.querySelectorAll('.opt')];
        const cols = opts.grid ? 2 : 1;
        const firstOk = options.findIndex((o) => !o.disabled);
        let sel = opts.start != null && options[opts.start] && !options[opts.start].disabled ? opts.start : Math.max(0, firstOk);

        const render = () => {
          btns.forEach((b, i) => b.classList.toggle('sel', i === sel));
          if (btns[sel]) btns[sel].scrollIntoView({ block: 'nearest' });
        };
        const done = (v) => {
          this.handler = null;
          p.classList.add('hidden');
          if (opts.prompt) this.dialog.classList.add('hidden');
          resolve(v);
        };
        const move = (delta) => {
          if (!btns.length) return;
          let n = sel;
          for (let k = 0; k < btns.length; k++) {
            n = (n + delta + btns.length) % btns.length;
            if (!options[n].disabled) break;
          }
          if (n !== sel) G.audio.sfx('move');
          sel = n;
          render();
        };
        this.handler = (act) => {
          if (act === 'up') move(-cols);
          else if (act === 'down') move(cols);
          else if (act === 'left') { if (cols > 1) move(-1); }
          else if (act === 'right') { if (cols > 1) move(1); }
          else if (act === 'a') {
            if (options[sel] && !options[sel].disabled) { G.audio.sfx('select'); done(sel); }
          } else if (act === 'b') {
            if (opts.cancel !== false) { G.audio.sfx('back'); done(-1); }
          }
        };
        btns.forEach((b, i) => {
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            G.audio.unlock();
            if (this.handler && !options[i].disabled) { G.audio.sfx('select'); done(i); }
          });
          b.addEventListener('pointerenter', () => {
            if (!options[i].disabled) { sel = i; render(); }
          });
        });
        render();
      });
    },

    // Bảng thông tin, bấm A hoặc B để đóng
    info(html, opts = {}) {
      return new Promise((resolve) => {
        const p = this.panel;
        p.className = 'pos-' + (opts.pos || 'center');
        this.dialog.classList.add('hidden');
        p.innerHTML = html + '<div class="hint">Z / X: đóng</div>';
        p.classList.remove('hidden');
        const close = () => {
          this.handler = null;
          p.classList.add('hidden');
          p.removeEventListener('click', close);
          resolve();
        };
        this.handler = (act) => {
          if (act === 'a' || act === 'b') { G.audio.sfx('back'); close(); }
          else if (act === 'up' || act === 'down') p.scrollBy({ top: (act === 'up' ? -1 : 1) * p.clientHeight * 0.4, behavior: 'smooth' });
        };
        setTimeout(() => p.addEventListener('click', close), 0);
      });
    },

    // Bảng nhiều trang (vd chi tiết thú). pages: [{ title, html }]
    // opts: { titleHTML, start, className }
    // Đổi trang: ◀ ▶, vuốt ngang, bấm tên trang. Đóng: Z / X / nút ✕.
    // Trả về chỉ số trang đang mở lúc đóng (để lần sau mở lại đúng trang).
    tabs(pages, opts = {}) {
      return new Promise((resolve) => {
        const p = this.panel;
        const n = pages.length;
        let cur = Math.max(0, Math.min(n - 1, opts.start || 0));
        p.className = 'pos-center tabs-panel' + (opts.className ? ' ' + opts.className : '');
        this.dialog.classList.add('hidden');
        p.innerHTML =
          '<div class="tabs-head">' +
            (opts.titleHTML ? `<div class="tabs-title">${opts.titleHTML}</div>` : '') +
            `<div class="tabs-bar">${pages.map((pg, i) => `<button class="tab" data-i="${i}">${esc(pg.title)}</button>`).join('')}</div>` +
            '<button class="tabs-close" aria-label="Đóng">✕</button>' +
          '</div>' +
          `<div class="tabs-view"><div class="tabs-track">${pages.map((pg) => `<section class="tab-page">${pg.html}</section>`).join('')}</div></div>` +
          '<div class="tabs-foot">' +
            `<span class="tabs-dots">${pages.map((_, i) => `<i data-i="${i}"></i>`).join('')}</span>` +
            '<span class="hint">◀ ▶ hoặc vuốt ngang: đổi trang · Z / X: đóng</span>' +
          '</div>';
        p.classList.remove('hidden');
        p.scrollTop = 0;

        const view = p.querySelector('.tabs-view');
        const track = p.querySelector('.tabs-track');
        const tabs = [...p.querySelectorAll('.tab')];
        const dots = [...p.querySelectorAll('.tabs-dots i')];
        const pageEls = [...p.querySelectorAll('.tab-page')];

        const render = (animate) => {
          track.style.transition = animate ? '' : 'none';
          track.style.transform = `translateX(${-cur * 100}%)`;
          tabs.forEach((t, i) => t.classList.toggle('on', i === cur));
          dots.forEach((d, i) => d.classList.toggle('on', i === cur));
          this.tabIndex = cur;
        };
        const go = (i) => {
          const k = Math.max(0, Math.min(n - 1, i));
          if (k !== cur) { cur = k; G.audio.sfx('move'); }
          render(true);
        };
        const close = () => {
          this.handler = null;
          p.classList.add('hidden');
          p.className = '';
          resolve(cur);
        };

        tabs.forEach((t) => t.addEventListener('click', () => go(+t.dataset.i)));
        dots.forEach((d) => d.addEventListener('click', () => go(+d.dataset.i)));
        p.querySelector('.tabs-close').addEventListener('click', () => { G.audio.sfx('back'); close(); });

        // Vuốt ngang (cảm ứng hoặc kéo chuột); vuốt dọc để cuộn trang
        let drag = null;
        view.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dir: null, dx: 0 };
        });
        view.addEventListener('pointermove', (e) => {
          if (!drag || e.pointerId !== drag.id) return;
          const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
          if (!drag.dir && Math.hypot(dx, dy) > 8) {
            drag.dir = Math.abs(dx) > Math.abs(dy) ? 'h' : 'v';
            if (drag.dir === 'h') { try { view.setPointerCapture(e.pointerId); } catch (err) { /* bỏ qua */ } }
          }
          if (drag.dir !== 'h') return;
          e.preventDefault();
          // kéo quá trang đầu/cuối thì chỉ nhích nhẹ
          const edge = (cur === 0 && dx > 0) || (cur === n - 1 && dx < 0);
          drag.dx = edge ? dx * 0.3 : dx;
          track.style.transition = 'none';
          track.style.transform = `translateX(calc(${-cur * 100}% + ${drag.dx}px))`;
        });
        const end = (e) => {
          if (!drag || e.pointerId !== drag.id) return;
          const d = drag;
          drag = null;
          if (d.dir !== 'h') return;
          const w = view.clientWidth || 1;
          const fast = Math.abs(d.dx) / Math.max(1, performance.now() - d.t) > 0.5;
          if (Math.abs(d.dx) > w * 0.18 || (fast && Math.abs(d.dx) > 20)) go(cur + (d.dx < 0 ? 1 : -1));
          else render(true);
        };
        view.addEventListener('pointerup', end);
        view.addEventListener('pointercancel', (e) => { if (drag && e.pointerId === drag.id) { drag = null; render(true); } });

        this.handler = (act) => {
          if (act === 'a' || act === 'b') { G.audio.sfx('back'); close(); }
          else if (act === 'left') go(cur - 1);
          else if (act === 'right') go(cur + 1);
          else if (act === 'up' || act === 'down') {
            const pg = pageEls[cur];
            pg.scrollBy({ top: (act === 'up' ? -1 : 1) * pg.clientHeight * 0.4, behavior: 'smooth' });
          }
        };
        render(false);
      });
    },

    hideAll() {
      clearInterval(this._timer);
      this._timer = null;
      this.handler = null;
      this.sayHandler = null;
      this.dialog.classList.add('hidden');
      this.panel.classList.add('hidden');
    },

    typeBadge(t) {
      const T = G.TYPES[t];
      return `<span class="type-badge" style="background:${T.color}">${esc(T.name)}</span>`;
    },

    hpBar(hp, max) {
      const pct = Math.max(0, Math.round((hp / max) * 100));
      const col = pct > 50 ? '#4caf50' : pct > 20 ? '#f2b32d' : '#e2463b';
      return `<span class="mini-hp"><i style="width:${pct}%;background:${col}"></i></span>`;
    },
  };
})();
