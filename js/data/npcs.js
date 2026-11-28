// =============================================================
// NHÂN VẬT (NPC) VÀ BIỂN BÁO
// x, y: vị trí ô trên bản đồ | dir: hướng nhìn | look: màu áo, tóc, mũ
// kind: 'sign' = biển báo (không vẽ người)
// talk(npc): kịch bản khi người chơi nói chuyện (dùng await say(...))
// =============================================================
window.G = window.G || {};

(function () {
  const say = (t) => G.ui.say(t);

  const TIPS = [
    'Mẹo: đánh thú hoang còn ít máu rồi mới ném bóng, tỉ lệ bắt sẽ cao hơn nhiều!',
    'Mẹo: thú đang ngủ còn dễ bắt hơn nữa. Chiêu Hát Ru và Phấn Ngủ rất có ích!',
    'Mẹo: Lửa thắng Cỏ, Cỏ thắng Nước, Nước thắng Lửa. Sáng và Tối khắc nhau.',
    'Mẹo: Bà Lành chữa thú miễn phí và lưu hành trình cho bạn.',
    'Mẹo: mỗi con thú chỉ nhớ được 4 chiêu. Hãy chọn chiêu cho khôn ngoan!',
  ];

  G.NPCS = [
    {
      id: 'ba_lanh', name: 'Bà Lành', x: 4, y: 5, dir: 'down',
      look: { shirt: '#e36f8a', hair: '#e6e6e6' },
      async talk() {
        await say('Bà Lành: Chào cháu! Để bà chữa cho đàn thú nhé.');
        for (const m of G.state.party) G.Mon.healFull(m);
        G.audio.sfx('heal');
        G.saveGame(true);
        await say('Bà Lành: Xong rồi, đàn thú khỏe như mới! Bà cũng đã lưu hành trình cho cháu.');
      },
    },
    {
      id: 'chu_tu', name: 'Chú Tư', x: 9, y: 5, dir: 'down',
      look: { shirt: '#3f7fd9', hair: '#3b2a1e' },
      async talk() {
        await G.Menus.shop();
      },
    },
    {
      id: 'be_na', name: 'Bé Na', x: 9, y: 8, dir: 'left',
      look: { shirt: '#f2b32d', hair: '#5a3a1e' },
      async talk() {
        const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
        await say('Bé Na: ' + tip);
      },
    },
    {
      id: 'bien_lang', kind: 'sign', x: 12, y: 10,
      async talk() {
        await say('Biển báo: → Phía đông là Đồng Cỏ Gió. Cỏ cao là nơi thú hoang ẩn nấp!');
      },
    },
    {
      id: 'bien_dong_co', kind: 'sign', x: 14, y: 10,
      async talk() {
        await say('Biển báo: Đồng Cỏ Gió. Thú hoang cấp 2–6.');
      },
    },
    {
      id: 'anh_tuan', name: 'Anh Tuấn', x: 20, y: 10, dir: 'down',
      look: { shirt: '#4caf50', hair: '#222222', hat: '#c0392b' },
      async talk() {
        const f = G.state.flags;
        if (!f.quaAnhTuan) {
          f.quaAnhTuan = true;
          G.state.bag.thuoc_hoi = (G.state.bag.thuoc_hoi || 0) + 3;
          G.state.bag.bong_thuong = (G.state.bag.bong_thuong || 0) + 3;
          G.audio.sfx('buy');
          await say('Anh Tuấn: Mới lên đường hả? Cầm lấy 3 Thuốc Hồi và 3 Bóng Thường này!');
        } else {
          await say('Anh Tuấn: Muốn qua Rừng Sâu thì phải có thú cấp 8. Cứ luyện ở đồng cỏ này trước đã.');
        }
      },
    },
    {
      id: 'ong_gac', name: 'Ông Gác Rừng', x: 26, y: 11, dir: 'left',
      look: { shirt: '#6d5a3a', hair: '#bbbbbb', hat: '#3f5f2f' },
      movedFlag: 'gateOpen', movedTo: { x: 25, y: 10 },
      async talk(npc) {
        const s = G.state;
        if (s.flags.gateOpen) {
          await say('Ông Gác Rừng: Rừng Sâu có thú hoang cấp 8–12. Cẩn thận nhé!');
          return;
        }
        const best = Math.max(...s.party.map((m) => m.level));
        if (best >= 8) {
          await say(`Ông Gác Rừng: Ồ, thú của cháu đã cấp ${best} rồi à? Được, ta cho qua!`);
          s.flags.gateOpen = true;
          npc.x = npc.movedTo.x;
          npc.y = npc.movedTo.y;
          npc.dir = 'right';
          await say('Ông Gác Rừng: Trùm Hắc Phong ở cuối đường mòn. Nghe nói hắn dùng thú hệ Tối và hệ Cỏ...');
        } else {
          await say('Ông Gác Rừng: Rừng Sâu rất nguy hiểm. Khi nào có thú đạt cấp 8 thì ta mới cho qua.');
          await say(`(Thú mạnh nhất của bạn đang ở cấp ${best}.)`);
        }
      },
    },
    {
      id: 'hac_phong', name: 'Hắc Phong', x: 37, y: 11, dir: 'left',
      look: { shirt: '#2b2340', hair: '#f0f0f0', hat: '#1a1426' },
      async talk() {
        if (G.state.flags.bossBeaten) {
          await say('Hắc Phong: Ngươi mạnh thật... Khu rừng này giờ là của ngươi.');
          return;
        }
        await say('Hắc Phong: Hừ, lại một kẻ muốn thách thức ta?');
        await say('Hắc Phong: Ba con thú của ta chưa từng thua ai trong khu rừng này!');
        const i = await G.ui.choose(
          [{ label: 'Thách đấu!' }, { label: 'Để sau' }],
          { prompt: 'Thách đấu Hắc Phong?', pos: 'corner' }
        );
        if (i !== 0) {
          await say('Hắc Phong: Chuẩn bị cho kỹ rồi hãy quay lại.');
          return;
        }
        const team = [
          G.Mon.create('doi_muc', 11),
          G.Mon.create('nam_lun', 12),
          G.Mon.create('cao_bong', 13),
        ];
        const r = await G.World.battle({
          kind: 'trainer', trainerName: 'Hắc Phong', enemies: team,
          reward: 1500, zone: 'rung_sau', smartAI: true,
        });
        if (r === 'win') {
          G.state.flags.bossBeaten = true;
          await say('Hắc Phong: Không thể nào... Ngươi đã thắng!');
          await say('Chúc mừng! Bạn đã đánh bại trùm và hoàn thành bản demo Rừng Thú!');
          G.saveGame(true);
        }
      },
    },
  ];
})();
