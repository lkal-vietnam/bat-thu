// =============================================================
// CÁC MENU: menu chính, đội hình, kho thú, túi đồ, sổ tay thú,
// cửa hàng, chọn thú khởi đầu
// Lưu ý thiết kế: KHÔNG hiện cấp tiến hóa, điều kiện tiến hóa, Âm Khí,
// tổng số loài. Chỉ hiện những gì người chơi đã khám phá.
// =============================================================
window.G = window.G || {};

(function () {
  const esc = (s) => G.util.esc(s);
  const say = (t) => G.ui.say(t);
  const badges = (types) => types.map((t) => G.ui.typeBadge(t)).join('');

  // Nhận mã loài, hoặc một cá thể (biến dị được +1 bậc)
  function tierBadge(x) {
    const key = typeof x === 'string' ? G.MONSTERS[x].tier : G.Mon.tierKey(x);
    const T = G.TIERS[key] || G.TIERS.pham;
    return `<span class="type-badge" style="background:${T.color}">${esc(T.name)}</span>`;
  }

  function traitLine(name, desc) {
    return `<div class="md-line md-trait">Đặc tính: <b>${esc(name)}</b> <small>${esc(desc)}</small></div>`;
  }

  function monOption(m, extra) {
    const max = G.Mon.maxHp(m);
    return Object.assign({
      icon: G.sprites.monIcon(m),
      iconStyle: G.sprites.iconStyle(m),
      labelHTML: `${esc(G.Mon.name(m))} <small>Lv${m.level}</small> ${badges(G.Mon.types(m))}`,
      subHTML: m.hp <= 0 ? 'đã gục' : `${G.ui.hpBar(m.hp, max)}${m.hp}/${max}`,
    }, extra || {});
  }

  function trainBars(m) {
    return ['atk', 'def', 'spd'].map((k) => {
      const v = m.train[k] || 0;
      return `<div class="tr-row"><span>${G.TRAIN_NAMES[k]}</span><span class="tr-bar"><i class="tr-${k}" style="width:${(v / G.TRAIN_TOTAL_MAX) * 100}%"></i></span><b>${v}</b></div>`;
    }).join('') + `<div class="tr-total">Tổng ${G.Mon.trainTotal(m)}/${G.TRAIN_TOTAL_MAX}</div>`;
  }

  // Những dạng cùng dòng mà người chơi đã gặp
  function knownRelated(id) {
    const d = G.state.dex;
    return G.Mon.related(id).filter((x) => d.seen[x]).map((x) => G.MONSTERS[x].name);
  }

  G.Menus = {
    async main() {
      for (;;) {
        const s = G.state;
        const i = await G.ui.choose([
          { label: 'Đội hình', sub: `${s.party.length}/6` },
          { label: 'Kho thú', sub: String(s.box.length) },
          { label: 'Túi đồ' },
          { label: 'Sổ tay thú', sub: `${s.dex.order.length} loài` },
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

    // Chi tiết thú: 3 trang (Thông tin / Chỉ số / Chiêu thức), vuốt ngang hoặc ◀ ▶ để đổi
    async detail(m) {
      const sp = G.MONSTERS[m.species], st = G.Mon.stats(m);
      const max = G.Mon.maxHp(m);
      const next = m.level >= G.Mon.MAX_LEVEL ? 0 : G.Mon.expForLevel(m.level + 1) - m.exp;
      const rel = knownRelated(m.species);
      const tr = G.Mon.traitText(m);
      const ist = G.sprites.iconStyle(m);
      const bar = (pct, cls, color) => `<span class="pg-bar"><i class="${cls || ''}" style="width:${Math.round(pct * 100)}%${color ? ';background:' + color : ''}"></i></span>`;
      const hpPct = max ? m.hp / max : 0;
      const hpCol = hpPct > 0.5 ? '#4caf50' : hpPct > 0.2 ? '#f2b32d' : '#e2463b';

      const info =
        '<div class="pg-info">' +
          `<div class="pg-art"><img src="${G.sprites.monIcon(m)}" alt=""${ist ? ` style="${ist}"` : ''}></div>` +
          '<div class="pg-col">' +
            `<div class="md-line">${tierBadge(m)}${badges(G.Mon.types(m))}${m.variant ? '<span class="variant-tag">✦ Biến dị</span>' : ''}</div>` +
            `<div class="pg-row"><span>HP</span>${bar(hpPct, '', hpCol)}<b>${m.hp}/${max}</b></div>` +
            `<div class="pg-row"><span>EXP</span>${bar(G.Mon.expProgress(m), 'pg-exp')}<b>${next ? 'còn ' + next : 'tối đa'}</b></div>` +
            `<div class="pg-kv"><span>Tư chất</span><b>${G.aptRank(m.apt)}</b></div>` +
            `<div class="pg-kv"><span>Sở trường</span><b>${G.ROLE_NAMES[G.Mon.role(m.species)]}</b></div>` +
            `<p class="md-desc">${esc(sp.desc)}</p>` +
            (rel.length ? `<p class="md-desc"><small>Dạng cùng dòng đã gặp: ${esc(rel.join(', '))}</small></p>` : '') +
          '</div>' +
        '</div>';

      const top = Math.max(st.atk, st.def, st.spd, 1);
      const statRow = (label, v, cls) => `<div class="pg-row"><span>${label}</span>${bar(v / top, cls)}<b>${v}</b></div>`;
      const stats =
        '<div class="pg-two">' +
          '<div class="pg-box">' +
            '<div class="md-sub">Chỉ số</div>' +
            `<div class="pg-kv"><span>Máu tối đa</span><b>${max}</b></div>` +
            statRow('Công', st.atk, 'tr-atk') + statRow('Thủ', st.def, 'tr-def') + statRow('Tốc', st.spd, 'tr-spd') +
          '</div>' +
          `<div class="pg-box"><div class="md-sub">Rèn luyện</div>${trainBars(m)}</div>` +
        '</div>' +
        (tr ? `<div class="pg-box pg-trait"><div class="md-sub">Đặc tính: ${esc(tr.name)}</div><div>${esc(tr.desc)}</div></div>` : '');

      const cards = m.skills.map((id) => {
        const s = G.SKILLS[id];
        const kind = s.kind === 'damage' ? `Uy lực <b>${s.power}</b>` : s.kind === 'heal' ? 'Hồi máu' : 'Ru ngủ';
        return '<div class="pg-skill">' +
          `<div class="pg-skill-name">${G.ui.typeBadge(s.type)}${esc(s.name)}</div>` +
          `<div class="pg-skill-meta">${kind} · Chính xác <b>${Math.round(s.accuracy * 100)}%</b></div>` +
          (s.desc ? `<div class="pg-skill-desc">${esc(s.desc)}</div>` : '') +
        '</div>';
      });
      while (cards.length < 4) cards.push('<div class="pg-skill pg-empty">Ô chiêu còn trống</div>');
      const skills = `<div class="pg-skills">${cards.join('')}</div>`;

      this._detailTab = await G.ui.tabs([
        { title: 'Thông tin', html: info },
        { title: 'Chỉ số', html: stats },
        { title: 'Chiêu thức', html: skills },
      ], {
        start: this._detailTab || 0,
        titleHTML: `${esc(G.Mon.name(m))} <small>Lv${m.level}</small>`,
      });
    },

    async bag() {
      for (;;) {
        const bag = G.state.bag;
        const ids = Object.keys(G.ITEMS).filter((id) => (bag[id] || 0) > 0);
        if (!ids.length) { await say('Túi đồ trống trơn.'); return; }
        const i = await G.ui.choose(
          ids.map((id) => ({ labelHTML: `${esc(G.ITEMS[id].name)} <small>${esc(G.ITEMS[id].desc)}</small>`, sub: `x${bag[id]}` })),
          { pos: 'center', title: 'Túi đồ', start: this._bSel || 0 }
        );
        if (i < 0) return;
        this._bSel = i;
        const id = ids[i], it = G.ITEMS[id];
        if (it.kind === 'ball') {
          await say(`${it.name} chỉ dùng được trong trận đấu với thú hoang.`);
          continue;
        }
        const party = G.state.party;
        let opts;
        if (it.kind === 'heal') {
          opts = party.map((m) => monOption(m, { disabled: m.hp <= 0 || m.hp >= G.Mon.maxHp(m) }));
        } else if (it.kind === 'train') {
          opts = party.map((m) => monOption(m, {
            subHTML: `${G.TRAIN_NAMES[it.stat]} ${m.train[it.stat]} · tổng ${G.Mon.trainTotal(m)}/${G.TRAIN_TOTAL_MAX}`,
            disabled: G.Mon.addTrainRoom(m, it.stat) <= 0,
          }));
        } else if (it.kind === 'apt') {
          opts = party.map((m) => monOption(m, { subHTML: `Tư chất: ${G.aptRank(m.apt)}`, disabled: m.apt >= G.Mon.aptCap(m) }));
        } else continue;
        const t = await G.ui.choose(opts, { pos: 'center', title: `Dùng ${it.name} cho con nào?` });
        if (t < 0) continue;
        const m = party[t];
        const name = G.Mon.name(m);
        bag[id]--;
        if (it.kind === 'heal') {
          const before = m.hp;
          m.hp = Math.min(G.Mon.maxHp(m), m.hp + it.amount);
          G.audio.sfx('heal');
          await say(`${name} hồi ${m.hp - before} máu.`);
        } else if (it.kind === 'train') {
          const g = G.Mon.addTrain(m, it.stat, it.amount);
          G.Mon.addBond(m, 2);
          G.audio.sfx('levelup');
          await say(`${name} ăn ngon lành! Rèn luyện ${G.TRAIN_NAMES[it.stat]} +${g}.`);
        } else if (it.kind === 'apt') {
          const before = G.aptRank(m.apt);
          G.Mon.addApt(m, it.amount);
          G.audio.sfx('evolve');
          const after = G.aptRank(m.apt);
          await say(before === after
            ? `${name} cảm thấy khí lực dồi dào hơn.`
            : `${name} cảm thấy khí lực dồi dào hơn. Tư chất lên ${after}!`);
        }
      }
    },

    // Sổ tay: chỉ hiện loài đã gặp, đánh số theo thứ tự khám phá, không lộ tổng số
    async dex() {
      for (;;) {
        const d = G.state.dex;
        if (!d.order.length) { await say('Sổ tay còn trống.'); return; }
        const opts = d.order.map((id, k) => {
          const no = '#' + String(k + 1).padStart(2, '0');
          const v = d.variant && d.variant[id] ? ' ✦' : '';
          return { icon: G.sprites.icon(id), label: `${no} ${G.MONSTERS[id].name}${v}`, sub: d.caught[id] ? 'đã có' : 'đã gặp' };
        });
        const caught = d.order.filter((id) => d.caught[id]).length;
        const i = await G.ui.choose(opts, {
          pos: 'center',
          title: `Sổ tay thú – đã gặp ${d.order.length} loài, đã có ${caught}`,
          start: this._dSel || 0,
        });
        if (i < 0) return;
        this._dSel = i;
        const id = d.order[i], sp = G.MONSTERS[id];
        const rel = knownRelated(id);
        const T = d.caught[id] && G.TRAITS[G.LINE_TRAITS[G.Mon.root(id)]];
        await G.ui.info(
          `<div class="mon-detail"><img class="big" src="${G.sprites.icon(id)}" alt="">` +
          `<div><div class="md-name">${esc(sp.name)}</div><div class="md-line">${tierBadge(id)}${badges(sp.types)}</div>` +
          (T ? traitLine(T.name, T.desc) : '') +
          `<p class="md-desc">${esc(sp.desc)}</p>` +
          (d.variant && d.variant[id] ? '<p class="md-desc"><small>✦ Bạn từng thấy dạng biến dị của loài này.</small></p>' : '') +
          (rel.length ? `<p class="md-desc"><small>Dạng cùng dòng đã gặp: ${esc(rel.join(', '))}</small></p>` : '') +
          (d.caught[id] ? '' : '<p class="md-desc"><small>Bắt hoặc nuôi được để biết thêm.</small></p>') +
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
          const m = G.Mon.create(id, 5, { starter: true, apt: G.util.randInt(30, 40) });
          G.state.party.push(m);
          G.discover(id);
          G.state.dex.caught[id] = true;
          G.audio.sfx('catch');
          await say(`${sp.name} đã trở thành bạn đồng hành của bạn!`);
          return;
        }
      }
    },
  };
})();
