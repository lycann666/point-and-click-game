// Nadia (the player) and Pak Darma (the keeper). Both read by silhouette:
// Nadia in a teal coat and coral scarf, Darma in a mustard apron and flat cap.
const WALK_SPEED = 260; // px per second

export function updateNadia(state, dt) {
  const n = state.nadia;
  if (n.targetX === null) {
    n.walking = false;
    return;
  }
  const dx = n.targetX - n.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    n.x = n.targetX;
    n.targetX = null;
    n.walking = false;
    const pending = state.pendingAction;
    state.pendingAction = null;
    if (pending) pending.run();
  } else {
    n.x += Math.sign(dx) * step;
    n.facing = Math.sign(dx);
    n.walking = true;
    n.bobPhase += dt * 11;
  }
}

export function drawNadia(ctx, state) {
  const n = state.nadia;
  const bob = n.walking ? Math.abs(Math.sin(n.bobPhase)) * 4 : Math.sin(state.time * 1.4) * 1.2;
  const x = n.x;
  const feetY = n.y;
  const hipY = feetY - 34 - bob * 0.4;
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(n.facing, 1);
  // Legs.
  const legSwing = n.walking ? Math.sin(n.bobPhase) * 9 : 0;
  ctx.strokeStyle = '#2b2b3a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, hipY);
  ctx.lineTo(-6 + legSwing, feetY);
  ctx.moveTo(0, hipY);
  ctx.lineTo(6 - legSwing, feetY);
  ctx.stroke();
  // Shoes.
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath();
  ctx.ellipse(-6 + legSwing, feetY - 2, 8, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(6 - legSwing, feetY - 2, 8, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Teal coat.
  ctx.fillStyle = '#2a9d8f';
  ctx.beginPath();
  ctx.moveTo(-13, hipY + 2);
  ctx.lineTo(13, hipY + 2);
  ctx.lineTo(10, hipY - 52);
  ctx.lineTo(-10, hipY - 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#238b7e';
  ctx.fillRect(-13, hipY + 2, 26, 5);
  // Arm, swinging while walking.
  const armSwing = n.walking ? Math.sin(n.bobPhase) * 7 : Math.sin(state.time * 1.4) * 1.5;
  ctx.strokeStyle = '#238b7e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(8, hipY - 46);
  ctx.lineTo(15 + armSwing * 0.4, hipY - 22);
  ctx.stroke();
  // Coral scarf, fluttering.
  ctx.fillStyle = '#e4572e';
  ctx.beginPath();
  ctx.moveTo(-10, hipY - 52);
  ctx.lineTo(10, hipY - 52);
  ctx.lineTo(8, hipY - 42);
  ctx.lineTo(-8, hipY - 42);
  ctx.closePath();
  ctx.fill();
  const flutter = Math.sin(state.time * 3 + 1) * 4;
  ctx.beginPath();
  ctx.moveTo(-6, hipY - 44);
  ctx.quadraticCurveTo(-22, hipY - 38 + flutter, -30, hipY - 30 + flutter);
  ctx.lineTo(-26, hipY - 26 + flutter);
  ctx.quadraticCurveTo(-16, hipY - 34, -4, hipY - 38);
  ctx.closePath();
  ctx.fill();
  // Head + hair bun.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, hipY - 64, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(0, hipY - 67, 13.5, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, hipY - 79, 6, 0, Math.PI * 2);
  ctx.fill();
  // Eye.
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(6, hipY - 64, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawKeeper(ctx, state) {
  // Pak Darma stands behind the counter; only head, shoulders and arms show.
  const x = 870;
  const counterY = 418;
  const bob = Math.sin(state.time * 1.1) * 1.5;
  ctx.save();
  ctx.translate(x, counterY + bob);
  // Mustard apron over a cream shirt.
  ctx.fillStyle = '#f2e3c6';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(26, -58);
  ctx.lineTo(-26, -58);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(-24, -6);
  ctx.lineTo(24, -6);
  ctx.lineTo(20, -56);
  ctx.lineTo(-20, -56);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b9822e';
  ctx.fillRect(-24, -6, 48, 4);
  // Arms resting on the counter.
  ctx.strokeStyle = '#f2e3c6';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, -44);
  ctx.lineTo(-38, -8);
  ctx.moveTo(26, -44);
  ctx.lineTo(38, -8);
  ctx.stroke();
  // Head.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -76, 16, 0, Math.PI * 2);
  ctx.fill();
  // Flat cap.
  ctx.fillStyle = '#3d5a3a';
  ctx.beginPath();
  ctx.arc(0, -82, 16.5, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-18, -84, 36, 5);
  ctx.fillRect(10, -82, 14, 4);
  // Moustache and kind eyes.
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(-5, -70, 6, 2.5, -0.2, 0, Math.PI * 2);
  ctx.ellipse(5, -70, 6, 2.5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(-6, -78, 1.8, 0, Math.PI * 2);
  ctx.arc(6, -78, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Spectacles, once Nadia returns them.
  if (state.keeper.glassesOn) {
    ctx.strokeStyle = '#d9b45a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-6, -78, 6, 0, Math.PI * 2);
    ctx.arc(6, -78, 6, 0, Math.PI * 2);
    ctx.moveTo(0, -78);
    ctx.lineTo(0, -78);
    ctx.stroke();
  }
  ctx.restore();
}
