// =============================================================
// MÀN CHIẾN ĐẤU THEO LƯỢT
// Luồng: chọn hành động → xếp lượt theo tốc độ → ra đòn → kiểm tra gục → lặp
// Công thức sát thương:
//   ((2 × cấp / 5 + 2) × uy lực × Tấn công / Phòng thủ / 50 + 2)
//   × hệ số khắc chế × 1.5 nếu chiêu cùng hệ × chí mạng 1.5 (6,25%) × ngẫu nhiên 0.85–1
// Công thức bắt thú:
//   tỉ lệ gốc × (1 − 2/3 × máu hiện tại / máu tối đa) × hệ số bóng × 1.5 nếu đang ngủ
// =============================================================
window.G = window.G || {};

(function () {
  const U = () => G.util;
  const esc = (s) => G.util.esc(s);

  const PAL = {
    lang:     { sky: '#bfe3ff', hill: '#a5d98a', ground: '#a9d97c', plat: '#8cc062' },
    dong_co:  { sky: '#bfe3ff', hill: '#9fd38a', ground: '#a9d97c', plat: '#86bb5c' },
    rung_sau: { sky: '#9cc6a8', hill: '#4f8f55', ground: '#6aa65a', plat: '#558f48' },
  };
  const EN = { x: 470, y: 142, size: 112 }; // vị trí thú địch
  const PL = { x: 170, y: 262, size: 138 }; // vị trí thú của bạn

  G.Battle = {
    time: 0,

    start(cfg) {
      return new Promise((resolve) => {
        this.cfg = cfg;
        this._resolve = resolve;
        this.enemies = cfg.enemies;
        this.ei = 0;
        this.party = G.state.party;
        this.pi = Math.max(0, this.party.findIndex((m) => m.hp > 0));
        this.zone = cfg.zone || 'dong_co';
        this.disp = {};
        this.fx = { intro: 1, pIntro: 0, pLunge: 0, eLunge: 0, pHit: 0, eHit: 0, pFaint: 0, eFaint: 0,
          pFainting: false, eFainting: false, pGone: false, eGone: false, ball: null, evo: null };
        this._lastMain = 0;
        this._lastSkill = 0;
        this.part = {}; // thành tích rèn luyện của từng thú đã ra sân
        this.bs = {};   // trạng thái trong trận: Nhiệt Huyết, Gồng mình, lượt ra sân
        this.turn = 0;
        this.newFind = G.discover(this.E.species);
        if (this.E.variant) G.state.dex.variant[this.E.species] = true;
        G.scene = this;
        G.audio.music(cfg.kind === 'trainer' ? 'boss' : 'battle');
        this.run()
          .then((r) => this.finish(r))
          .catch((err) => { console.error(err); this.finish('run'); });
      });
    },

    get P() { return this.party[this.pi]; },
    get E() { return this.enemies[this.ei]; },
    isTrainer() { return this.cfg.kind === 'trainer'; },
    say(t, o) { return G.ui.say(t, o); },
    track(mon) { return this.part[mon.uid] || (this.part[mon.uid] = { hits: 0, taken: 0, first: 0, darkKos: 0 }); },

    bstate(mon) { return this.bs[mon.uid] || (this.bs[mon.uid] = { heat: 0, gutsUsed: false, entry: this.turn }); },
    enter(mon) { this.bstate(mon).entry = this.turn; },
    spd(mon) {
      const v = G.Mon.stats(mon).spd;
      return G.Mon.has(mon, 'vo_nong') && !mon.variant ? Math.floor(v * 0.9) : v;
    },
    // Đặc quyền Liên kết (ẩn, chỉ thú khởi đầu)
    bondAt(mon, key) { return !!mon && !!mon.starter && (mon.bond || 0) >= G.BOND_PERKS[key]; },
    canSleep(mon) { return !mon.status && !G.Mon.has(mon, 'da_tron'); },
    sleepTurns(mon) { return this.bondAt(mon, 'crit') ? 1 : U().randInt(1, 3); },
    evasion(mon) {
      if (G.Mon.has(mon, 'luot_song')) return 0.15;
      if (G.Mon.has(mon, 'an_bong') && this.turn === this.bstate(mon).entry) return mon.variant ? 0.35 : 0.2;
      return 0;
    },
    traitName(mon) { const t = G.Mon.traitText(mon); return t ? t.name : ''; },

    // Bấm X trong lúc tiến hóa để dừng lại
    onAction(act) {
      if (act === 'b' && this.fx.evo && !this.fx.evo.done) this.fx.evo.cancel = true;
    },

    async announceFind(isNew, speciesId) {
      if (isNew) await this.say(`Khám phá mới: ${G.MONSTERS[speciesId].name} đã được ghi vào sổ tay!`);
    },

    label(who) {
      if (who === 'p') return G.Mon.name(this.P);
      const n = G.Mon.name(this.E);
      return this.isTrainer() ? `${n} của ${this.cfg.trainerName}` : `${n} hoang dã`;
    },

    // ---------------- Vòng lặp trận đấu ----------------
    async run() {
      await U().wait(350);
      if (this.isTrainer()) {
        await this.say(`${this.cfg.trainerName} muốn thách đấu!`);
        await this.say(`${this.cfg.trainerName} cho ra ${G.Mon.name(this.E)}!`);
      } else if (this.E.variant) {
        G.audio.sfx('evolve');
        await this.say(`Ồ! Một con ${G.Mon.name(this.E)} biến dị xuất hiện! Màu sắc của nó thật lạ!`);
      } else {
        await this.say(`Một con ${G.Mon.name(this.E)} hoang dã xuất hiện!`);
      }
      await this.announceFind(this.newFind, this.E.species);
      this.track(this.P);
      this.enter(this.P);
      this.enter(this.E);
      await this.say(`Lên nào, ${G.Mon.name(this.P)}!`);
      for (;;) {
        const act = await this.chooseAction();
        const r = await this.doTurn(act);
        if (r) return r;
        await this.endTurn();
      }
    },

    async chooseAction() {
      for (;;) {
        const i = await G.ui.choose(
          [{ label: 'Chiêu thức' }, { label: 'Túi đồ' }, { label: 'Đổi thú' }, { label: 'Chạy', disabled: this.isTrainer() }],
          { prompt: `${G.Mon.name(this.P)} sẽ làm gì?`, pos: 'battle', grid: true, cancel: false, start: this._lastMain }
        );
        this._lastMain = i;
        if (i === 0) {
          const s = await this.chooseSkill();
          if (s) return { type: 'skill', skill: s };
        } else if (i === 1) {
          const a = await this.chooseItem();
          if (a) return a;
        } else if (i === 2) {
          const t = await this.chooseSwitch(false);
          if (t >= 0) return { type: 'switch', to: t };
        } else if (i === 3) {
          return { type: 'run' };
        }
      }
    },

    async chooseSkill() {
      const P = this.P;
      const opts = P.skills.map((id) => {
        const s = G.SKILLS[id];
        const info = s.kind === 'damage' ? `uy lực ${s.power}` : s.kind === 'heal' ? 'hồi máu' : 'ru ngủ';
        return { labelHTML: esc(s.name), subHTML: `${G.ui.typeBadge(s.type)}${info}` };
      });
      const i = await G.ui.choose(opts, { prompt: 'Chọn chiêu thức', pos: 'battle-tall', start: this._lastSkill });
      if (i < 0) return null;
      this._lastSkill = i;
      return P.skills[i];
    },

    async chooseItem() {
      const bag = G.state.bag;
      const ids = Object.keys(G.ITEMS).filter((id) => (bag[id] || 0) > 0);
      if (!ids.length) { await this.say('Túi đồ trống trơn!'); return null; }
      const opts = ids.map((id) => {
        const it = G.ITEMS[id];
        const blocked = it.kind === 'ball' && this.isTrainer();
        return { label: it.name, sub: blocked ? 'không dùng với trùm' : `x${bag[id]}`, disabled: blocked };
      });
      const i = await G.ui.choose(opts, { prompt: 'Dùng vật phẩm nào?', pos: 'battle-tall' });
      if (i < 0) return null;
      const id = ids[i], it = G.ITEMS[id];
      if (it.kind === 'ball') return { type: 'ball', item: id };
      if (it.kind === 'heal') {
        const t = await G.ui.choose(this.party.map((m) => this.monOpt(m, m.hp <= 0 || m.hp >= G.Mon.maxHp(m))),
          { prompt: `Dùng ${it.name} cho con nào?`, pos: 'battle-tall' });
        if (t < 0) return null;
        return { type: 'heal', item: id, target: t };
      }
      return null;
    },

    monOpt(m, disabled) {
      const max = G.Mon.maxHp(m);
      return {
        icon: G.sprites.monIcon(m),
        iconStyle: G.sprites.iconStyle(m),
        labelHTML: `${esc(G.Mon.name(m))} <small>Lv${m.level}</small>`,
        subHTML: m.hp <= 0 ? 'đã gục' : `${G.ui.hpBar(m.hp, max)}${m.hp}/${max}`,
        disabled,
      };
    },

    async chooseSwitch(forced) {
      const opts = this.party.map((m, i) => this.monOpt(m, m.hp <= 0 || i === this.pi));
      if (!opts.some((o) => !o.disabled)) {
        if (!forced) await this.say('Không còn thú nào khác để đổi!');
        return -1;
      }
      return G.ui.choose(opts, { prompt: forced ? 'Chọn thú ra sân tiếp theo' : 'Đổi sang con nào?', pos: 'battle-tall', cancel: !forced });
    },

    async doTurn(act) {
      if (act.type === 'run') {
        const ps = this.spd(this.P), es = this.spd(this.E);
        if (ps >= es || U().chance(0.6)) { await this.say('Chạy thoát an toàn!'); return 'run'; }
        await this.say('Không chạy thoát được!');
        return this.enemyTurn();
      }
      if (act.type === 'ball') {
        const r = await this.throwBall(act.item);
        if (r) return r;
        return this.enemyTurn();
      }
      if (act.type === 'heal') {
        const it = G.ITEMS[act.item], m = this.party[act.target];
        G.state.bag[act.item]--;
        const before = m.hp;
        m.hp = Math.min(G.Mon.maxHp(m), m.hp + it.amount);
        G.audio.sfx('heal');
        await this.animHp();
        await this.say(`${G.Mon.name(m)} hồi ${m.hp - before} máu!`);
        return this.enemyTurn();
      }
      if (act.type === 'switch') {
        await this.switchTo(act.to, false);
        return this.enemyTurn();
      }
      // Dùng chiêu: ai nhanh hơn đánh trước
      const eSkill = this.aiPick();
      const ps = this.spd(this.P), es = this.spd(this.E);
      const pFirst = ps > es || (ps === es && Math.random() < 0.5);
      const order = pFirst ? [['p', act.skill], ['e', eSkill]] : [['e', eSkill], ['p', act.skill]];
      if (pFirst) this.track(this.P).first++;
      for (const [who, skill] of order) {
        await this.useSkill(who, skill);
        const r = await this.checkFaints();
        if (r === 'swap') return null;
        if (r) return r;
      }
      return null;
    },

    async enemyTurn() {
      await this.useSkill('e', this.aiPick());
      const r = await this.checkFaints();
      return r === 'swap' ? null : r;
    },

    // Máy chọn chiêu: thường chọn chiêu có lợi nhất, đôi khi chọn bừa
    aiPick() {
      const E = this.E, P = this.P, list = E.skills;
      if (!this.cfg.smartAI && Math.random() < 0.3) return list[U().randInt(0, list.length - 1)];
      const eTypes = G.Mon.types(E), pTypes = G.Mon.types(P);
      const hpRatio = E.hp / G.Mon.maxHp(E);
      let best = list[0], bestScore = -1;
      for (const id of list) {
        const s = G.SKILLS[id];
        let score = 0;
        if (s.kind === 'damage') score = s.power * G.typeMultiplier(s.type, pTypes) * (eTypes.includes(s.type) ? 1.5 : 1) * s.accuracy;
        else if (s.kind === 'sleep') score = this.canSleep(P) ? 50 : 0;
        else if (s.kind === 'heal') score = hpRatio < 0.4 ? 90 : 0;
        score *= 0.9 + Math.random() * 0.2;
        if (score > bestScore) { bestScore = score; best = id; }
      }
      return best;
    },

    calcDamage(user, target, sk) {
      const a = G.Mon.stats(user), d = G.Mon.stats(target);
      const mult = G.typeMultiplier(sk.type, G.Mon.types(target));
      const stab = G.Mon.types(user).includes(sk.type) ? 1.5 : 1;
      const crit = Math.random() < (this.bondAt(user, 'crit') ? 0.125 : 0.0625);
      const heat = G.Mon.has(user, 'nhiet_huyet') ? 1 + 0.1 * this.bstate(user).heat : 1;
      let reduce = 1;
      if (G.Mon.has(target, 'long_xu') && sk.type === 'thuong') reduce *= target.variant ? 0.7 : 0.85;
      if (G.Mon.has(target, 'vo_nong')) reduce *= target.variant ? 0.65 : 0.75;
      const base = ((2 * user.level) / 5 + 2) * sk.power * ((a.atk * heat) / d.def) / 50 + 2;
      const dmg = Math.max(1, Math.floor(base * mult * stab * (crit ? 1.5 : 1) * reduce * (0.85 + Math.random() * 0.15)));
      return { dmg, mult, crit };
    },

    async useSkill(who, id) {
      const user = who === 'p' ? this.P : this.E;
      const target = who === 'p' ? this.E : this.P;
      const tw = who === 'p' ? 'e' : 'p';
      if (!user || user.hp <= 0) return;
      const sk = G.SKILLS[id];

      if (user.status && user.status.type === 'ngu') {
        if (user.status.turns > 0) {
          user.status.turns--;
          G.audio.sfx('sleep');
          await this.say(`${this.label(who)} đang ngủ say...`);
          return;
        }
        user.status = null;
        await this.say(`${this.label(who)} đã tỉnh dậy!`);
      }

      await this.say(`${this.label(who)} dùng ${sk.name}!`, { auto: 700, keep: true });
      this.fx[who + 'Lunge'] = 0.3;
      await U().wait(220);

      let acc = sk.accuracy;
      if (sk.kind === 'sleep' && G.Mon.has(user, 'anh_dem')) acc = Math.min(1, acc + (user.variant ? 0.35 : 0.2));
      if (!U().chance(acc)) {
        G.audio.sfx('miss');
        await this.say('Nhưng trượt mất rồi!');
        return;
      }
      if (sk.kind !== 'heal') {
        const ev = this.evasion(target);
        if (ev && Math.random() < ev) {
          G.audio.sfx('miss');
          await this.say(`${this.label(tw)} né được đòn! (${this.traitName(target)})`);
          return;
        }
      }
      if (sk.kind === 'heal') {
        const max = G.Mon.maxHp(user);
        if (user.hp >= max) { await this.say('Nhưng máu đã đầy rồi!'); return; }
        user.hp = Math.min(max, user.hp + Math.ceil(max / 2));
        G.audio.sfx('heal');
        await this.animHp();
        await this.say(`${this.label(who)} đã hồi phục sức lực!`);
        return;
      }
      if (sk.kind === 'sleep') {
        if (target.status) { await this.say('Nhưng không có tác dụng.'); return; }
        if (G.Mon.has(target, 'da_tron')) { await this.say(`Nhưng ${this.label(tw)} không bị ngủ! (Da Trơn)`); return; }
        target.status = { type: 'ngu', turns: this.sleepTurns(target) };
        G.audio.sfx('sleep');
        await this.say(`${this.label(tw)} đã ngủ thiếp đi!`);
        return;
      }
      const { dmg, mult, crit } = this.calcDamage(user, target, sk);
      this.fx[tw + 'Hit'] = 0.45;
      G.audio.sfx(mult > 1 ? 'super' : mult < 1 ? 'weak' : 'hit');
      let guts = false;
      const hpBefore = target.hp;
      if (dmg >= target.hp && this.bondAt(target, 'guts') && !this.bstate(target).gutsUsed && Math.random() < 0.25) {
        this.bstate(target).gutsUsed = true;
        target.hp = 1;
        guts = true;
      } else {
        target.hp = Math.max(0, target.hp - dmg);
      }
      if (who === 'p') this.track(user).hits++;
      else if (target.hp > 0) this.track(target).taken++;
      await this.animHp();
      if (crit) await this.say('Đòn chí mạng!');
      if (mult > 1) await this.say('Rất hiệu quả!');
      else if (mult < 1) await this.say('Không hiệu quả lắm...');
      if (guts) await this.say(`${this.label(tw)} gồng mình trụ lại vì bạn!`);
      await this.afterHit(who, user, tw, target, sk, hpBefore - target.hp);
    },

    // Hiệu ứng đặc tính sau khi một đòn trúng
    async afterHit(who, user, tw, target, sk, dmg) {
      const heal = async (m, w, n, why) => {
        const max = G.Mon.maxHp(m);
        if (m.hp <= 0 || m.hp >= max) return;
        const got = Math.min(max - m.hp, Math.max(1, n));
        m.hp += got;
        await this.animHp();
        await this.say(`${this.label(w)} hồi ${got} máu. (${why})`, { auto: 1100 });
      };
      if (G.Mon.has(user, 'hut_mau')) await heal(user, who, Math.floor(dmg * (user.variant ? 0.25 : 0.125)), this.traitName(user));
      if (target.hp > 0 && G.Mon.has(target, 'nhiet_huyet') && this.bstate(target).heat < 3) {
        this.bstate(target).heat++;
        await this.say(`${this.label(tw)} nóng máu hơn! (Nhiệt Huyết)`, { auto: 1100 });
      }
      if (target.hp > 0 && G.Mon.has(target, 'da_tron') && target.variant) {
        await heal(target, tw, Math.floor(G.Mon.maxHp(target) / 16), this.traitName(target));
      }
      const spore = G.Mon.has(target, 'bao_tu') || G.Mon.has(target, 'doc_bao');
      if (spore && user.hp > 0 && this.canSleep(user) && Math.random() < (target.variant ? 0.35 : 0.2)) {
        user.status = { type: 'ngu', turns: this.sleepTurns(user) };
        G.audio.sfx('sleep');
        await this.say(`Bào tử của ${this.label(tw)} làm ${this.label(who)} ngủ thiếp đi!`);
      }
      if (G.Mon.has(user, 'me_hon') && sk.type === 'toi' && target.hp > 0 && this.canSleep(target) && Math.random() < (user.variant ? 0.25 : 0.15)) {
        target.status = { type: 'ngu', turns: this.sleepTurns(target) };
        G.audio.sfx('sleep');
        await this.say(`${this.label(tw)} bị mê hồn, ngủ thiếp đi! (Mê Hồn)`);
      }
    },

    // Cuối mỗi lượt: đặc tính hồi máu
    async endTurn() {
      for (const who of ['p', 'e']) {
        const m = who === 'p' ? this.P : this.E;
        if (!m || m.hp <= 0) continue;
        let frac = 0;
        if (G.Mon.has(m, 'sinh_soi')) frac = 1 / 16;
        if (G.Mon.has(m, 'nguyet_quang')) frac = m.variant ? 1 / 6 : 1 / 10;
        const max = G.Mon.maxHp(m);
        if (frac && m.hp < max) {
          const got = Math.min(max - m.hp, Math.max(1, Math.floor(max * frac)));
          m.hp += got;
          await this.animHp();
          await this.say(`${this.label(who)} hồi ${got} máu. (${this.traitName(m)})`, { auto: 1000 });
        }
      }
      this.turn++;
    },

    async checkFaints() {
      if (this.E.hp <= 0) {
        G.audio.sfx('faint');
        this.fx.eFainting = true;
        if (this.zone === 'rung_sau' && G.Mon.types(this.E).includes('toi') && this.P.hp > 0) this.track(this.P).darkKos++;
        await U().wait(450);
        await this.say(`${this.label('e')} đã gục!`);
        if (this.P.hp > 0) {
          let gain = G.Mon.expYield(this.E, this.isTrainer());
          if (this.bondAt(this.P, 'exp')) gain = Math.floor(gain * 1.25);
          await this.say(`${G.Mon.name(this.P)} nhận được ${gain} EXP!`);
          await this.giveExp(this.P, gain);
        }
        if (this.isTrainer() && this.ei < this.enemies.length - 1) {
          this.ei++;
          Object.assign(this.fx, { eFainting: false, eFaint: 0, eGone: false, intro: 0.6 });
          const isNew = G.discover(this.E.species);
          this.enter(this.E);
          await this.say(`${this.cfg.trainerName} cho ra ${G.Mon.name(this.E)}!`);
          await this.announceFind(isNew, this.E.species);
          return 'swap';
        }
        return 'win';
      }
      if (this.P.hp <= 0) {
        G.audio.sfx('faint');
        this.fx.pFainting = true;
        G.Mon.addBond(this.P, -3);
        await U().wait(450);
        await this.say(`${G.Mon.name(this.P)} đã gục!`);
        if (this.party.some((m) => m.hp > 0)) {
          const t = await this.chooseSwitch(true);
          await this.switchTo(t, true);
          return 'swap';
        }
        return 'lose';
      }
      return null;
    },

    async switchTo(idx, forced) {
      if (!forced) await this.say(`${G.Mon.name(this.P)}, quay về!`);
      this.pi = idx;
      this.track(this.P);
      this.enter(this.P);
      Object.assign(this.fx, { pFainting: false, pFaint: 0, pGone: false, pIntro: 1 });
      await this.say(`Lên nào, ${G.Mon.name(this.P)}!`);
    },

    async giveExp(mon, gain) {
      const before = G.Mon.stats(mon);
      const events = G.Mon.addExp(mon, gain);
      const lastLevel = events.map((e) => e.type).lastIndexOf('level');
      for (let i = 0; i < events.length; i++) {
        const ev = events[i];
        if (ev.type === 'level') {
          if (this.bondAt(mon, 'exp') && ev.level % 3 === 0) G.Mon.addApt(mon, 1);
          G.audio.sfx('levelup');
          await this.say(`${G.Mon.name(mon)} lên cấp ${ev.level}!`);
          if (i === lastLevel) await this.say(G.Mon.statGainText(before, G.Mon.stats(mon)));
        } else if (ev.type === 'learn') {
          await this.learnSkill(mon, ev.skill);
        }
      }
    },

    async learnSkill(mon, id) {
      const name = G.Mon.name(mon), sk = G.SKILLS[id];
      if (mon.skills.length < 4) {
        mon.skills.push(id);
        await this.say(`${name} đã học được ${sk.name}!`);
        return;
      }
      await this.say(`${name} muốn học ${sk.name}, nhưng đã nhớ đủ 4 chiêu.`);
      const opts = mon.skills.map((s) => ({ label: G.SKILLS[s].name, subHTML: G.ui.typeBadge(G.SKILLS[s].type) }));
      opts.push({ label: `Không học ${sk.name}` });
      const i = await G.ui.choose(opts, { prompt: `Quên chiêu nào để học ${sk.name}?`, pos: 'battle-tall', cancel: false });
      if (i >= 0 && i < mon.skills.length) {
        const old = G.SKILLS[mon.skills[i]].name;
        mon.skills[i] = id;
        await this.say(`${name} đã quên ${old} và học được ${sk.name}!`);
      } else {
        await this.say(`${name} đã không học ${sk.name}.`);
      }
    },

    async throwBall(itemId) {
      const it = G.ITEMS[itemId];
      G.state.bag[itemId]--;
      const E = this.E, sp = G.MONSTERS[E.species];
      await this.say(`Bạn ném ${it.name}!`, { auto: 500, keep: true });
      G.audio.sfx('throw');
      this.fx.ball = { t: 0, color: it.color, phase: 'fly', wt: null, caught: false };
      await U().wait(450);
      this.fx.eGone = true;
      this.fx.ball.phase = 'sit';
      await U().wait(450);

      const max = G.Mon.maxHp(E);
      let p = sp.catchRate * (1 - (2 / 3) * (E.hp / max)) * it.bonus * (E.status ? 1.5 : 1);
      p = U().clamp(p, 0.01, 0.95);
      const shakeP = Math.cbrt(p);
      let shakes = 0;
      while (shakes < 3 && Math.random() < shakeP) shakes++;
      for (let i = 0; i < shakes; i++) {
        this.fx.ball.wt = this.time;
        G.audio.sfx('shake');
        await U().wait(650);
      }
      if (shakes >= 3) {
        G.audio.sfx('catch');
        this.fx.ball.caught = true;
        const name = G.Mon.name(E);
        await this.say(`Bắt được ${name} rồi!`);
        G.state.dex.caught[E.species] = true;
        if (E.variant) G.state.dex.variant[E.species] = true;
        E.status = null;
        if (G.state.party.length < 6) {
          G.state.party.push(E);
        } else {
          G.Mon.healFull(E);
          G.state.box.push(E);
          await this.say(`Đội đã đủ 6 con, ${name} được gửi vào kho.`);
        }
        return 'catch';
      }
      this.fx.ball = null;
      this.fx.eGone = false;
      this.fx.eHit = 0.25;
      const msgs = ['Ôi không! Nó thoát ra ngay lập tức!', 'Tiếc quá! Suýt chút nữa rồi!', 'Trời ơi! Chỉ thiếu một chút xíu nữa thôi!'];
      await this.say(msgs[Math.min(shakes, 2)]);
      return null;
    },

    async evolveAnim(m, to) {
      const from = m.species;
      const oldName = G.Mon.name(m);
      this.fx.evo = { from, to, t: 0, done: false, cancel: false };
      await this.say(`Ồ? ${oldName} đang tiến hóa! (Bấm X để dừng lại)`, { auto: 1100, keep: true });
      G.audio.sfx('evolve');
      await U().wait(2400);
      if (this.fx.evo.cancel) {
        m.evoHold = m.level;
        this.fx.evo = null;
        await this.say(`Hử? ${oldName} đã ngừng tiến hóa.`);
        return;
      }
      G.Mon.evolve(m, to);
      this.fx.evo.done = true;
      const isNew = G.discover(to);
      G.state.dex.caught[to] = true;
      G.audio.sfx('levelup');
      await this.say(`Chúc mừng! ${oldName} đã tiến hóa thành ${G.MONSTERS[to].name}!`);
      await this.announceFind(isNew, to);
      this.fx.evo = null;
    },

    // Thưởng rèn luyện sau trận thắng: theo cách đánh, hướng trùng sở trường được nhân đôi.
    // Kèm Âm Khí (ẩn) và Liên kết (ẩn, chỉ thú khởi đầu).
    async applyTraining() {
      for (const [uid, t] of Object.entries(this.part)) {
        const m = this.party.find((x) => x.uid === uid);
        if (!m) continue;
        m.amKhi = (m.amKhi || 0) + t.darkKos;
        G.Mon.addBond(m, 2);
        const role = G.Mon.role(m.species);
        const base = { atk: Math.min(3, t.hits), def: m.hp > 0 ? Math.min(3, t.taken) : 0, spd: Math.min(3, t.first) };
        const parts = [];
        for (const stat of ['atk', 'def', 'spd']) {
          const want = base[stat] * (role === stat ? 2 : 1);
          if (!want) continue;
          const g = G.Mon.addTrain(m, stat, want);
          if (g) parts.push(`${G.TRAIN_NAMES[stat]} +${g}`);
        }
        if (parts.length) await this.say(`${G.Mon.name(m)} rèn luyện thêm: ${parts.join(', ')}.`);
      }
    },

    // Gợi ý mốc Liên kết và Tuyệt Kỹ (ẩn, chỉ thú khởi đầu)
    async bondCheck() {
      for (const m of this.party) {
        if (!m.starter || m.hp <= 0) continue;
        const b = m.bond || 0;
        for (const h of G.BOND_HINTS) {
          if (b >= h.at && (m.bondSeen || 0) < h.at) {
            m.bondSeen = h.at;
            await this.say(h.text(G.Mon.name(m)));
          }
        }
        const sig = G.SIGNATURE_SKILLS[G.MONSTERS[m.species].types[0]];
        if (sig && b >= G.BOND_PERKS.signature && !m.skills.includes(sig) && m.sigOffer !== m.level) {
          m.sigOffer = m.level;
          await this.say(`${G.Mon.name(m)} nhìn bạn thật lâu… Một sức mạnh mới vừa thức tỉnh trong nó!`);
          await this.learnSkill(m, sig);
        }
      }
    },

    async rollDrops() {
      if (this.isTrainer()) return;
      if (this.E.variant) {
        G.state.bag.linh_qua = (G.state.bag.linh_qua || 0) + 1;
        G.audio.sfx('buy');
        await this.say('Con thú biến dị để lại một Linh Quả!');
        return;
      }
      for (const d of G.WILD_DROPS) {
        if (Math.random() < d.chance) {
          G.state.bag[d.id] = (G.state.bag[d.id] || 0) + 1;
          G.audio.sfx('buy');
          await this.say(`Bạn nhặt được ${G.ITEMS[d.id].name}!`);
          return;
        }
      }
    },

    async finish(result) {
      const s = G.state;
      if (result === 'win') {
        const reward = this.isTrainer() ? this.cfg.reward || 0 : this.enemies.reduce((a, m) => a + m.level * 8, 0);
        s.money += reward;
        await this.say(`Bạn nhận được ${reward} xu.`);
        await this.applyTraining();
        await this.rollDrops();
        await this.bondCheck();
      }
      if (result === 'win' || result === 'catch') {
        for (const m of this.party) {
          const to = m.hp > 0 ? G.Mon.evoTarget(m) : null;
          if (to) await this.evolveAnim(m, to);
        }
      }
      for (const m of this.party) m.status = null;
      if (result === 'lose') {
        await this.say('Bạn không còn thú nào chiến đấu được...');
        s.money = Math.floor(s.money / 2);
        for (const m of this.party) G.Mon.healFull(m);
        G.World.respawn();
        await this.say('Bạn vội chạy về làng. Bà Lành đã chữa cho đàn thú, nhưng bạn đánh rơi một nửa số xu.');
      }
      G.ui.hideAll();
      G.World.enter();
      if (result !== 'run') G.saveGame(true);
      const r = this._resolve;
      this._resolve = null;
      if (r) r(result);
    },

    // ---------------- Hoạt ảnh ----------------
    animHp() {
      return new Promise((res) => {
        const start = performance.now();
        const tick = () => {
          const ok = [this.P, this.E].every((m) => !m || Math.abs((this.disp[m.uid] ?? m.hp) - m.hp) < 0.01);
          if (ok || performance.now() - start > 2000) res();
          else requestAnimationFrame(tick);
        };
        tick();
      });
    },

    update(dt) {
      this.time += dt;
      const f = this.fx;
      f.intro = Math.max(0, f.intro - dt * 2.2);
      f.pIntro = Math.max(0, f.pIntro - dt * 2.5);
      for (const k of ['pLunge', 'eLunge', 'pHit', 'eHit']) f[k] = Math.max(0, f[k] - dt);
      if (f.pFainting) f.pFaint = Math.min(1, f.pFaint + dt * 2.5);
      if (f.eFainting) f.eFaint = Math.min(1, f.eFaint + dt * 2.5);
      if (f.ball) f.ball.t += dt;
      if (f.evo) f.evo.t += dt;
      for (const m of [this.P, this.E]) {
        if (!m) continue;
        const d = this.disp[m.uid] ?? m.hp;
        const step = G.Mon.maxHp(m) * 1.4 * dt;
        this.disp[m.uid] = Math.abs(d - m.hp) <= step ? m.hp : d + Math.sign(m.hp - d) * step;
      }
    },

    draw(ctx) {
      const W = G.W, H = G.H, f = this.fx, t = this.time;
      const pal = PAL[this.zone] || PAL.dong_co;
      const bg = G.sprites.images['bg:' + this.zone];
      if (bg) {
        G.sprites.drawCover(ctx, bg, 0, 0, W, H);
      } else {
        ctx.fillStyle = pal.sky;
        ctx.fillRect(0, 0, W, H);
        G.art.ell(ctx, ((t * 10) % (W + 160)) - 80, 46, 44, 13, 'rgba(255,255,255,0.85)');
        G.art.ell(ctx, ((t * 6 + 360) % (W + 160)) - 80, 76, 34, 10, 'rgba(255,255,255,0.7)');
        G.art.ell(ctx, 110, 158, 220, 64, pal.hill);
        G.art.ell(ctx, 540, 166, 260, 72, pal.hill);
        ctx.fillStyle = pal.ground;
        ctx.fillRect(0, 158, W, H - 158);
      }
      G.art.ell(ctx, EN.x, EN.y - 4, 105, 22, pal.plat);
      G.art.ell(ctx, PL.x, PL.y - 4, 125, 26, pal.plat);

      if (f.evo) { this.drawEvo(ctx); return; }

      if (!f.eGone && this.E) {
        const lunge = f.eLunge > 0 ? -Math.sin((1 - f.eLunge / 0.3) * Math.PI) * 24 : 0;
        const shake = f.eHit > 0 ? Math.sin(t * 70) * 5 : 0;
        const white = f.eHit > 0 && Math.floor(f.eHit * 18) % 2 === 0 ? 0.85 : 0;
        G.sprites.drawMonster(ctx, this.E.species, EN.x + f.intro * 340 + lunge + shake, EN.y + f.eFaint * 40, EN.size,
          { faceRight: false, white, alpha: 1 - f.eFaint, t, variant: G.Mon.variantHue(this.E) });
        if (this.E.variant && f.eFaint < 1) this.drawSparkles(ctx, EN.x + f.intro * 340, EN.y - 60, t);
      }
      if (!f.pGone && this.P) {
        const intro = Math.max(f.intro, f.pIntro);
        const lunge = f.pLunge > 0 ? Math.sin((1 - f.pLunge / 0.3) * Math.PI) * 24 : 0;
        const shake = f.pHit > 0 ? Math.sin(t * 70) * 5 : 0;
        const white = f.pHit > 0 && Math.floor(f.pHit * 18) % 2 === 0 ? 0.85 : 0;
        G.sprites.drawMonster(ctx, this.P.species, PL.x - intro * 340 + lunge + shake, PL.y + f.pFaint * 40, PL.size,
          { faceRight: true, white, alpha: 1 - f.pFaint, t: t + 1, variant: G.Mon.variantHue(this.P) });
        if (this.P.variant && f.pFaint < 1) this.drawSparkles(ctx, PL.x - intro * 340, PL.y - 70, t + 2);
      }
      if (f.ball) this.drawBall(ctx);
      this.drawEnemyBox(ctx);
      this.drawPlayerBox(ctx);
    },

    drawSparkles(ctx, cx, cy, t) {
      for (let i = 0; i < 5; i++) {
        const a = t * 1.3 + i * 1.26;
        const r = 50 + Math.sin(t * 2 + i) * 10;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a * 1.3) * 34;
        const s = 2 + (Math.sin(t * 6 + i * 2) + 1) * 1.6;
        ctx.fillStyle = 'rgba(255,240,150,0.9)';
        ctx.beginPath();
        ctx.moveTo(x, y - s * 2); ctx.lineTo(x + s * 0.6, y - s * 0.6); ctx.lineTo(x + s * 2, y);
        ctx.lineTo(x + s * 0.6, y + s * 0.6); ctx.lineTo(x, y + s * 2); ctx.lineTo(x - s * 0.6, y + s * 0.6);
        ctx.lineTo(x - s * 2, y); ctx.lineTo(x - s * 0.6, y - s * 0.6); ctx.closePath(); ctx.fill();
      }
    },

    drawBall(ctx) {
      const b = this.fx.ball;
      let x, y, rot = 0;
      if (b.phase === 'fly') {
        const u = Math.min(1, b.t / 0.45);
        x = 90 + (EN.x - 90) * u;
        y = 250 + (EN.y - 40 - 250) * u - Math.sin(u * Math.PI) * 110;
        rot = u * 12;
      } else {
        x = EN.x;
        y = EN.y - 12;
        if (b.wt != null) {
          const d = this.time - b.wt;
          if (d < 0.45) rot = Math.sin(d * 24) * 0.5 * (1 - d / 0.45);
        }
      }
      G.art.ball(ctx, x, y, 11, b.color, rot);
      if (b.caught) {
        ctx.fillStyle = '#ffe066';
        for (let i = 0; i < 3; i++) {
          const a = this.time * 3 + (i * Math.PI * 2) / 3;
          G.art.ell(ctx, x + Math.cos(a) * 22, y - 10 + Math.sin(a) * 10, 3, 3, '#ffe066');
        }
      }
    },

    drawEvo(ctx) {
      const e = this.fx.evo, W = G.W, H = G.H;
      ctx.fillStyle = 'rgba(12,14,24,0.9)';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,230,140,0.25)';
      ctx.lineWidth = 6;
      for (let i = 0; i < 12; i++) {
        const a = this.time * 0.8 + (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(W / 2, 170);
        ctx.lineTo(W / 2 + Math.cos(a) * 400, 170 + Math.sin(a) * 400);
        ctx.stroke();
      }
      let id = e.from, white = 0;
      if (e.done) id = e.to;
      else { id = Math.floor(e.t * (3 + e.t * 7)) % 2 ? e.to : e.from; white = 1; }
      G.sprites.drawMonster(ctx, id, W / 2, 250, 150, { white, t: this.time });
    },

    drawPanelBox(ctx, x, y, w, h) {
      ctx.fillStyle = '#fdfaf2';
      U().roundRect(ctx, x, y, w, h, 10);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#3a3f58';
      ctx.stroke();
    },

    drawHpBar(ctx, x, y, w, ratio) {
      ratio = U().clamp(ratio, 0, 1);
      ctx.fillStyle = '#d8d2c2';
      U().roundRect(ctx, x, y, w, 9, 4.5); ctx.fill();
      if (ratio > 0) {
        ctx.fillStyle = ratio > 0.5 ? '#4caf50' : ratio > 0.2 ? '#f2b32d' : '#e2463b';
        U().roundRect(ctx, x, y, Math.max(9, w * ratio), 9, 4.5); ctx.fill();
      }
    },

    drawNameLine(ctx, m, x, y, w) {
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#2a2a2a';
      ctx.font = '600 16px "Segoe UI", system-ui, sans-serif';
      const name = G.Mon.name(m);
      ctx.fillText(name, x + 12, y + 18);
      let cx = x + 12 + ctx.measureText(name).width + 10;
      if (m.status && m.status.type === 'ngu') {
        ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = '#5b6b8c';
        U().roundRect(ctx, cx, y + 10, 36, 16, 8); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.fillText('NGỦ', cx + 18, y + 18.5);
        cx += 44;
      }
      const tier = G.Mon.tierKey(m);
      if (tier && tier !== 'pham') {
        const T = G.TIERS[tier];
        ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
        const tw = ctx.measureText(T.name).width + 14;
        if (cx + tw < x + w - 46) {
          ctx.fillStyle = T.color;
          U().roundRect(ctx, cx, y + 10, tw, 16, 8); ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.textAlign = 'center';
          ctx.fillText(T.name, cx + tw / 2, y + 18.5);
          cx += tw + 8;
        }
      }
      ctx.textAlign = 'right';
      ctx.fillStyle = '#4a463c';
      ctx.font = '500 14px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('Lv' + m.level, x + w - 12, y + 18);
      return cx;
    },

    drawEnemyBox(ctx) {
      const m = this.E;
      if (!m || this.fx.eGone) return;
      const x = 16, y = 16, w = 258, h = 60;
      this.drawPanelBox(ctx, x, y, w, h);
      const cx = this.drawNameLine(ctx, m, x, y, w);
      if (G.state.dex.caught[m.species] && !this.isTrainer()) G.art.ball(ctx, Math.min(cx + 4, x + w - 60), y + 18, 6, '#e04b3c');
      ctx.fillStyle = '#c0392b';
      ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('HP', x + 12, y + 42);
      this.drawHpBar(ctx, x + 36, y + 37, w - 50, (this.disp[m.uid] ?? m.hp) / G.Mon.maxHp(m));
    },

    drawPlayerBox(ctx) {
      const m = this.P;
      if (!m) return;
      const x = 370, y = 166, w = 254, h = 84;
      this.drawPanelBox(ctx, x, y, w, h);
      this.drawNameLine(ctx, m, x, y, w);
      const max = G.Mon.maxHp(m);
      const shown = Math.ceil(this.disp[m.uid] ?? m.hp);
      ctx.fillStyle = '#c0392b';
      ctx.font = '700 11px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('HP', x + 12, y + 42);
      this.drawHpBar(ctx, x + 36, y + 37, w - 50, shown / max);
      ctx.fillStyle = '#2a2a2a';
      ctx.font = '600 14px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`${shown}/${max}`, x + w - 14, y + 60);
      ctx.fillStyle = '#d8d2c2';
      ctx.fillRect(x + 12, y + h - 11, w - 24, 4);
      ctx.fillStyle = '#3b8fd9';
      ctx.fillRect(x + 12, y + h - 11, (w - 24) * G.Mon.expProgress(m), 4);
    },
  };
})();
