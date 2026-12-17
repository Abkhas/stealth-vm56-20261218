// Browser drawing of the sunlit market: cream cobbles, striped
// stalls, flower buckets, fountain, indigo shade with a dashed
// white boundary, crimson cones clipped by the stalls.
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
}
function drawScene(ctx, state, ox, oy) {
  ctx.save(); ctx.translate(ox, oy);
  const sky = ctx.createLinearGradient(0, 0, 0, 460);
  sky.addColorStop(0, '#8fd4f2'); sky.addColorStop(0.34, '#cdeffb');
  sky.addColorStop(0.36, '#f7e3b0'); sky.addColorStop(1, '#f2d492');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 704, 460);
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath(); ctx.arc(648, 44, 26, 0, 7); ctx.fill();
  // Rooftops and bunting.
  ctx.fillStyle = '#e8875a';
  for (let i = 0; i < 7; i++) ctx.fillRect(i * 104 - 8, 74 - (i % 3) * 12, 96, 44);
  ctx.strokeStyle = '#7a4a2b'; ctx.lineWidth = 2;
  for (let s = 0; s < 3; s++) {
    ctx.beginPath(); ctx.moveTo(0, 52 + s * 16);
    ctx.quadraticCurveTo(352, 92 + s * 16, 704, 52 + s * 16); ctx.stroke();
    for (let i = 0; i < 18; i++) {
      const x = 20 + i * 38, y = 60 + s * 16 + Math.sin(i / 17 * Math.PI) * 18;
      ctx.fillStyle = ['#e63946', '#f4a261', '#2a9d8f', '#e9c46a'][i % 4];
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14, y); ctx.lineTo(x + 7, y + 15); ctx.fill();
    }
  }
  // Cobbles.
  ctx.strokeStyle = 'rgba(160,110,60,.35)'; ctx.lineWidth = 1;
  for (let y = 170; y < 460; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(704, y); ctx.stroke(); }
  for (let x = 0; x < 704; x += 42) { ctx.beginPath(); ctx.moveTo(x, 160); ctx.lineTo(x - 30, 460); ctx.stroke(); }
  // Indigo shade, dashed white boundary, labelled.
  const sh = state.shade || shadeAt(state.level, state.t);
  ctx.fillStyle = 'rgba(38,44,140,.88)';
  ctx.beginPath(); ctx.ellipse(sh.x, sh.y, sh.rx, sh.ry, -0.12, 0, 7); ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.setLineDash([9, 7]);
  ctx.beginPath(); ctx.ellipse(sh.x, sh.y, sh.rx, sh.ry, -0.12, 0, 7); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('INDIGO SHADE — HIDDEN HERE', sh.x, sh.y + sh.ry - 10);
  // Crimson cones, dark outline, raycast-clipped.
  for (const w of state.wardens) {
    const pts = conePolygon(w, OCCLUDERS);
    ctx.fillStyle = 'rgba(220,20,45,.82)';
    ctx.strokeStyle = '#5d0a16'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
    for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // Stalls, cart, crates, fountain.
  drawStall(ctx, 28, 118, 150, 86, '#e63946');
  drawStall(ctx, 512, 104, 164, 92, '#2a9d8f');
  drawCrates(ctx, 452, 286); drawCart(ctx, 66, 318);
  drawFountain(ctx, 352, 227);
  if (!state.lifted) drawBrooch(ctx, BROOCH.x, BROOCH.y);
  // Exit arch.
  ctx.fillStyle = '#1d7a4f'; rr(ctx, EXIT.x, EXIT.y, EXIT.w, EXIT.h, 8); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText('EXIT', EXIT.x + 20, EXIT.y + 24);
  ctx.restore();
}
function drawStall(ctx, x, y, w, h, colour) {
  ctx.fillStyle = '#8a5a33'; ctx.fillRect(x + 8, y + 30, w - 16, h - 30);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#fff6e5' : colour;
    ctx.beginPath();
    ctx.moveTo(x + i * w / 6, y + 26); ctx.lineTo(x + (i + 1) * w / 6, y + 26);
    ctx.lineTo(x + (i + 1) * w / 6 - 6, y); ctx.lineTo(x + i * w / 6 + 6, y);
    ctx.fill();
  }
  const cols = ['#e63946', '#f4a261', '#e9c46a', '#ef476f', '#9b5de5'];
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = cols[i % 5];
    ctx.beginPath();
    ctx.arc(x + 18 + (i % 7) * (w - 36) / 6, y + 48 + Math.floor(i / 7) * 22, 8, 0, 7);
    ctx.fill();
  }
}
function drawCrates(ctx, x, y) {
  ctx.fillStyle = '#b07a45'; ctx.strokeStyle = '#6e4520'; ctx.lineWidth = 2;
  for (const [cx, cy, s] of [[0, 22, 52], [54, 22, 52], [27, -18, 52]]) {
    ctx.fillRect(x + cx, y + cy, s, s); ctx.strokeRect(x + cx, y + cy, s, s);
    ctx.beginPath(); ctx.moveTo(x + cx, y + cy); ctx.lineTo(x + cx + s, y + cy + s);
    ctx.moveTo(x + cx + s, y + cy); ctx.lineTo(x + cx, y + cy + s); ctx.stroke();
  }
}
function drawCart(ctx, x, y) {
  ctx.fillStyle = '#7a4a2b'; ctx.fillRect(x, y + 18, 128, 34);
  ctx.fillStyle = '#3a2a1a';
  for (const wx of [x + 22, x + 104]) { ctx.beginPath(); ctx.arc(wx, y + 58, 13, 0, 7); ctx.fill(); }
  const cols = ['#ef476f', '#e9c46a', '#f4a261', '#e63946'];
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = cols[i % 4];
    ctx.beginPath(); ctx.arc(x + 14 + i * 12, y + 12, 9, 0, 7); ctx.fill();
  }
}
function drawFountain(ctx, cx, cy) {
  ctx.fillStyle = '#7fd1e8'; ctx.strokeStyle = '#3d7a96'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(cx, cy, 58, 26, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#c9b8a3'; ctx.fillRect(cx - 7, cy - 44, 14, 40);
  ctx.strokeStyle = '#bfeaf7'; ctx.lineWidth = 3;
  for (const dx of [-30, -14, 14, 30]) {
    ctx.beginPath(); ctx.moveTo(cx, cy - 46);
    ctx.quadraticCurveTo(cx + dx, cy - 34, cx + dx * 1.5, cy - 4); ctx.stroke();
  }
}
function drawBrooch(ctx, x, y) {
  ctx.fillStyle = '#f7b500'; ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 15, y + Math.sin(a) * 15, 8, 4, a, 0, 7);
    ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#8a5a00'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
  ctx.fillStyle = '#1d3557'; rr(ctx, x - 52, y + 24, 104, 20, 10); ctx.fill();
  ctx.fillStyle = '#ffd60a'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('STEAL $1,080 BROOCH', x, y + 38);
}
