// The painted scene: one dusk platform, one lost-and-found kiosk, one warm
// lamp as the focal point. Everything is drawn with canvas gradients and
// shapes — no image files.
export function drawBackground(ctx, state) {
  drawSky(ctx, state);
  drawDistantStation(ctx);
  drawPlatform(ctx);
  drawLockers(ctx, state);
  drawKiosk(ctx, state);
  drawLampGlow(ctx, state);
  drawFireflies(ctx, state);
}

function drawSky(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#171c38');
  sky.addColorStop(0.45, '#3a2f5e');
  sky.addColorStop(0.8, '#8a4a52');
  sky.addColorStop(1, '#e8a34c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 470);

  // Stars, fixed positions so the sky never twinkles differently per frame.
  ctx.fillStyle = 'rgba(255,255,240,0.85)';
  const stars = [
    [60, 60], [140, 30], [230, 90], [330, 40], [420, 110], [520, 55], [610, 95],
    [700, 35], [790, 80], [900, 45], [1010, 95], [1120, 40], [1210, 90], [180, 150],
    [470, 160], [860, 140], [1180, 160], [40, 200], [980, 190], [350, 190],
  ];
  for (const [x, y] of stars) {
    const tw = 0.5 + 0.4 * Math.sin(state.time * 1.3 + x);
    ctx.globalAlpha = tw;
    ctx.fillRect(x, y, 2.5, 2.5);
  }
  ctx.globalAlpha = 1;

  // Low moon, top left.
  const moon = ctx.createRadialGradient(150, 105, 8, 150, 105, 60);
  moon.addColorStop(0, 'rgba(255,246,214,0.95)');
  moon.addColorStop(0.35, 'rgba(255,240,200,0.55)');
  moon.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = moon;
  ctx.fillRect(80, 35, 140, 140);
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath();
  ctx.arc(150, 105, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9a8';
  ctx.beginPath();
  ctx.arc(142, 98, 6, 0, Math.PI * 2);
  ctx.arc(160, 114, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawDistantStation(ctx) {
  // Far roofline and clock tower, dark against the sunset.
  ctx.fillStyle = '#241d3d';
  ctx.fillRect(0, 330, 1280, 140);
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.lineTo(180, 300);
  ctx.lineTo(420, 300);
  ctx.lineTo(520, 330);
  ctx.lineTo(760, 330);
  ctx.lineTo(900, 296);
  ctx.lineTo(1100, 296);
  ctx.lineTo(1180, 330);
  ctx.lineTo(1280, 330);
  ctx.closePath();
  ctx.fill();
  // Clock tower.
  ctx.fillRect(1080, 210, 54, 120);
  ctx.beginPath();
  ctx.moveTo(1072, 210);
  ctx.lineTo(1107, 176);
  ctx.lineTo(1142, 210);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(1107, 246, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1107, 246);
  ctx.lineTo(1107, 236);
  ctx.moveTo(1107, 246);
  ctx.lineTo(1115, 250);
  ctx.stroke();
  // Lit windows along the far roof.
  ctx.fillStyle = 'rgba(255,214,140,0.75)';
  for (let x = 40; x < 1280; x += 90) {
    ctx.fillRect(x, 360, 26, 34);
  }
}

function drawPlatform(ctx) {
  const ground = ctx.createLinearGradient(0, 430, 0, 720);
  ground.addColorStop(0, '#6b5a52');
  ground.addColorStop(0.25, '#574a44');
  ground.addColorStop(1, '#33291f');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 430, 1280, 290);
  // Stone seams.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 470; y < 720; y += 62) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // Yellow safety line where Nadia walks.
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, 596, 1280, 10);
  ctx.fillStyle = 'rgba(217,164,65,0.35)';
  ctx.fillRect(0, 606, 1280, 4);
  // Scattered leaves.
  ctx.fillStyle = '#8a6a3f';
  const leaves = [[120, 640], [420, 668], [700, 640], [980, 690], [240, 700], [1140, 650]];
  for (const [x, y] of leaves) {
    ctx.beginPath();
    ctx.ellipse(x, y, 7, 3.5, 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLockers(ctx, state) {
  // Three blue lockers on the left; number 7 is the one that matters.
  const open = state.flags.lockerOpen;
  ctx.fillStyle = '#1d3a5f';
  ctx.fillRect(52, 352, 208, 212);
  const rows = [
    { y: 360, n: '5', open: false },
    { y: 432, n: '6', open: false },
    { y: 504, n: '7', open },
  ];
  for (const row of rows) {
    const grad = ctx.createLinearGradient(60, row.y, 60, row.y + 64);
    grad.addColorStop(0, row.n === '7' ? '#3d7fc4' : '#2f6fb2');
    grad.addColorStop(1, row.n === '7' ? '#2a5d94' : '#21497a');
    ctx.fillStyle = grad;
    ctx.fillRect(60, row.y, 192, 64);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, row.y, 192, 64);
    // Number plate.
    ctx.fillStyle = '#e8d9a8';
    ctx.beginPath();
    ctx.arc(84, row.y + 32, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d3a5f';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.n, 84, row.y + 33);
    // Handle.
    ctx.fillStyle = '#d9c27a';
    ctx.fillRect(228, row.y + 26, 12, 12);
    // Vent slits.
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    for (let i = 0; i < 3; i++) ctx.fillRect(120 + i * 14, row.y + 12, 8, 3);
  }
  if (open) {
    // Locker 7 stands open, golden light spilling out.
    ctx.fillStyle = '#2a1608';
    ctx.fillRect(60, 504, 192, 64);
    const glow = ctx.createRadialGradient(156, 536, 4, 156, 536, 90);
    glow.addColorStop(0, 'rgba(255,214,140,0.95)');
    glow.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(60, 504, 192, 64);
    drawMusicBox(ctx, 156, 540, state.time);
  }
  // Small "LOCKERS" sign above.
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(70, 316, 172, 26);
  ctx.fillStyle = '#e8d9a8';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('L O C K E R S', 156, 334);
}

export function drawMusicBox(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(-22, -8, 44, 22);
  ctx.fillStyle = '#c9a35a';
  ctx.fillRect(-22, -8, 44, 5);
  ctx.strokeStyle = '#5a3418';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-22, -8, 44, 22);
  // Open lid.
  ctx.fillStyle = '#8a5a35';
  ctx.save();
  ctx.translate(-22, -8);
  ctx.rotate(-0.5 - 0.06 * Math.sin(t * 2));
  ctx.fillRect(0, -26, 44, 26);
  ctx.restore();
  // Brass cylinder.
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath();
  ctx.arc(0, 2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawKiosk(ctx, state) {
  // The kiosk: wooden booth, striped awning, glowing sign — the heart of the scene.
  const x0 = 620, x1 = 1110;
  // Awning.
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#b23a2e' : '#f2e3c6';
    const ax = x0 - 10 + i * 64;
    ctx.beginPath();
    ctx.moveTo(ax, 208);
    ctx.lineTo(ax + 64, 208);
    ctx.lineTo(ax + 56, 248);
    ctx.lineTo(ax + 8, 248);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#7a2a20';
  ctx.fillRect(x0 - 10, 246, 510, 8);
  // Walls.
  const wood = ctx.createLinearGradient(x0, 0, x1, 0);
  wood.addColorStop(0, '#8a5a35');
  wood.addColorStop(0.5, '#9c6b3f');
  wood.addColorStop(1, '#7a4a2b');
  ctx.fillStyle = wood;
  ctx.fillRect(x0, 254, x1 - x0, 220);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = x0 + 40; x < x1; x += 55) {
    ctx.beginPath();
    ctx.moveTo(x, 254);
    ctx.lineTo(x, 474);
    ctx.stroke();
  }
  // Window opening where the keeper stands.
  ctx.fillStyle = '#2a1a12';
  ctx.fillRect(760, 268, 300, 150);
  ctx.fillStyle = '#ffd98a';
  ctx.globalAlpha = 0.16;
  ctx.fillRect(760, 268, 300, 150);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#5a3418';
  ctx.lineWidth = 6;
  ctx.strokeRect(760, 268, 300, 150);
  // Shelf on the left wall — the spectacles live here.
  ctx.fillStyle = '#5a3418';
  ctx.fillRect(636, 330, 104, 10);
  ctx.fillStyle = '#3d2412';
  ctx.fillRect(636, 340, 8, 26);
  ctx.fillRect(732, 340, 8, 26);
  if (!state.flags.tookSpectacles) drawSpectacles(ctx, 688, 318);
  // Small jars and a ticket roll on the shelf.
  ctx.fillStyle = '#7fb069';
  ctx.beginPath();
  ctx.arc(656, 316, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e07a5f';
  ctx.beginPath();
  ctx.arc(724, 318, 7, 0, Math.PI * 2);
  ctx.fill();
  // Key hook by the lamp, right of the window.
  ctx.strokeStyle = '#d9c27a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(1012, 306, 7, Math.PI, 0);
  ctx.stroke();
  if (!state.flags.tookKey) drawBrassKey(ctx, 1012, 330, 0.12);
  // Sign: LOST & FOUND, glowing.
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath();
  ctx.roundRect(700, 150, 340, 52, 8);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LOST & FOUND', 870, 177);
  // Counter.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x0 - 16, 418, 522, 26);
  ctx.fillStyle = '#8a5a35';
  ctx.fillRect(x0 - 16, 418, 522, 8);
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(x0 - 16, 444, 522, 130);
  // Counter clutter: bell, ledger, cup.
  drawBell(ctx, 700, 412);
  ctx.fillStyle = '#f2e3c6';
  ctx.fillRect(960, 402, 54, 16);
  ctx.strokeStyle = '#8a6a3f';
  ctx.lineWidth = 1;
  ctx.strokeRect(960, 402, 54, 16);
  ctx.fillStyle = '#3d7fc4';
  ctx.fillRect(1060, 396, 18, 22);
  // String lights under the awning.
  ctx.strokeStyle = 'rgba(40,26,16,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0 - 6, 252);
  ctx.quadraticCurveTo(865, 292, x1 + 6, 252);
  ctx.stroke();
  const bulbs = [[680, 268], [760, 282], [840, 288], [920, 286], [1000, 276], [1075, 262]];
  for (const [bx, by] of bulbs) {
    const glow = 0.7 + 0.3 * Math.sin(state.time * 2 + bx);
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(bx, by + 6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawSpectacles(ctx, x, y) {
  ctx.strokeStyle = '#d9b45a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x - 13, y, 11, 0, Math.PI * 2);
  ctx.arc(x + 13, y, 11, 0, Math.PI * 2);
  ctx.moveTo(x - 2, y);
  ctx.quadraticCurveTo(x, y - 6, x + 2, y);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(217,180,90,0.5)';
  ctx.beginPath();
  ctx.moveTo(x - 24, y);
  ctx.lineTo(x - 32, y - 6);
  ctx.moveTo(x + 24, y);
  ctx.lineTo(x + 32, y - 6);
  ctx.stroke();
}

export function drawBrassKey(ctx, x, y, sway) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -12, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(0, 22);
  ctx.moveTo(0, 14);
  ctx.lineTo(9, 14);
  ctx.moveTo(0, 21);
  ctx.lineTo(7, 21);
  ctx.stroke();
  ctx.restore();
}

function drawBell(ctx, x, y) {
  ctx.fillStyle = '#d9b45a';
  ctx.beginPath();
  ctx.arc(x, y, 12, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 13, y - 1, 26, 4);
  ctx.beginPath();
  ctx.arc(x, y + 5, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawLampGlow(ctx, state) {
  // The hanging lamp over the counter — the scene's focal point.
  const lx = 870, ly = 258;
  const flicker = 0.85 + 0.1 * Math.sin(state.time * 3.1) + 0.05 * Math.sin(state.time * 7.7);
  const glow = ctx.createRadialGradient(lx, ly, 6, lx, ly, 240);
  glow.addColorStop(0, `rgba(255,217,138,${0.5 * flicker})`);
  glow.addColorStop(0.4, `rgba(255,190,100,${0.18 * flicker})`);
  glow.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(lx - 240, ly - 240, 480, 480);
  // Cord and shade.
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, 208);
  ctx.lineTo(lx, 246);
  ctx.stroke();
  ctx.fillStyle = '#3d5a3a';
  ctx.beginPath();
  ctx.moveTo(lx - 26, 246);
  ctx.lineTo(lx + 26, 246);
  ctx.lineTo(lx + 14, 224);
  ctx.lineTo(lx - 14, 224);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(lx, 252, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawFireflies(ctx, state) {
  // Dust motes drifting in the lamplight.
  ctx.fillStyle = 'rgba(255,230,170,0.8)';
  const motes = [[820, 300], [900, 340], [850, 380], [790, 420], [930, 300], [870, 440]];
  for (let i = 0; i < motes.length; i++) {
    const [mx, my] = motes[i];
    const dx = Math.sin(state.time * 0.5 + i * 2.1) * 10;
    const dy = Math.cos(state.time * 0.4 + i * 1.7) * 7;
    ctx.globalAlpha = 0.35 + 0.3 * Math.sin(state.time * 1.5 + i);
    ctx.beginPath();
    ctx.arc(mx + dx, my + dy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
