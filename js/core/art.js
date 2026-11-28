// =============================================================
// HÌNH VẼ BẰNG CODE (dùng tạm cho tới khi có ảnh thật)
// Ô đất, cây, nước, nhà, nhân vật, bóng bắt thú, và thú "giữ chỗ".
// =============================================================
window.G = window.G || {};

(function () {
  const TS = 32;
  const U = () => G.util;

  function ell(ctx, x, y, rx, ry, fill, stroke, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function poly(ctx, pts, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }

  // ---------------- Ô bản đồ ----------------
  function tile(ctx, ch, x, y, t, forest) {
    const X = x * TS, Y = y * TS;
    const h = U().hash(x, y);
    const ground = forest ? '#5e9a4c' : '#8cc965';
    ctx.fillStyle = ground;
    ctx.fillRect(X, Y, TS, TS);

    switch (ch) {
      case '.':
        if (h % 5 === 0) {
          ctx.fillStyle = forest ? '#4f8a40' : '#79b955';
          ctx.fillRect(X + (h % 20) + 4, Y + ((h >> 5) % 20) + 6, 2, 5);
          ctx.fillRect(X + (h % 20) + 8, Y + ((h >> 5) % 20) + 8, 2, 4);
        }
        break;
      case 'F': {
        const cols = ['#ff7aa2', '#ffd24d', '#ffffff', '#b58cff'];
        for (let i = 0; i < 3; i++) {
          const fx = X + 6 + ((h >> (i * 4)) % 20), fy = Y + 6 + ((h >> (i * 5 + 2)) % 20);
          ell(ctx, fx, fy, 3, 3, cols[(h >> i) % 4]);
          ell(ctx, fx, fy, 1.2, 1.2, '#f7b733');
        }
        break;
      }
      case '=':
        ctx.fillStyle = '#d9c38e';
        ctx.fillRect(X, Y, TS, TS);
        ctx.fillStyle = '#c4ab72';
        ctx.fillRect(X + (h % 24) + 3, Y + ((h >> 4) % 24) + 3, 3, 2);
        ctx.fillRect(X + ((h >> 8) % 24) + 3, Y + ((h >> 12) % 24) + 3, 2, 2);
        break;
      case ',':
      case ';': {
        const dark = ch === ';' ? '#2f6f35' : '#4c9a3c';
        const light = ch === ';' ? '#3f8a45' : '#62b44c';
        const sway = Math.sin(t * 2 + x * 0.7 + y) * 1.5;
        for (let i = 0; i < 4; i++) {
          const bx = X + 3 + i * 7;
          poly(ctx, [[bx, Y + TS - 2], [bx + 3 + sway, Y + 6 + (i % 2) * 5], [bx + 7, Y + TS - 2]], i % 2 ? light : dark);
        }
        break;
      }
      case 'T': {
        ctx.fillStyle = '#7a4f2a';
        ctx.fillRect(X + 13, Y + 20, 6, 11);
        ell(ctx, X + 16, Y + 14, 14, 13, forest ? '#1f6b34' : '#2f8a3e');
        ell(ctx, X + 11, Y + 10, 6, 5, forest ? '#2f8a47' : '#49a852');
        break;
      }
      case '~': {
        ctx.fillStyle = '#3d8fd6';
        ctx.fillRect(X, Y, TS, TS);
        ctx.strokeStyle = '#7fbcf0';
        ctx.lineWidth = 2;
        const o = Math.sin(t * 2 + x + y) * 3;
        ctx.beginPath();
        ctx.moveTo(X + 4 + o, Y + 10); ctx.lineTo(X + 14 + o, Y + 10);
        ctx.moveTo(X + 16 - o, Y + 22); ctx.lineTo(X + 26 - o, Y + 22);
        ctx.stroke();
        break;
      }
      case 'R':
        ell(ctx, X + 16, Y + 18, 13, 10, '#8d8f96', '#5f6168');
        ell(ctx, X + 12, Y + 14, 4, 3, '#b3b5bb');
        break;
    }
  }

  // ---------------- Nhà ----------------
  function building(ctx, b) {
    const X = b.x * TS, Y = b.y * TS, w = b.w * TS, h = b.h * TS;
    const roofH = h * 0.48;
    ctx.lineWidth = 2;
    ctx.fillStyle = '#f2e6cf';
    ctx.strokeStyle = '#8a7356';
    ctx.fillRect(X + 4, Y + roofH - 2, w - 8, h - roofH);
    ctx.strokeRect(X + 4, Y + roofH - 2, w - 8, h - roofH);
    poly(ctx, [[X - 2, Y + roofH], [X + w + 2, Y + roofH], [X + w - 10, Y + 2], [X + 10, Y + 2]], b.roof, U().shade(b.roof, -0.4));
    ctx.fillStyle = U().shade(b.roof, -0.15);
    ctx.fillRect(X + 2, Y + roofH - 8, w - 4, 5);
    // cửa
    ctx.fillStyle = '#7a4f2a';
    ctx.fillRect(X + w / 2 - 9, Y + h - 24, 18, 24);
    ell(ctx, X + w / 2 + 5, Y + h - 12, 1.5, 1.5, '#f2c94c');
    // cửa sổ
    ctx.fillStyle = '#9fd3f5';
    ctx.strokeStyle = '#8a7356';
    ctx.fillRect(X + 12, Y + h - 26, 16, 12); ctx.strokeRect(X + 12, Y + h - 26, 16, 12);
    ctx.fillRect(X + w - 28, Y + h - 26, 16, 12); ctx.strokeRect(X + w - 28, Y + h - 26, 16, 12);
    // biển hiệu
    if (b.kind === 'heal') {
      ell(ctx, X + w / 2, Y + roofH / 2 + 2, 11, 11, '#ffffff', '#8a2b26');
      ctx.fillStyle = '#d9534f';
      ctx.fillRect(X + w / 2 - 2.5, Y + roofH / 2 - 5, 5, 14);
      ctx.fillRect(X + w / 2 - 7, Y + roofH / 2 - 0.5, 14, 5);
    } else if (b.kind === 'shop') {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TIỆM', X + w / 2, Y + roofH / 2 + 2);
    }
  }

  // ---------------- Người ----------------
  function person(ctx, X, Y, look, dir, step) {
    const s = step ? (step > 0 ? 1 : -1) : 0;
    ell(ctx, X + 16, Y + 29, 9, 3, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = '#3a3a4a';
    ctx.fillRect(X + 11, Y + 21 + Math.max(0, s), 4, 8 - Math.max(0, s));
    ctx.fillRect(X + 17, Y + 21 + Math.max(0, -s), 4, 8 - Math.max(0, -s));
    ctx.fillStyle = look.shirt || '#c0392b';
    U().roundRect(ctx, X + 9, Y + 13, 14, 10, 3); ctx.fill();
    ell(ctx, X + 16, Y + 9, 7, 7, '#f2c9a0', '#c99b74');
    ctx.fillStyle = look.hair || '#3b2a1e';
    ctx.beginPath();
    if (dir === 'up') ctx.arc(X + 16, Y + 9, 7.5, 0, Math.PI * 2);
    else ctx.arc(X + 16, Y + 8, 7.5, Math.PI, Math.PI * 2);
    ctx.fill();
    if (look.hat) {
      ctx.fillStyle = look.hat;
      ctx.fillRect(X + 8, Y + 2, 16, 4);
      ctx.fillRect(X + 10, Y - 1, 12, 4);
    }
    ctx.fillStyle = '#222';
    if (dir === 'down') { ctx.fillRect(X + 12, Y + 10, 2, 2); ctx.fillRect(X + 18, Y + 10, 2, 2); }
    else if (dir === 'left') ctx.fillRect(X + 11, Y + 10, 2, 2);
    else if (dir === 'right') ctx.fillRect(X + 19, Y + 10, 2, 2);
  }

  function sign(ctx, X, Y) {
    ctx.fillStyle = '#7a4f2a';
    ctx.fillRect(X + 14, Y + 14, 4, 16);
    ctx.fillStyle = '#b98a52';
    ctx.strokeStyle = '#6b4a26';
    ctx.lineWidth = 2;
    ctx.fillRect(X + 5, Y + 5, 22, 13);
    ctx.strokeRect(X + 5, Y + 5, 22, 13);
    ctx.fillStyle = '#6b4a26';
    ctx.fillRect(X + 9, Y + 9, 14, 2);
    ctx.fillRect(X + 9, Y + 13, 10, 2);
  }

  // ---------------- Bóng bắt thú (quả cầu ngọc có vòng vàng) ----------------
  function ball(ctx, cx, cy, r, color, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.lineWidth = 2;
    // nửa sau của vòng vàng
    ctx.strokeStyle = '#b8862b';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.45, r * 0.42, -0.35, Math.PI, Math.PI * 2); ctx.stroke();
    // quả cầu
    ell(ctx, 0, 0, r, r, color, U().shade(color, -0.45));
    ell(ctx, -r * 0.35, -r * 0.38, r * 0.32, r * 0.22, 'rgba(255,255,255,0.75)', null, -0.6);
    // nửa trước của vòng vàng
    ctx.strokeStyle = '#f2c94c';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.45, r * 0.42, -0.35, 0, Math.PI); ctx.stroke();
    ctx.restore();
  }

  // ---------------- Thú "giữ chỗ" ----------------
  // Vẽ trong khung 100 đơn vị: chân ở y = 0, thân hướng mặt sang TRÁI.
  function eye(ctx, x, y, s, color) {
    ctx.lineWidth = 1.5;
    ell(ctx, x, y, 5.5 * s, 6.5 * s, '#ffffff', '#222222');
    ell(ctx, x - 1.5 * s, y + 0.5, 3 * s, 3.6 * s, color || '#1d1d1d');
    ell(ctx, x - 2.6 * s, y - 1.6 * s, 1.2 * s, 1.2 * s, '#ffffff');
  }

  function drawEars(ctx, kind, top, rx, body, dark, belly) {
    ctx.lineWidth = 3;
    if (kind === 'nhon') {
      poly(ctx, [[-rx * 0.62, top + 10], [-rx * 0.45, top - 16], [-rx * 0.08, top + 5]], body, dark);
      poly(ctx, [[rx * 0.12, top + 5], [rx * 0.4, top - 16], [rx * 0.6, top + 10]], body, dark);
      poly(ctx, [[-rx * 0.5, top + 6], [-rx * 0.44, top - 7], [-rx * 0.22, top + 4]], belly);
      poly(ctx, [[rx * 0.25, top + 4], [rx * 0.39, top - 7], [rx * 0.5, top + 6]], belly);
    } else if (kind === 'tron') {
      ell(ctx, -rx * 0.55, top + 3, 10, 10, body, dark);
      ell(ctx, rx * 0.45, top + 3, 10, 10, body, dark);
      ell(ctx, -rx * 0.55, top + 3, 5, 5, belly);
      ell(ctx, rx * 0.45, top + 3, 5, 5, belly);
    } else if (kind === 'dai') {
      ell(ctx, -rx * 0.35, top - 10, 6, 17, body, dark, -0.15);
      ell(ctx, rx * 0.25, top - 10, 6, 17, body, dark, 0.15);
    } else if (kind === 'rau') {
      ctx.strokeStyle = dark; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-8, top + 4); ctx.quadraticCurveTo(-12, top - 8, -18, top - 18);
      ctx.moveTo(6, top + 4); ctx.quadraticCurveTo(8, top - 8, 12, top - 18);
      ctx.stroke();
      ell(ctx, -18, top - 18, 3.5, 3.5, '#fff27a', dark);
      ell(ctx, 12, top - 18, 3.5, 3.5, '#fff27a', dark);
    } else if (kind === 'sung') {
      ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rx * 0.35, top + 4); ctx.lineTo(-rx * 0.6, top - 22);
      ctx.moveTo(-rx * 0.5, top - 10); ctx.lineTo(-rx * 0.85, top - 16);
      ctx.moveTo(rx * 0.25, top + 4); ctx.lineTo(rx * 0.5, top - 22);
      ctx.moveTo(rx * 0.4, top - 10); ctx.lineTo(rx * 0.75, top - 16);
      ctx.stroke();
      ctx.lineCap = 'butt';
    }
  }

  function drawCrest(ctx, kind, top, rx, ry, cap) {
    ctx.lineWidth = 2.5;
    if (kind === 'lua') {
      poly(ctx, [[-14, top + 7], [-10, top - 12], [-4, top - 3], [1, top - 22], [7, top - 2], [12, top - 10], [14, top + 7]], '#ff9a3c', '#c4501e');
      poly(ctx, [[-6, top + 6], [-2, top - 8], [3, top + 1], [7, top + 6]], '#ffe066');
    } else if (kind === 'la') {
      ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-2, top + 3); ctx.lineTo(0, top - 10); ctx.stroke();
      ell(ctx, 9, top - 14, 11, 5.5, '#5cc24a', '#2e7d32', -0.5);
      ell(ctx, -9, top - 12, 9, 4.5, '#7fd85f', '#2e7d32', 0.5);
    } else if (kind === 'giot') {
      ctx.beginPath();
      ctx.moveTo(0, top - 20);
      ctx.quadraticCurveTo(10, top - 4, 0, top + 4);
      ctx.quadraticCurveTo(-10, top - 4, 0, top - 20);
      ctx.fillStyle = '#8fd0ff'; ctx.fill();
      ctx.strokeStyle = '#2f74b5'; ctx.stroke();
    } else if (kind === 'sao') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 4 : 9, a = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push([Math.cos(a) * r, top - 12 + Math.sin(a) * r]);
      }
      poly(ctx, pts, '#ffe066', '#c9a227');
    } else if (kind === 'sung_nho') {
      poly(ctx, [[-rx * 0.45, top + 6], [-rx * 0.4, top - 10], [-rx * 0.2, top + 4]], '#5a4632', '#3a2a1c');
      poly(ctx, [[rx * 0.05, top + 4], [rx * 0.2, top - 10], [rx * 0.3, top + 6]], '#5a4632', '#3a2a1c');
    } else if (kind === 'nam') {
      ctx.beginPath();
      ctx.ellipse(0, top + 12, rx * 1.3, ry * 0.8, 0, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = cap || '#d9483b'; ctx.fill();
      ctx.strokeStyle = U().shade(cap || '#d9483b', -0.4); ctx.stroke();
      ell(ctx, -rx * 0.6, top + 2, 5, 4, '#fff4ea');
      ell(ctx, rx * 0.1, top - 8, 6, 4.5, '#fff4ea');
      ell(ctx, rx * 0.75, top + 4, 4, 3.5, '#fff4ea');
    }
  }

  function drawTail(ctx, kind, rx, cy, body, dark, t) {
    ctx.lineWidth = 3;
    if (kind === 'lua') {
      const w = Math.sin(t * 8) * 2;
      poly(ctx, [[rx - 8, cy + 10], [rx + 10, cy - 6], [rx + 8, cy - 20 + w], [rx + 18, cy - 12], [rx + 24, cy - 30 - w], [rx + 26, cy - 4], [rx + 12, cy + 14]], '#ff8a3c', '#c4501e');
      poly(ctx, [[rx + 4, cy + 6], [rx + 14, cy - 6], [rx + 20, cy - 14], [rx + 20, cy + 2]], '#ffe066');
    } else if (kind === 'ca') {
      poly(ctx, [[rx - 6, cy + 6], [rx + 22, cy - 12], [rx + 16, cy + 8], [rx + 24, cy + 24]], U().shade(body, -0.1), dark);
    } else if (kind === 'la') {
      ell(ctx, rx + 12, cy - 4, 15, 6.5, '#5cc24a', '#2e7d32', -0.6);
    } else if (kind === 'bong') {
      ell(ctx, rx + 6, cy + 2, 12, 11, U().shade(body, 0.2), dark);
    } else if (kind === 'sao') {
      const p = 0.3 + Math.sin(t * 4) * 0.15;
      ell(ctx, rx + 8, cy + 6, 16, 16, `rgba(255,240,120,${p})`);
      ell(ctx, rx + 8, cy + 6, 9, 9, '#fff27a', '#c9a227');
    } else if (kind === 'dai') {
      ctx.strokeStyle = dark;
      ctx.beginPath(); ctx.moveTo(rx - 4, cy + 12); ctx.quadraticCurveTo(rx + 24, cy + 16, rx + 26, cy - 14); ctx.stroke();
    }
  }

  function monster(ctx, sp, cx, by, size, faceRight, t) {
    const L = sp.look || {};
    const k = (size / 100) * (L.scale || 1);
    const body = L.body || '#999999';
    const dark = U().shade(body, -0.45);
    const belly = L.belly || U().shade(body, 0.5);
    const dims = { tron: [32, 28], cao: [27, 34], dep: [38, 23] }[L.shape || 'tron'];
    const rx = dims[0], ry = dims[1];
    const cy = -ry - 6;
    const top = cy - ry;

    ctx.save();
    ctx.translate(cx, by);
    ctx.scale(k, k);
    ell(ctx, 0, -2, rx + 6, 6, 'rgba(0,0,0,0.22)');
    if (faceRight) ctx.scale(-1, 1);
    ctx.translate(0, Math.sin(t * 3) * 1.6);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;

    if (L.wings === 'doi') {
      const wc = U().shade(body, -0.2);
      poly(ctx, [[-rx + 8, cy - 6], [-rx - 28, cy - 30], [-rx - 20, cy - 8], [-rx - 32, cy + 4], [-rx + 4, cy + 10]], wc, dark);
      poly(ctx, [[rx - 8, cy - 6], [rx + 28, cy - 30], [rx + 20, cy - 8], [rx + 32, cy + 4], [rx - 4, cy + 10]], wc, dark);
    } else if (L.wings === 'canh') {
      ctx.lineWidth = 2;
      ell(ctx, 6, top + 4, 16, 9, 'rgba(225,242,255,0.75)', '#8fb3cc', -0.6);
      ell(ctx, 18, top + 10, 14, 8, 'rgba(225,242,255,0.75)', '#8fb3cc', 0.3);
      ctx.lineWidth = 3;
    }
    drawTail(ctx, L.tail, rx, cy, body, dark, t);
    ell(ctx, -rx * 0.45, -5, 9, 6, dark);
    ell(ctx, rx * 0.4, -5, 9, 6, dark);
    drawEars(ctx, L.ears, top, rx, body, dark, belly);
    ctx.lineWidth = 3;
    ell(ctx, 0, cy, rx, ry, body, dark);
    ell(ctx, -rx * 0.15, cy + ry * 0.3, rx * 0.55, ry * 0.52, belly);
    drawCrest(ctx, L.crest, top, rx, ry, L.cap);

    const es = L.bigEyes ? 1.35 : 1;
    const ex = -rx * 0.42, ey = cy - ry * 0.22;
    eye(ctx, ex - 7 * es, ey, es, L.eye);
    eye(ctx, ex + 9 * es, ey, es, L.eye);
    ell(ctx, ex - 13, ey + 10, 4, 2.5, 'rgba(255,120,140,0.45)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ex + 1, ey + 9, 4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  G.art = { TS, ell, poly, tile, building, person, sign, ball, monster };
})();
