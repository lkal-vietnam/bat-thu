// =============================================================
// CÁ THỂ THÚ: tạo thú, tư chất, rèn luyện, chỉ số, EXP, tiến hóa
// Công thức (THIET_KE_GAME.md mục 3):
//   Hệ số tư chất = 0,90 + tư chất × 0,003
//   HP           = ⌊2 × HP gốc × hệ số × cấp / 100⌋ + cấp + 10
//   Công/Thủ/Tốc = ⌊(2 × gốc × hệ số + rèn luyện / 4) × cấp / 100⌋ + 5
//   EXP cần để đạt cấp L = L³ ; EXP nhận = EXP gốc × cấp địch / 5 (× 1.5 khi đấu trùm)
// =============================================================
window.G = window.G || {};

(function () {
  const U = () => G.util;
  const STATS = ['atk', 'def', 'spd'];

  G.Mon = {
    MAX_LEVEL: 50,

    expForLevel(l) {
      return l <= 1 ? 0 : l * l * l;
    },

    tierOf(speciesId) {
      return G.TIERS[G.MONSTERS[speciesId].tier] || G.TIERS.pham;
    },

    // o.apt: tư chất cố định | o.starter: là thú khởi đầu
    create(speciesId, level, o = {}) {
      const sp = G.MONSTERS[speciesId];
      if (!sp) throw new Error('Không có loài thú: ' + speciesId);
      const range = this.tierOf(speciesId).aptRange;
      const mon = {
        uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        species: speciesId,
        nickname: null,
        level,
        exp: this.expForLevel(level),
        apt: o.apt != null ? o.apt : U().randInt(range[0], range[1]),
        train: { atk: 0, def: 0, spd: 0 },
        amKhi: 0,
        skills: this.skillsAtLevel(sp, level),
        hp: 0,
        status: null,
      };
      if (o.starter) { mon.starter = true; mon.bond = 0; }
      mon.hp = this.stats(mon).hp;
      return mon;
    },

    // 4 chiêu mới nhất học được tính tới cấp hiện tại
    skillsAtLevel(sp, level) {
      const list = [];
      for (const [l, s] of sp.learnset) if (l <= level && !list.includes(s)) list.push(s);
      return list.slice(-4);
    },

    species(mon) {
      return G.MONSTERS[mon.species];
    },

    name(mon) {
      const n = mon.nickname || G.MONSTERS[mon.species].name;
      return mon.variant ? n + ' ✦' : n;
    },

    // ---------- Dòng, đặc tính, biến dị ----------
    // Dạng đầu tiên của dòng tiến hóa
    root(id) {
      if (!this._parent) {
        const par = {};
        for (const [k, sp] of Object.entries(G.MONSTERS)) {
          const e = sp.evolve;
          if (!e) continue;
          for (const key of ['default', 'atk', 'def', 'spd', 'bond', 'dark']) if (e[key]) par[e[key]] = par[e[key]] || k;
        }
        this._parent = par;
      }
      let cur = id;
      for (let i = 0; i < 10 && this._parent[cur]; i++) cur = this._parent[cur];
      return cur;
    },

    traitId(mon) {
      return G.LINE_TRAITS[this.root(mon.species)] || null;
    },

    // Kiểm tra thú có đặc tính này không
    has(mon, traitId) {
      return this.traitId(mon) === traitId;
    },

    star(mon) {
      return !!mon.variant;
    },

    traitText(mon) {
      const id = this.traitId(mon);
      if (!id) return null;
      const T = G.TRAITS[id];
      return { name: T.name + (mon.variant && T.star ? ' ★' : ''), desc: mon.variant && T.star ? T.star : T.desc };
    },

    variantInfo(mon) {
      return mon.variant ? G.VARIANTS[this.root(mon.species)] || null : null;
    },

    variantHue(mon) {
      const v = this.variantInfo(mon);
      return v ? v.hue : null;
    },

    canBeVariant(speciesId) {
      return !!G.VARIANTS[this.root(speciesId)];
    },

    makeVariant(mon) {
      const before = this.maxHp(mon);
      mon.variant = true;
      mon.apt = Math.min(this.aptCap(mon), mon.apt + 20);
      mon.hp += this.maxHp(mon) - before;
      return mon;
    },

    // Hệ của cá thể: hệ của loài, cộng hệ thứ hai nếu là biến dị
    types(mon) {
      const t = G.MONSTERS[mon.species].types.slice();
      const v = this.variantInfo(mon);
      if (v && !t.includes(v.type)) t.push(v.type);
      return t;
    },

    // Phẩm bậc của cá thể: biến dị được +1 bậc
    tierKey(mon) {
      const order = ['pham', 'linh', 'huyen', 'ban_than', 'than'];
      const base = G.MONSTERS[mon.species].tier || 'pham';
      if (!mon.variant) return base;
      return order[Math.min(order.length - 1, order.indexOf(base) + 1)];
    },

    aptCoef(mon) {
      return 0.9 + U().clamp(mon.apt, 0, 100) * 0.003;
    },

    // Thú khởi đầu: tư chất tối đa 100 (đặc quyền ẩn). Thú khác: theo phẩm bậc.
    aptCap(mon) {
      if (mon.starter) return 100;
      return Math.min(100, this.tierOf(mon.species).aptCap + (mon.variant ? 10 : 0));
    },

    stats(mon) {
      const b = G.MONSTERS[mon.species].base, L = mon.level, k = this.aptCoef(mon);
      const t = mon.train || { atk: 0, def: 0, spd: 0 };
      const f = (base, tr) => Math.floor(((2 * base * k + tr / 4) * L) / 100) + 5;
      return {
        hp: Math.floor((2 * b.hp * k * L) / 100) + L + 10,
        atk: f(b.atk, t.atk),
        def: f(b.def, t.def),
        spd: f(b.spd, t.spd),
      };
    },

    maxHp(mon) {
      return this.stats(mon).hp;
    },

    // "Công +3 · Thủ +1 · Tốc +2 · HP +4" – chỉ số tăng khi lên cấp
    statGainText(before, after) {
      const parts = [['atk', 'Công'], ['def', 'Thủ'], ['spd', 'Tốc'], ['hp', 'HP']]
        .map(([k, n]) => `${n} +${after[k] - before[k]}`);
      return parts.join(' · ');
    },

    healFull(mon) {
      mon.hp = this.maxHp(mon);
      mon.status = null;
    },

    // Sở trường của loài: chỉ số nổi trội nhất trong Công/Thủ/Tốc, hoặc 'balanced'
    role(speciesId) {
      const b = G.MONSTERS[speciesId].base;
      const sorted = STATS.slice().sort((x, y) => b[y] - b[x]);
      return b[sorted[0]] >= b[sorted[1]] * G.ROLE_MARGIN ? sorted[0] : 'balanced';
    },

    // ---------- Liên kết (chỉ thú khởi đầu, ẩn) ----------
    addBond(mon, n) {
      if (!mon || !mon.starter) return;
      mon.bond = U().clamp((mon.bond || 0) + n, 0, G.BOND_MAX);
    },

    // ---------- Rèn luyện ----------
    trainTotal(mon) {
      return STATS.reduce((s, k) => s + (mon.train[k] || 0), 0);
    },

    // Số điểm còn có thể luyện thêm cho một hướng
    addTrainRoom(mon, stat) {
      return Math.max(0, Math.min(G.TRAIN_MAX - mon.train[stat], G.TRAIN_TOTAL_MAX - this.trainTotal(mon)));
    },

    // Cộng điểm rèn luyện, tôn trọng giới hạn. Trả về số điểm thực nhận.
    addTrain(mon, stat, n) {
      const got = Math.max(0, Math.min(n, this.addTrainRoom(mon, stat)));
      if (got > 0) {
        const before = this.maxHp(mon);
        mon.train[stat] += got;
        mon.hp += this.maxHp(mon) - before;
      }
      return got;
    },

    // Tăng tư chất, tôn trọng giới hạn. Trả về số điểm thực nhận.
    addApt(mon, n) {
      const got = Math.max(0, Math.min(n, this.aptCap(mon) - mon.apt));
      if (got > 0) {
        const before = this.maxHp(mon);
        mon.apt += got;
        mon.hp += this.maxHp(mon) - before;
      }
      return got;
    },

    // ---------- EXP ----------
    expYield(enemy, isTrainer) {
      const sp = G.MONSTERS[enemy.species];
      return Math.max(1, Math.floor(((sp.baseExp * enemy.level) / 5) * (isTrainer ? 1.5 : 1)));
    },

    // Cộng EXP, trả về danh sách sự kiện: { type: 'level', level } và { type: 'learn', skill }
    addExp(mon, amount) {
      const events = [];
      mon.exp += amount;
      const sp = G.MONSTERS[mon.species];
      while (mon.level < this.MAX_LEVEL && mon.exp >= this.expForLevel(mon.level + 1)) {
        const before = this.maxHp(mon);
        mon.level++;
        mon.hp += this.maxHp(mon) - before;
        events.push({ type: 'level', level: mon.level });
        for (const [l, s] of sp.learnset) {
          if (l === mon.level && !mon.skills.includes(s)) events.push({ type: 'learn', skill: s });
        }
      }
      return events;
    },

    expProgress(mon) {
      if (mon.level >= this.MAX_LEVEL) return 1;
      const a = this.expForLevel(mon.level), b = this.expForLevel(mon.level + 1);
      return U().clamp((mon.exp - a) / (b - a), 0, 1);
    },

    // ---------- Tiến hóa (ẩn với người chơi) ----------
    // Hướng rèn luyện cao nhất (ưu tiên Công > Thủ > Tốc khi bằng nhau), null nếu chưa luyện
    mainTrain(mon) {
      let best = null, v = 0;
      for (const k of STATS) if ((mon.train[k] || 0) > v) { v = mon.train[k]; best = k; }
      return best;
    },

    // Cấp tiến hóa: dạng cuối thú khởi đầu tiến hóa sớm hơn nếu tư chất cao
    evoLevel(mon, e) {
      return e.levelLowApt && mon.apt < G.APT_FAST_EVO ? e.levelLowApt : e.level;
    },

    // Dạng sẽ tiến hóa thành, hoặc null nếu chưa đủ điều kiện.
    // Thứ tự ưu tiên: Hắc Hóa (Âm Khí) > Ánh Sáng (Liên kết) > hướng rèn luyện cao nhất > mặc định
    evoTarget(mon) {
      const e = G.MONSTERS[mon.species].evolve;
      if (!e || !e.level || mon.level < this.evoLevel(mon, e)) return null;
      if (mon.evoHold && mon.level <= mon.evoHold) return null; // người chơi vừa dừng tiến hóa
      let to = e.default;
      if (e.dark && (mon.amKhi || 0) >= G.AM_KHI_NEEDED) to = e.dark;
      else if (e.bond && (mon.bond || 0) >= G.BOND_LIGHT) to = e.bond;
      else {
        const main = this.mainTrain(mon);
        if (main && e[main]) to = e[main];
      }
      return G.MONSTERS[to] ? to : null;
    },

    evolve(mon, to) {
      const before = this.maxHp(mon);
      mon.species = to;
      mon.evoHold = 0;
      mon.hp += this.maxHp(mon) - before;
    },

    // Các loài cùng dòng tiến hóa (để sổ tay hiện dạng liên quan đã khám phá)
    related(id) {
      if (!this._graph) {
        const g = {};
        const link = (a, b) => { (g[a] = g[a] || new Set()).add(b); (g[b] = g[b] || new Set()).add(a); };
        for (const [k, sp] of Object.entries(G.MONSTERS)) {
          const e = sp.evolve;
          if (!e) continue;
          for (const key of ['default', 'atk', 'def', 'spd', 'bond', 'dark']) if (e[key] && G.MONSTERS[e[key]]) link(k, e[key]);
        }
        this._graph = g;
      }
      const seen = new Set([id]), queue = [id];
      while (queue.length) {
        const cur = queue.shift();
        for (const n of this._graph[cur] || []) if (!seen.has(n)) { seen.add(n); queue.push(n); }
      }
      seen.delete(id);
      return [...seen];
    },
  };
})();
