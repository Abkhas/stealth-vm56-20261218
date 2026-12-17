// Header, right rail and footer: the sheet grammar. Title and
// objective pills, WARY meter, clock/par; NEXT MOVE numbered
// priced cards, MARKET WATCH roster, TRICKS; near-miss strip,
// controls line, dark counts footer.
function fmtClock(s) {
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}
function drawChrome(ctx, state) {
  const L = state.level;
  ctx.fillStyle = '#fdf6e3'; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#1d3557'; ctx.fillRect(0, 0, 1024, 64);
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd60a';
  ctx.font = 'bold 27px sans-serif';
  ctx.fillText('THE MARIGOLD NOON', 16, 32);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText(`LEVEL ${L.number}/384 · ${L.market.toUpperCase()} · ${L.sun.name.toUpperCase()}`, 16, 54);
  pill(ctx, 392, 14, 150, '1 · LIFT BROOCH', state.lifted);
  pill(ctx, 552, 14, 150, '2 · OUT UNSEEN', state.escaped);
  // WARY meter with decay note.
  ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`WARY ${Math.round(state.wary)}%`, 716, 26);
  ctx.fillStyle = '#3a4a6b'; rr(ctx, 716, 32, 150, 14, 7); ctx.fill();
  ctx.fillStyle = state.wary >= 70 ? '#e63946' : '#f4a261';
  if (state.wary > 0) { rr(ctx, 716, 32, 150 * state.wary / 100, 14, 7); ctx.fill(); }
  ctx.fillStyle = '#cdeffb'; ctx.font = '11px sans-serif';
  ctx.fillText('shade cools −9.7%/s', 716, 60);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 17px sans-serif'; ctx.textAlign = 'right';
  ctx.fillText(`${fmtClock(state.t)} / par ${fmtClock(L.par)}`, 1008, 34);
  ctx.font = '11px sans-serif'; ctx.fillStyle = '#cdeffb';
  ctx.fillText('sun forecast →', 1008, 54);
  ctx.textAlign = 'left';
  drawRail(ctx, state);
  // Headline decision over the scene top-left.
  ctx.fillStyle = 'rgba(253,246,227,.94)';
  rr(ctx, 24, 78, 430, 52, 10); ctx.fill();
  ctx.strokeStyle = '#1d3557'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#1d3557'; ctx.font = 'bold 21px sans-serif';
  ctx.fillText('Shade hides you. The sun is moving it.', 38, 102);
  ctx.font = 'bold 13px sans-serif'; ctx.fillStyle = '#b3001b';
  ctx.fillText(`Slip in 2.6s or lose the $${L.value.toLocaleString('en-US')} brooch`, 38, 122);
  // Near-miss strip.
  ctx.fillStyle = state.nearMiss ? '#7a1020' : '#274156';
  rr(ctx, 12, 532, 1000, 40, 10); ctx.fill();
  ctx.fillStyle = '#ffd60a'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText(state.nearMiss
    ? 'NEAR MISS · wary 76% → 18% in 6.0s hiding in indigo shade · Rosa remembers, hunts the wrong aisle'
    : `NEAR MISS RULE · peak 70–99% and wary cools 76% → 18% in 6.0s in shade · ${state.message}`,
    28, 558);
  ctx.fillStyle = '#1d3557'; ctx.font = 'bold 13px sans-serif';
  ctx.fillText('WASD/arrows move · Shift dash (loud) · Space WAIT toll −$44 · E lift · Q/click coin ×3 · F parasol ×2 · R retry · N next',
    16, 594);
  // Dark counts footer.
  ctx.fillStyle = '#141a33'; ctx.fillRect(0, 602, 1024, 38);
  ctx.fillStyle = '#ffd60a'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('48 MARKETS × 8 SUNS = 384 LEVELS · 20 KINDS OF COVER · 1,152 MEDALS · BOT 384/384 UNSEEN',
    512, 627);
  ctx.textAlign = 'left';
}
function pill(ctx, x, y, w, text, done) {
  ctx.fillStyle = done ? '#1d7a4f' : '#2a4a7f';
  rr(ctx, x, y, w, 36, 18); ctx.fill();
  ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(text, x + w / 2, y + 23); ctx.textAlign = 'left';
}
function drawRail(ctx, state) {
  const x = 728, w = 284;
  ctx.fillStyle = '#fffaf0'; rr(ctx, x, 72, w, 452, 12); ctx.fill();
  ctx.strokeStyle = '#1d3557'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#1d3557'; ctx.font = 'bold 17px sans-serif';
  ctx.fillText('NEXT MOVE · forecast', x + 14, 98);
  moveCards(state.level).forEach((m, i) => {
    const y = 108 + i * 64;
    ctx.fillStyle = i === 0 ? '#e6f4ea' : i === 1 ? '#fdf0d5' : '#fde8e8';
    rr(ctx, x + 10, y, w - 20, 56, 10); ctx.fill();
    ctx.strokeStyle = '#1d3557'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#b3001b'; ctx.beginPath(); ctx.arc(x + 30, y + 28, 14, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(m.n), x + 30, y + 34); ctx.textAlign = 'left';
    ctx.fillStyle = '#1d3557'; ctx.font = 'bold 16px sans-serif';
    ctx.fillText(`${m.verb} · seen ${m.seen}`, x + 52, y + 24);
    ctx.font = '12px sans-serif'; ctx.fillStyle = '#3a4a6b';
    ctx.fillText(m.detail, x + 52, y + 41);
    ctx.font = 'bold 12px sans-serif'; ctx.fillStyle = '#b3001b';
    ctx.fillText(m.price, x + 52, y + 54 - 2);
  });
  ctx.fillStyle = '#1d3557'; ctx.font = 'bold 16px sans-serif';
  ctx.fillText('MARKET WATCH', x + 14, 322);
  state.wardens.forEach((wd, i) => {
    const y = 332 + i * 38;
    ctx.fillStyle = WARDEN_STYLE[i].scarf;
    ctx.beginPath(); ctx.arc(x + 24, y + 10, 9, 0, 7); ctx.fill();
    ctx.strokeStyle = '#1a1a2e'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#1d3557'; ctx.font = 'bold 14px sans-serif';
    ctx.fillText(wd.kind.name, x + 42, y + 8);
    ctx.font = '11.5px sans-serif'; ctx.fillStyle = '#3a4a6b';
    ctx.fillText(`${wd.kind.dress} · ${wd.kind.tell} · ${wd.state}`, x + 42, y + 24);
    ctx.fillStyle = '#b3001b'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(`${wd.kind.wary}%`, x + w - 14, y + 14); ctx.textAlign = 'left';
  });
  ctx.fillStyle = '#1d3557'; ctx.font = 'bold 15px sans-serif';
  ctx.fillText(`TRICKS · coin ×${state.coins} · parasol ×${state.parasols}`, x + 14, 496);
  ctx.font = '12px sans-serif'; ctx.fillStyle = '#3a4a6b';
  ctx.fillText('coin clatters a warden round · petals mask steps', x + 14, 514);
}
