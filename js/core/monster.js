// =============================================================
// CÁ THỂ THÚ: tạo thú, tính chỉ số, EXP, lên cấp, tiến hóa
// Công thức:
//   Chỉ số = floor((2 × gốc + gen) × cấp / 100) + 5
//   HP     = floor((2 × HPgốc + gen) × cấp / 100) + cấp + 10
//   EXP cần để đạt cấp L = L³
//   EXP nhận = EXP gốc × cấp địch / 5 (× 1.5 nếu đấu với trùm)
// =============================================================
window.G = window.G || {};

(function () {
  const U = () => G.util;

  G.Mon = {
    MAX_LEVEL: 50,

    expForLevel(l) {
      return l <= 1 ? 0 : l * l * l;
    },

    create(speciesId, level) {
      const sp = G.MONSTERS[speciesId];
      if (!sp) throw new Error('Không có loài thú: ' + speciesId);
      const mon = {
        uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        species: speciesId,
        nickname: null,
        level,
        exp: this.expForLevel(level),
        genes: { hp: U().randInt(0, 15), atk: U().randInt(0, 15), def: U().randInt(0, 15), spd: U().randInt(0, 15) },
        skills: this.skillsAtLevel(sp, level),
        hp: 0,
        status: null,
      };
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
      return mon.nickname || G.MONSTERS[mon.species].name;
    },

    stats(mon) {
      const b = G.MONSTERS[mon.species].base, g = mon.genes, L = mon.level;
      const f = (base, gene) => Math.floor(((2 * base + gene) * L) / 100) + 5;
      return {
        hp: Math.floor(((2 * b.hp + g.hp) * L) / 100) + L + 10,
        atk: f(b.atk, g.atk),
        def: f(b.def, g.def),
        spd: f(b.spd, g.spd),
      };
    },

    maxHp(mon) {
      return this.stats(mon).hp;
    },

    healFull(mon) {
      mon.hp = this.maxHp(mon);
      mon.status = null;
    },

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

    // Tỉ lệ EXP đã có trong cấp hiện tại (0–1), để vẽ thanh EXP
    expProgress(mon) {
      if (mon.level >= this.MAX_LEVEL) return 1;
      const a = this.expForLevel(mon.level), b = this.expForLevel(mon.level + 1);
      return U().clamp((mon.exp - a) / (b - a), 0, 1);
    },

    canEvolve(mon) {
      const e = G.MONSTERS[mon.species].evolve;
      return !!(e && mon.level >= e.level && G.MONSTERS[e.to]);
    },

    evolve(mon) {
      const before = this.maxHp(mon);
      mon.species = G.MONSTERS[mon.species].evolve.to;
      mon.hp += this.maxHp(mon) - before;
    },
  };
})();
