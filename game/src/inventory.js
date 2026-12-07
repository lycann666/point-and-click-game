// The inventory strip: two slots at the bottom of the screen. Click an item
// to hold it, click it again (or press Escape) to put it away, then click
// something in the world to use it there.
export const ITEMS = {
  ticket: { id: 'ticket', name: 'Tram Ticket' },
  spectacles: { id: 'spectacles', name: 'Spectacles' },
  key: { id: 'key', name: 'Brass Key' },
};

export const STRIP = { x: 0, y: 664, w: 1280, h: 56 };
export const SLOTS = [
  { x: 96, y: 672, w: 64, h: 40 },
  { x: 172, y: 672, w: 64, h: 40 },
];

export function addItem(state, id) {
  if (!state.inventory.some((item) => item.id === id)) {
    state.inventory.push(ITEMS[id]);
  }
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function slotAt(px, py) {
  for (let i = 0; i < SLOTS.length; i++) {
    const s = SLOTS[i];
    if (px >= s.x && px <= s.x + s.w && py >= s.y && py <= s.y + s.h) return i;
  }
  return -1;
}

export function drawItemIcon(ctx, id, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (id === 'ticket') {
    ctx.fillStyle = '#f2e3c6';
    ctx.fillRect(-14, -9, 28, 18);
    ctx.strokeStyle = '#8a6a3f';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-14, -9, 28, 18);
    ctx.beginPath();
    ctx.moveTo(-14, -3);
    ctx.lineTo(14, -3);
    ctx.moveTo(-14, 3);
    ctx.lineTo(14, 3);
    ctx.stroke();
    ctx.fillStyle = '#b23a2e';
    ctx.fillRect(-14, -9, 6, 18);
  } else if (id === 'spectacles') {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(-9, 0, 8, 0, Math.PI * 2);
    ctx.arc(9, 0, 8, 0, Math.PI * 2);
    ctx.moveTo(-1, 0);
    ctx.quadraticCurveTo(0, -4, 1, 0);
    ctx.stroke();
  } else if (id === 'key') {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -8, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(0, 13);
    ctx.moveTo(0, 7);
    ctx.lineTo(6, 7);
    ctx.moveTo(0, 12);
    ctx.lineTo(5, 12);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#241a12';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#3d2c1c';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 3);
  ctx.fillStyle = '#e8d9a8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('POCKET', 24, STRIP.y + 28);
  for (let i = 0; i < SLOTS.length; i++) {
    const s = SLOTS[i];
    const item = state.inventory[i];
    const selected = item && state.selectedItem === item.id;
    ctx.fillStyle = selected ? '#4a3416' : '#171008';
    ctx.beginPath();
    ctx.roundRect(s.x, s.y, s.w, s.h, 6);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd98a' : '#6b5232';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    if (item) {
      drawItemIcon(ctx, item.id, s.x + s.w / 2, s.y + s.h / 2, 1.1);
    }
  }
  // Hint on the right: what to do with a held item.
  ctx.fillStyle = '#c9b48a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selectedItem
    ? 'Holding something — click where to use it. Esc puts it away.'
    : state.inventory.length <= 1
      ? 'Click a glowing label to walk over and take a look.'
      : 'Click an item to hold it, then click where to use it.';
  ctx.fillText(hint, 1256, STRIP.y + 28);
}
