// Tall wardens with peaked caps, scarves, outlines and state
// chips; a ginger cat with stripes, ringed tail and a gold
// near-miss ring. Speech stays small; chips carry the state.
const WARDEN_STYLE = [
  { coat: '#27356e', scarf: '#e63946', skin: '#f2c49b' },
  { coat: '#14555a', scarf: '#2ec4b6', skin: '#c98d64' },
  { coat: '#5a3a14', scarf: '#f7b500', skin: '#8a5a3b' },
  { coat: '#3d2a63', scarf: '#9b5de5', skin: '#f7d7b5' },
];
function drawWarden(ctx, w, i) {
  const s = WARDEN_STYLE[i % 4];
  ctx.save(); ctx.translate(w.x, w.y);
  ctx.strokeStyle = '#1a1a2e'; ctx.lineWidth = 2.5;
  // Legs and boots.
  ctx.fillStyle = '#22223a';
  ctx.fillRect(-11, 18, 9, 26); ctx.fillRect(3, 18, 9, 26);
  ctx.fillRect(-13, 42, 13, 6); ctx.fillRect(2, 42, 13, 6);
  // Long coat.
  ctx.fillStyle = s.coat;
  ctx.beginPath();
  ctx.moveTo(-16, 24); ctx.lineTo(-13, -22); ctx.lineTo(13, -22); ctx.lineTo(16, 24);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd60a';
  for (let b = 0; b < 3; b++) { ctx.beginPath(); ctx.arc(0, -12 + b * 12, 2.6, 0, 7); ctx.fill(); }
  // Arms, one holding keys (Rosa) or a ledger.
  ctx.strokeStyle = s.coat; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-13, -16); ctx.lineTo(-22, 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(13, -16); ctx.lineTo(23, 4); ctx.stroke();
  ctx.fillStyle = '#f7b500'; ctx.beginPath(); ctx.arc(24, 8, 4, 0, 7); ctx.fill();
  // Scarf, head, peaked cap with badge.
  ctx.fillStyle = s.scarf; rr(ctx, -11, -30, 22, 10, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = s.skin; ctx.beginPath(); ctx.arc(0, -40, 12, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1d3557';
  ctx.beginPath(); ctx.arc(0, -46, 13, Math.PI, 0); ctx.fill(); ctx.stroke();
  ctx.fillRect(-16, -48, 32, 5);
  ctx.fillStyle = '#ffd60a'; ctx.beginPath(); ctx.arc(0, -52, 3.4, 0, 7); ctx.fill();
  ctx.restore();
  // Name + state/timer chip above the cap.
  const label = `${w.kind.name.split(' ')[0]} · ${w.state}`;
  ctx.font = 'bold 11px sans-serif';
  const tw = ctx.measureText(label).width + 14;
  ctx.fillStyle = 'rgba(20,24,60,.92)';
  rr(ctx, w.x - tw / 2, w.y - 82, tw, 18, 9); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
  ctx.fillText(label, w.x, w.y - 69);
}
function drawCat(ctx, state) {
  const { x, y } = state.cat;
  ctx.save(); ctx.translate(x, y);
  if (state.nearMiss) {
    ctx.strokeStyle = '#f7b500'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.ellipse(0, 4, 30, 22, 0, 0, 7); ctx.stroke();
  }
  // Ringed tail.
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = i % 2 ? '#8a4a12' : '#e8833a'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(-20, -2, 14, Math.PI * (0.5 + i * 0.22), Math.PI * (0.72 + i * 0.22));
    ctx.stroke();
  }
  // Body with stripes, head, ears, mask of darker fur.
  ctx.fillStyle = '#f09543'; ctx.strokeStyle = '#5d3208'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, 6, 22, 14, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#b35f16'; ctx.lineWidth = 3;
  for (const sx of [-10, -2, 6]) {
    ctx.beginPath(); ctx.moveTo(sx, -6); ctx.lineTo(sx + 3, 8); ctx.stroke();
  }
  ctx.fillStyle = '#f09543'; ctx.strokeStyle = '#5d3208'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(20, -6, 12, 0, 7); ctx.fill(); ctx.stroke();
  for (const ex of [12, 27]) {
    ctx.beginPath(); ctx.moveTo(ex, -15); ctx.lineTo(ex + 3, -26); ctx.lineTo(ex + 8, -14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#1a1a2e';
  ctx.beginPath(); ctx.arc(24, -8, 2, 0, 7); ctx.fill();
  ctx.fillStyle = '#e63946'; ctx.fillRect(10, 2, 18, 5);
  ctx.restore();
  ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(20,24,60,.92)';
  rr(ctx, x - 34, y - 46, 68, 17, 8); ctx.fill();
  ctx.fillStyle = '#ffd60a';
  ctx.fillText(state.inShade ? 'YOU · HIDDEN' : 'YOU', x, y - 34);
}
