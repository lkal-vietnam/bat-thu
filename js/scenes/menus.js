// =============================================================
// CÁC MENU: menu chính, đội hình, kho thú, túi đồ, sổ tay thú,
// cửa hàng, chọn thú khởi đầu
// =============================================================
window.G = window.G || {};

(function () {
  const esc = (s) => G.util.esc(s);
  const say = (t) => G.ui.say(t);
  const badges = (types) => types.map((t) => G.ui.typeBadge(t)).join('');

  function monOption(m, extra) {
    const max = G.Mon.maxHp(m);
    return Object.assign({
      icon: G.sprites.icon(m.species),
      labelHTML: `${esc(G.Mon.name(m))} <small>Lv${m.level}</small> ${badges(G.MONSTERS[m.species].types)}`,
      subHTML: m.hp <= 0 ? 'đã gục' : `${G.ui.hpBar(m.hp, max)}${m.hp}/${max}`,
    }, extra || {});
  }

  G.Menus = {
    async main() {
      for (;;) {
        const s = G.state;
        const total = Object.keys(G.MONSTERS).length;
        const caught = Object.keys(G.MONSTERS).filter((id) => s.dex.caught[id]).length;
        const i = await G.ui.choose([
          { label: 'Đội hình', sub: `${s.party.length}/6` },
          { label: 'Kho thú', sub: String(s.box.length) },
          { label: 'Túi đồ' },
          { label: 'Sổ tay thú', sub: `${caught}/${total}` },
          { label: 'Lưu game' },
          { label: `Âm thanh: ${G.audio.enabled ? 'Bật' : 'Tắt'}` },
          { label: 'Đóng' },
        ], { pos: 'side', title: 'Menu', start: this._last || 0 });
        this._last = Math.max(0, i);
        if (i === 0) await this.party();
        else if (i === 1) await this.box();
        else if (i === 2) await this.bag();
        else if (i === 3) await this.dex();
        else if (i === 4) {
          const ok = G.saveGame();
          await say(ok ? 'Đã lưu hành trình!' : 'Không lưu được: trình duyệt đang chặn bộ nhớ.');
        } else if (i === 5) G.audio.toggle();
        else return;
      }
    },

    async party() {
      for (;;) {
        const party = G.state.party;
        const i = await G.ui.choose(party.map((m) => monOption(m)), { pos: 'center', title: 'Đội hình', start: this._pSel || 0 });
        if (i < 0) return;
        this._pSel = i;
        const m = party[i];
        const othersOk = party.some((x, k) => k !== i && x.hp > 0);
        const j = await G.ui.choose([
          { label: 'Xem chi tiết' },
          { label: 'Đưa lên đầu đội', disabled: i === 0 },
          { label: 'Gửi vào kho', disabled: party.length <= 1 || !othersOk },
          { label: 'Quay lại' },
        ], { pos: 'corner', prompt: `${G.Mon.name(m)} – làm gì?` });
        if (j === 0) await this.detail(m);
        else if (j === 1) { party.splice(i, 1); party.unshift(m); this._pSel = 0; }
        else if (j === 2) {
          party.splice(i, 1);
          G.Mon.healFull(m);
          G.state.box.push(m);
          this._pSel = 0;
          await say(`${G.Mon.name(m)} đã được gửi vào kho.`);
        }
      }
    },

    async box() {
      for (;;) {
        const box = G.state.box;
        if (!box.length) {
          await say('Kho thú đang trống. Khi đội đủ 6 con, thú bắt thêm sẽ được gửi vào đây.');
          return;
        }
        const i = await G.ui.choose(box.map((m) => monOption(m)), { pos: 'center', title: `Kho thú (${box.length})` });
        if (i < 0) return;
        const m = box[i];
        const j = await G.ui.choose([
          { label: 'Đưa vào đội', disabled: G.state.party.length >= 6 },
          { label: 'Xem chi tiết' },
          { label: 'Quay lại' },
        ], { pos: 'corner', prompt: `${G.Mon.name(m)} – làm gì?` });
        if (j === 0) {
          box.splice(i, 1);
          G.state.party.push(m);
          await say(`${G.Mon.name(m)} đã vào đội.`);
        } else if (j === 1) await this.detail(m);
      }
    },

    async detail(m) {
      const sp = G.MONSTERS[m.species], st = G.Mon.stats(m);
      const next = m.level >= G.Mon.MAX_LEVEL ? 0 : G.Mon.expForLevel(m.level + 1) - m.exp;
      const skills = m.skills.map((id) => {
        const s = G.SKILLS[id];
        const info = s.kind === 'damage' ? 'uy lực ' + s.power : s.kind === 'heal' ? 'hồi máu' : 'ru ngủ';
        return `<div class="md-skill">${G.ui.typeBadge(s.type)} ${esc(s.name)} <small>${info}</small></div>`;
      }).join('');
      await G.ui.info(
        `<div class="mon-detail"><img class="big" src="${G.sprites.icon(m.species)}" alt="">` +
        `<div><div class="md-name">${esc(G.Mon.name(m))} <small>Lv${m.level}</small></div>` +
        `<div class="md-line">${badges(sp.types)}</div>` +
        `<div class="md-line">HP ${m.hp}/${st.hp} · còn ${next} EXP để lên cấp</div>` +
        `<table class="stats"><tr><td>Tấn công</td><td>${st.atk}</td></tr><tr><td>Phòng thủ</td><td>${st.def}</td></tr><tr><td>Tốc độ</td><td>${st.spd}</td></tr></table>` +
        (sp.evolve ? `<div class="md-line"><small>Tiến hóa ở cấp ${sp.evolve.level}</small></div>` : '') +
        `</div></div><div class="md-skills">${skills}</div><p class="md-desc">${esc(sp.desc)}</p>`
      );
    },

    async bag() {
      for (;;) {
        const bag = G.state.bag;
        const ids = Object.keys(G.ITEMS).filter((id) => (bag[id] || 0) > 0);
        if (!ids.length) { await say('Túi đồ trống trơn.'); return; }
        const i = await G.ui.choose(
          ids.map((id) => ({ labelHTML: `${esc(G.ITEMS[id].name)} <small>${esc(G.ITEMS[id].desc)}</small>`, sub: `x${bag[id]}` })),
          { pos: 'center', title: 'Túi đồ' }
        );
        if (i < 0) return;
        const id = ids[i], it = G.ITEMS[id];
        if (it.kind === 'ball') {
          await say(`${it.name} chỉ dùng được trong trận đấu với thú hoang.`);
          continue;
        }
        if (it.kind === 'heal') {
          const party = G.state.party;
          const t = await G.ui.choose(
            party.map((m) => monOption(m, { disabled: m.hp <= 0 || m.hp >= G.Mon.maxHp(m) })),
            { pos: 'center', title: `Dùng ${it.name} cho con nào?` }
          );
          if (t < 0) continue;
          const m = party[t];
          const before = m.hp;
          m.hp = Math.min(G.Mon.maxHp(m), m.hp + it.amount);
          bag[id]--;
          G.audio.sfx('heal');
          await say(`${G.Mon.name(m)} hồi ${m.hp - before} máu.`);
        }
      }
    },

    async dex() {
      const ids = Object.keys(G.MONSTERS);
      for (;;) {
        const d = G.state.dex;
        const caught = ids.filter((id) => d.caught[id]).length;
        const opts = ids.map((id, k) => {
          const no = '#' + String(k + 1).padStart(2, '0');
          if (d.caught[id]) return { icon: G.sprites.icon(id), label: `${no} ${G.MONSTERS[id].name}`, sub: 'đã bắt' };
          if (d.seen[id]) return { icon: G.sprites.icon(id), label: `${no} ${G.MONSTERS[id].name}`, sub: 'đã thấy' };
          return { label: `${no} ???`, disabled: true };
        });
        const i = await G.ui.choose(opts, { pos: 'center', title: `Sổ tay thú – đã bắt ${caught}/${ids.length}`, start: this._dSel || 0 });
        if (i < 0) return;
        this._dSel = i;
        const id = ids[i], sp = G.MONSTERS[id];
        await G.ui.info(
          `<div class="mon-detail"><img class="big" src="${G.sprites.icon(id)}" alt="">` +
          `<div><div class="md-name">${esc(sp.name)}</div><div class="md-line">${badges(sp.types)}</div>` +
          `<p class="md-desc">${esc(sp.desc)}</p>` +
          (d.caught[id] ? '' : '<p class="md-desc"><small>Bắt được để ghi đầy đủ vào sổ tay.</small></p>') +
          '</div></div>'
        );
      }
    },

    async shop() {
      await say('Chú Tư: Chào cháu! Cần mua gì cứ chọn nhé.');
      for (;;) {
        const s = G.state;
        const opts = G.SHOP_ITEMS.map((id) => {
          const it = G.ITEMS[id];
          return { labelHTML: `${esc(it.name)} <small>(đang có ${s.bag[id] || 0})</small>`, sub: `${it.price} xu` };
        });
        const i = await G.ui.choose(opts, {
          pos: 'center',
          title: `Tiệm Chú Tư – bạn có ${s.money} xu`,
          html: '<p class="md-desc" style="margin:0 0 1cqw">Mỗi lần chọn là mua 1 món.</p>',
          start: this._sSel || 0,
        });
        if (i < 0) break;
        this._sSel = i;
        const id = G.SHOP_ITEMS[i], it = G.ITEMS[id];
        if (s.money < it.price) {
          G.audio.sfx('bump');
          await say('Chú Tư: Cháu không đủ xu rồi.');
          continue;
        }
        s.money -= it.price;
        s.bag[id] = (s.bag[id] || 0) + 1;
        G.audio.sfx('buy');
      }
      await say('Chú Tư: Cảm ơn cháu, đi đường cẩn thận nhé!');
    },

    async starter() {
      for (;;) {
        const opts = G.STARTERS.map((id) => {
          const sp = G.MONSTERS[id];
          return { icon: G.sprites.icon(id), labelHTML: `<b>${esc(sp.name)}</b> ${badges(sp.types)}<br><small>${esc(sp.desc)}</small>` };
        });
        const i = await G.ui.choose(opts, { pos: 'center', className: 'big-icons', title: 'Chọn thú đồng hành đầu tiên', cancel: false });
        const id = G.STARTERS[i], sp = G.MONSTERS[id];
        const ok = await G.ui.choose(
          [{ label: 'Chọn con này' }, { label: 'Xem lại' }],
          { pos: 'corner', prompt: `Bạn chọn ${sp.name} (hệ ${G.TYPES[sp.types[0]].name})?`, cancel: false }
        );
        if (ok === 0) {
          const m = G.Mon.create(id, 5);
          G.state.party.push(m);
          G.state.dex.seen[id] = true;
          G.state.dex.caught[id] = true;
          G.audio.sfx('catch');
          await say(`${sp.name} đã trở thành bạn đồng hành của bạn!`);
          return;
        }
      }
    },
  };
})();
