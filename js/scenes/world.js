// =============================================================
// MÀN THẾ GIỚI: đi lại trên bản đồ, gặp thú trong cỏ, nói chuyện với NPC
// =============================================================
window.G = window.G || {};

(function () {
  const DIRV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const SOLID = 'T~R';
  const STEP_TIME = 0.15; // giây cho mỗi bước

  G.World = {
    time: 0,
    locked: false,
    flash: 0,
    _bumpAt: 0,

    // Đọc vị trí người chơi và NPC từ G.state
    setup() {
      const s = G.state;
      this.map = G.MAP;
      this.p = { x: s.player.x, y: s.player.y, fx: s.player.x, fy: s.player.y, dir: s.player.dir || 'down', moving: false, t: 1, steps: 0 };
      this.npcs = G.NPCS.map((n) => {
        const c = Object.assign({}, n);
        if (n.movedFlag && s.flags[n.movedFlag]) { c.x = n.movedTo.x; c.y = n.movedTo.y; c.dir = 'right'; }
        return c;
      });
      this.locked = false;
      this.flash = 0;
    },

    enter() {
      G.scene = this;
      G.audio.music('world');
    },

    syncState() {
      if (!this.p) return;
      Object.assign(G.state.player, { x: this.p.x, y: this.p.y, dir: this.p.dir });
    },

    tileAt(x, y) {
      if (y < 0 || y >= this.map.height || x < 0 || x >= this.map.width) return 'T';
      return this.map.rows[y][x];
    },

    zoneAt(x) {
      return this.map.zones.find((z) => x >= z.fromX && x <= z.toX) || this.map.zones[0];
    },

    npcAt(x, y) {
      return this.npcs.find((n) => n.x === x && n.y === y);
    },

    buildingAt(x, y) {
      return this.map.buildings.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
    },

    isSolid(x, y) {
      return SOLID.includes(this.tileAt(x, y)) || !!this.buildingAt(x, y) || !!this.npcAt(x, y);
    },

    update(dt) {
      this.time += dt;
      const p = this.p;
      if (this.flash > 0) {
        this.flash -= dt;
        if (this.flash <= 0 && this._flashDone) { const f = this._flashDone; this._flashDone = null; f(); }
      }
      if (p.moving) {
        p.t += dt / STEP_TIME;
        if (p.t >= 1) {
          p.t = 1;
          p.moving = false;
          this.onStep();
        }
      }
      if (!p.moving && !this.locked && !G.ui.busy()) {
        const d = G.input.dir();
        if (d) this.tryMove(d);
      }
    },

    tryMove(d) {
      const p = this.p;
      p.dir = d;
      const [dx, dy] = DIRV[d];
      const nx = p.x + dx, ny = p.y + dy;
      if (this.isSolid(nx, ny)) {
        if (this.time - this._bumpAt > 0.3) { G.audio.sfx('bump'); this._bumpAt = this.time; }
        return;
      }
      p.fx = p.x; p.fy = p.y;
      p.x = nx; p.y = ny;
      p.t = 0;
      p.moving = true;
      p.steps++;
    },

    onStep() {
      // Liên kết (ẩn): thú khởi đầu đứng đầu đội, mỗi 100 bước +1
      const lead = G.state.party[0];
      if (lead && lead.starter && lead.hp > 0) {
        lead.walk = (lead.walk || 0) + 1;
        if (lead.walk >= 100) { lead.walk = 0; G.Mon.addBond(lead, 1); }
      }
      const enc = this.map.encounters[this.tileAt(this.p.x, this.p.y)];
      if (!enc) return;
      if (!G.state.party.some((m) => m.hp > 0)) return;
      if (Math.random() < this.map.encounterRate) this.startWild(enc);
    },

    async startWild(enc) {
      this.locked = true;
      G.input.releaseAll();
      const e = G.util.pickWeighted(enc.list);
      const mon = G.Mon.create(e.id, G.util.randInt(e.min, e.max));
      if (G.Mon.canBeVariant(e.id) && Math.random() < (G.debugVariantRate ?? G.VARIANT_RATE)) G.Mon.makeVariant(mon);
      await this.battle({ kind: 'wild', enemies: [mon], zone: enc.zone });
      this.locked = false;
    },

    // Chuyển cảnh nháy màn hình rồi vào trận
    async battle(cfg) {
      G.input.releaseAll();
      G.audio.sfx('encounter');
      await new Promise((res) => { this.flash = 0.8; this._flashDone = res; });
      return G.Battle.start(cfg);
    },

    onAction(act) {
      if (this.locked || this.p.moving || G.scene !== this) return;
      if (act === 'a') this.interact();
      else if (act === 'b') this.openMenu();
    },

    async openMenu() {
      this.locked = true;
      G.input.releaseAll();
      await G.Menus.main();
      this.locked = false;
    },

    async interact() {
      const p = this.p;
      const [dx, dy] = DIRV[p.dir];
      const npc = this.npcAt(p.x + dx, p.y + dy);
      if (!npc) return;
      this.locked = true;
      G.input.releaseAll();
      if (npc.kind !== 'sign') npc.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[p.dir];
      try {
        await npc.talk(npc);
      } finally {
        this.locked = false;
      }
    },

    // Thua trận: về chỗ hồi sinh
    respawn() {
      const r = this.map.respawn;
      Object.assign(this.p, { x: r.x, y: r.y, fx: r.x, fy: r.y, dir: 'up', moving: false, t: 1 });
      this.syncState();
    },

    draw(ctx) {
      const TS = G.TS, W = G.W, H = G.H, p = this.p;
      const k = p.moving ? p.t : 1;
      const px = (p.fx + (p.x - p.fx) * k) * TS;
      const py = (p.fy + (p.y - p.fy) * k) * TS;
      const mapW = this.map.width * TS, mapH = this.map.height * TS;
      const camX = Math.round(G.util.clamp(px + TS / 2 - W / 2, 0, mapW - W));
      const camY = Math.round(G.util.clamp(py + TS / 2 - H / 2, 0, mapH - H));

      ctx.save();
      ctx.translate(-camX, -camY);
      const x0 = Math.floor(camX / TS), x1 = Math.min(this.map.width - 1, Math.floor((camX + W) / TS));
      const y0 = Math.floor(camY / TS), y1 = Math.min(this.map.height - 1, Math.floor((camY + H) / TS));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          G.art.tile(ctx, this.tileAt(x, y), x, y, this.time, this.zoneAt(x).forest);
        }
      }
      for (const b of this.map.buildings) G.art.building(ctx, b);

      // Vẽ NPC và người chơi theo thứ tự từ trên xuống
      const ents = this.npcs.map((n) => ({ y: n.y, n }));
      ents.push({ y: py / TS, player: true });
      ents.sort((a, b) => a.y - b.y);
      for (const e of ents) {
        if (e.player) {
          const step = p.moving ? (Math.floor(p.t * 2 + p.steps) % 2 ? 1 : -1) : 0;
          G.art.person(ctx, px, py, { shirt: '#d64545', hair: '#2b1d14', hat: '#2d4fa3' }, p.dir, step);
        } else if (e.n.kind === 'sign') {
          G.art.sign(ctx, e.n.x * TS, e.n.y * TS);
        } else {
          G.art.person(ctx, e.n.x * TS, e.n.y * TS, e.n.look || {}, e.n.dir, 0);
        }
      }
      ctx.restore();

      this.drawHud(ctx);

      if (this.flash > 0) {
        const on = Math.floor(this.flash * 12) % 2 === 0;
        ctx.fillStyle = on ? 'rgba(10,10,20,0.9)' : 'rgba(255,255,255,0.25)';
        ctx.fillRect(0, 0, W, H);
      }
    },

    drawHud(ctx) {
      const z = this.zoneAt(this.p.x);
      ctx.font = '600 14px "Segoe UI", system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      const label = z.name;
      const w1 = ctx.measureText(label).width + 20;
      ctx.fillStyle = 'rgba(20,22,30,0.72)';
      G.util.roundRect(ctx, 8, 8, w1, 26, 8); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'left';
      ctx.fillText(label, 18, 21);

      const money = `${G.state.money} xu`;
      const w2 = ctx.measureText(money).width + 20;
      ctx.fillStyle = 'rgba(20,22,30,0.72)';
      G.util.roundRect(ctx, G.W - 8 - w2, 8, w2, 26, 8); ctx.fill();
      ctx.fillStyle = '#ffd86b';
      ctx.textAlign = 'right';
      ctx.fillText(money, G.W - 18, 21);
    },
  };
})();
