// The three hotspots the puzzle turns on, plus the keeper himself.
// Each has a screen rect, a place for Nadia to stand, and the verb the
// cursor shows. Hotspots stay visible and clickable after their object is
// taken — Nadia can always look again, and the keeper's shelf remembers.
export const HOTSPOTS = [
  {
    id: 'shelf',
    rect: { x: 628, y: 288, w: 122, h: 62 },
    standX: 690,
    labelAt: { x: 689, y: 268 },
  },
  {
    id: 'keyHook',
    rect: { x: 984, y: 292, w: 58, h: 76 },
    standX: 985,
    labelAt: { x: 1013, y: 272 },
  },
  {
    id: 'locker',
    rect: { x: 52, y: 352, w: 208, h: 212 },
    standX: 300,
    labelAt: { x: 156, y: 558 },
  },
];

export const KEEPER = {
  id: 'keeper',
  rect: { x: 812, y: 300, w: 118, h: 122 },
  standX: 790,
  labelAt: { x: 871, y: 282 },
};

// The label a hotspot wears right now: verb + name change with the story.
export function hotspotLabel(state, hotspot) {
  if (hotspot.id === 'shelf') {
    return state.flags.tookSpectacles
      ? { verb: 'Look at', name: 'Empty Shelf' }
      : { verb: 'Take', name: 'Spectacles' };
  }
  if (hotspot.id === 'keyHook') {
    if (!state.flags.gaveSpectacles) return { verb: 'Look at', name: 'Brass Key' };
    return state.flags.tookKey
      ? { verb: 'Look at', name: 'Key Hook' }
      : { verb: 'Take', name: 'Brass Key' };
  }
  if (hotspot.id === 'locker') {
    return state.flags.lockerOpen
      ? { verb: 'Look at', name: 'Music Box' }
      : { verb: 'Open', name: 'Locker 7' };
  }
  return { verb: 'Talk to', name: 'Pak Darma' };
}

export function hotspotAt(px, py) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return h;
  }
  const r = KEEPER.rect;
  if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return KEEPER;
  return null;
}

export function drawHotspotHighlights(ctx, state) {
  const pulse = 0.55 + 0.35 * Math.sin(state.time * 3);
  for (const h of [...HOTSPOTS, KEEPER]) {
    const isHover = state.hover === h.id;
    const label = hotspotLabel(state, h);
    const r = h.rect;
    ctx.save();
    ctx.strokeStyle = isHover ? '#ffd98a' : `rgba(255,217,138,${pulse})`;
    ctx.lineWidth = isHover ? 3.5 : 2.5;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -state.time * 24;
    ctx.beginPath();
    ctx.roundRect(r.x - 6, r.y - 6, r.w + 12, r.h + 12, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    // Label pill: verb + name, always legible.
    const text = `${label.verb} ${label.name}`;
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(text).width + 22;
    const lx = h.labelAt.x - w / 2;
    const ly = h.labelAt.y;
    ctx.fillStyle = isHover ? '#ffd98a' : 'rgba(20,14,8,0.82)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, w, 26, 13);
    ctx.fill();
    ctx.fillStyle = isHover ? '#2a1a10' : '#ffe9a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, h.labelAt.x, ly + 14);
    ctx.restore();
  }
}
