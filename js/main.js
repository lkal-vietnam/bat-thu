// =============================================================
// KHỞI ĐỘNG GAME: màn hình tiêu đề, game mới, chơi tiếp, vòng lặp vẽ
// =============================================================
window.G = window.G || {};

(function () {
  G.W = 640;  // chiều rộng màn hình game (px)
  G.H = 384;  // chiều cao
  G.TS = 32;  // cỡ một ô bản đồ

  G.newState = function () {
    return {
      player: { x: G.MAP.start.x, y: G.MAP.start.y, dir: 'down' },
      money: G.START_MONEY,
      party: [],
      box: [],
      bag: Object.assign({}, G.START_BAG),
      dex: { seen: {}, caught: {}, order: [], variant: {} },
      flags: {},
    };
  };

  // Ghi một loài vào sổ tay. Trả về true nếu là lần đầu gặp.
  G.discover = function (speciesId) {
    const d = G.state.dex;
    if (d.seen[speciesId]) return false;
    d.seen[speciesId] = true;
    d.order.push(speciesId);
    return true;
  };

  // Sửa file lưu cũ cho khớp dữ liệu mới (đổi tên thú, xóa chiêu, thêm tư chất...)
  function sanitize(s) {
    if (!s || !Array.isArray(s.party)) return null;
    const base = G.newState();
    const alias = (id) => (G.MONSTERS[id] ? id : G.SPECIES_ALIAS[id]);
    s.player = Object.assign(base.player, s.player || {});
    s.box = Array.isArray(s.box) ? s.box : [];
    s.bag = Object.assign({}, s.bag || {});
    for (const k of Object.keys(s.bag)) if (!G.ITEMS[k]) delete s.bag[k];
    s.flags = s.flags || {};
    if (typeof s.money !== 'number') s.money = base.money;

    // Sổ tay: đổi mã cũ, thêm thứ tự khám phá
    const dex = s.dex || {};
    const fix = (obj) => { const o = {}; for (const k of Object.keys(obj || {})) { const a = alias(k); if (a) o[a] = true; } return o; };
    s.dex = { seen: fix(dex.seen), caught: fix(dex.caught), order: [], variant: fix(dex.variant) };
    for (const id of (dex.order || Object.keys(dex.seen || {})).map(alias)) {
      if (id && s.dex.seen[id] && !s.dex.order.includes(id)) s.dex.order.push(id);
    }
    for (const id of Object.keys(s.dex.seen)) if (!s.dex.order.includes(id)) s.dex.order.push(id);

    // Thú: đổi mã cũ, bổ sung tư chất và rèn luyện cho bản lưu v0.1
    const all = s.party.concat(s.box);
    for (const m of all) if (m) m.species = alias(m.species);
    s.party = s.party.filter((m) => m && m.species);
    s.box = s.box.filter((m) => m && m.species);
    const hasStarter = s.party.concat(s.box).some((m) => m.starter);
    s.party.concat(s.box).forEach((m, i) => {
      if (typeof m.apt !== 'number') {
        const r = G.Mon.tierOf(m.species).aptRange;
        m.apt = G.util.randInt(r[0], r[1]);
      }
      if (!hasStarter && i === 0 && !m.starter) {
        const lineStarter = G.STARTERS.some((st) => st === m.species || G.Mon.related(st).includes(m.species));
        if (lineStarter) { m.starter = true; m.apt = Math.max(m.apt, 30); }
      }
      m.train = Object.assign({ atk: 0, def: 0, spd: 0 }, m.train || {});
      m.amKhi = m.amKhi || 0;
      if (m.starter && typeof m.bond !== 'number') m.bond = 0;
      delete m.genes;
      m.skills = (m.skills || []).filter((id) => G.SKILLS[id]);
      if (!m.skills.length) m.skills = G.Mon.skillsAtLevel(G.MONSTERS[m.species], m.level);
      m.status = null;
      m.hp = Math.min(m.hp, G.Mon.maxHp(m));
    });
    return s.party.length ? s : null;
  }

  G.saveGame = function () {
    G.World.syncState();
    return G.save.write(G.state);
  };

  G.newGame = async function () {
    G.save.clear();
    G.state = G.newState();
    G.World.setup();
    G.World.enter();
    G.World.locked = true;
    await G.ui.say('Chào mừng bạn đến Làng Khởi Đầu!');
    await G.ui.say('Phía đông làng là Đồng Cỏ Gió, xa hơn nữa là Rừng Sâu – nơi trùm Hắc Phong đang chờ.');
    await G.ui.say('Trước khi lên đường, hãy chọn một bạn đồng hành!');
    await G.Menus.starter();
    await G.ui.say('Đi vào bụi cỏ cao để gặp thú hoang. Bấm X hoặc Esc để mở menu. Chúc may mắn!');
    G.saveGame();
    G.World.locked = false;
  };

  G.continueGame = async function () {
    const s = sanitize(G.save.read());
    if (!s) {
      await G.ui.say('Không đọc được dữ liệu đã lưu. Mình bắt đầu game mới nhé.');
      return G.newGame();
    }
    G.state = s;
    G.World.setup();
    G.World.enter();
  };

  // ---------------- Màn hình tiêu đề ----------------
  G.Title = {
    t: 0,
    enter() {
      G.scene = this;
      G.audio.music('title');
      this.menu();
    },
    async menu() {
      const has = G.save.exists();
      const i = await G.ui.choose(
        [{ label: 'Chơi mới' }, { label: 'Chơi tiếp', disabled: !has }],
        { pos: 'title', cancel: false, start: has ? 1 : 0 }
      );
      if (i === 0) {
        if (has) {
          const c = await G.ui.choose(
            [{ label: 'Có, chơi lại từ đầu' }, { label: 'Không' }],
            { pos: 'corner', prompt: 'Chơi mới sẽ xóa hành trình đã lưu. Bạn chắc chứ?', cancel: false }
          );
          if (c !== 0) return this.menu();
        }
        return G.newGame();
      }
      return G.continueGame();
    },
    update(dt) { this.t += dt; },
    onAction() {},
    draw(ctx) {
      const W = G.W, H = G.H, t = this.t;
      ctx.fillStyle = '#9fd6ff';
      ctx.fillRect(0, 0, W, H);
      G.art.ell(ctx, ((t * 12) % (W + 160)) - 80, 60, 50, 14, 'rgba(255,255,255,0.85)');
      G.art.ell(ctx, ((t * 7 + 380) % (W + 160)) - 80, 110, 38, 11, 'rgba(255,255,255,0.7)');
      G.art.ell(ctx, 120, 250, 260, 90, '#7cc46a');
      G.art.ell(ctx, 540, 260, 280, 90, '#6db35c');
      ctx.fillStyle = '#8cc965';
      ctx.fillRect(0, 250, W, H - 250);
      for (let i = 0; i < 8; i++) {
        const x = 20 + i * 86, y = 228 + (i % 2) * 10;
        ctx.fillStyle = '#7a4f2a'; ctx.fillRect(x + 12, y + 18, 6, 14);
        G.art.ell(ctx, x + 15, y + 12, 16, 15, '#2f8a3e');
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 58px "Segoe UI", system-ui, sans-serif';
      ctx.lineWidth = 8;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#2b2f45';
      ctx.strokeText('RỪNG THÚ', W / 2, 74);
      ctx.fillStyle = '#ffd86b';
      ctx.fillText('RỪNG THÚ', W / 2, 74);
      ctx.font = '600 16px "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = '#2b2f45';
      ctx.fillText('Bắt thú · Luyện thú · Hạ trùm rừng', W / 2, 118);
      G.STARTERS.forEach((id, i) => {
        G.sprites.drawMonster(ctx, id, 200 + i * 120, 250 - (i === 1 ? 8 : 0), 92, { t: t + i, faceRight: i === 0 });
      });
      ctx.font = '12px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(30,40,30,0.7)';
      ctx.fillText('Bản demo v0.4', 10, H - 12);
    },
  };

  // ---------------- Công cụ thử nghiệm (gõ trong Console: G.debug.money(1000)) ----------------
  G.debug = {
    money(n = 1000) { G.state.money += n; },
    give(id, n = 5) { G.state.bag[id] = (G.state.bag[id] || 0) + n; },
    heal() { for (const m of G.state.party) G.Mon.healFull(m); },
    addMon(id, lv = 5) {
      const m = G.Mon.create(id, lv);
      (G.state.party.length < 6 ? G.state.party : G.state.box).push(m);
      G.discover(id);
      G.state.dex.caught[id] = true;
      return m;
    },
    // Luyện thử: G.debug.train('def', 40) cho con đầu đội
    train(stat, n = 20, i = 0) { return G.Mon.addTrain(G.state.party[i], stat, n); },
    apt(n = 10, i = 0) { return G.Mon.addApt(G.state.party[i], n); },
    amKhi(n = 15, i = 0) { G.state.party[i].amKhi = n; },
    bond(n = 150, i = 0) { G.state.party[i].bond = n; },
    // Xem thông tin ẩn của con đầu đội (chỉ dùng khi thử nghiệm)
    secret(i = 0) {
      const m = G.state.party[i];
      const e = G.MONSTERS[m.species].evolve;
      return {
        loai: m.species, cap: m.level, tuChat: m.apt, soTruong: G.Mon.role(m.species), renLuyen: m.train,
        amKhi: m.amKhi, lienKet: m.bond, khoiDau: !!m.starter, bienDi: !!m.variant, dacTinh: G.Mon.traitId(m),
        capTienHoa: e && e.level ? G.Mon.evoLevel(m, e) : null, seTienHoaThanh: G.Mon.evoTarget(m),
      };
    },
    level(n = 10) {
      for (const m of G.state.party) {
        m.level = n;
        m.exp = G.Mon.expForLevel(n);
        m.skills = G.Mon.skillsAtLevel(G.MONSTERS[m.species], n);
        G.Mon.healFull(m);
      }
    },
    tp(x, y) { Object.assign(G.World.p, { x, y, fx: x, fy: y, moving: false, t: 1 }); },
    wild(id, lv = 5) { return G.World.battle({ kind: 'wild', enemies: [G.Mon.create(id, lv)], zone: 'dong_co' }); },
    // Đánh thử với thú biến dị: G.debug.variant('chuot_bong', 5)
    variant(id, lv = 5, zone = 'dong_co') {
      return G.World.battle({ kind: 'wild', enemies: [G.Mon.makeVariant(G.Mon.create(id, lv))], zone });
    },
    // Tăng tỉ lệ gặp biến dị khi đi bụi cỏ (1 = luôn gặp). G.debug.variantRate(null) để trả lại.
    variantRate(r = 1) { G.debugVariantRate = r; },
  };

  // ---------------- Vòng lặp ----------------
  function boot() {
    const canvas = document.getElementById('screen');
    const ctx = canvas.getContext('2d');
    G.ui.init();
    G.input.init();
    G.scene = G.Title;
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      try {
        G.scene.update(dt);
        G.scene.draw(ctx);
      } catch (e) {
        console.error(e);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    G.sprites.load().then(() => G.Title.enter());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
