// Mouse (and touch) input: hover tells the player what answers back, a
// click walks Nadia there and uses the answer at once. The cursor is the
// game's way of talking before a single click.
import { hotspotAt, hotspotLabel } from './hotspots.js';
import { slotAt } from './inventory.js';
import { interactWith } from './puzzle.js';
import { playClick } from './audio.js';
import { resetGameState } from './state.js';

export function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1280,
    y: ((clientY - rect.top) / rect.height) * 720,
  };
}

export function attachInput(canvas, state) {
  const onMove = (clientX, clientY) => {
    const p = toGameCoords(canvas, clientX, clientY);
    state.mouse = p;
    const slot = slotAt(p.x, p.y);
    const target = hotspotAt(p.x, p.y);
    if (slot >= 0 && state.inventory[slot]) {
      state.hover = 'inventory';
      state.hoverLabel = state.inventory[slot].name;
      canvas.style.cursor = 'pointer';
    } else if (target) {
      state.hover = target.id;
      const label = hotspotLabel(state, target);
      state.hoverLabel = state.selectedItem
        ? `Use ${itemName(state.selectedItem)} on ${label.name}`
        : `${label.verb} ${label.name}`;
      canvas.style.cursor = 'pointer';
    } else {
      state.hover = 'floor';
      state.hoverLabel = state.selectedItem ? 'Use it here?' : 'Walk here';
      canvas.style.cursor = 'crosshair';
    }
  };

  canvas.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
  canvas.addEventListener('click', (e) => {
    const p = toGameCoords(canvas, e.clientX, e.clientY);
    handleClick(canvas, state, p);
  });
  canvas.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    const p = toGameCoords(canvas, t.clientX, t.clientY);
    onMove(t.clientX, t.clientY);
    handleClick(canvas, state, p);
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') state.selectedItem = null;
  });
}

function itemName(id) {
  return id === 'spectacles' ? 'Spectacles' : id === 'ticket' ? 'Tram Ticket' : 'Brass Key';
}

function handleClick(canvas, state, p) {
  playClick();
  // Ending screen: the Play again button restarts the whole story.
  if (state.flags.ended) {
    const btn = { x: 540, y: 560, w: 200, h: 52 };
    if (p.x >= btn.x && p.x <= btn.x + btn.w && p.y >= btn.y && p.y <= btn.y + btn.h) {
      resetGameState(state);
      state.dialogue.visible = false;
    }
    return;
  }
  const slot = slotAt(p.x, p.y);
  if (slot >= 0 && state.inventory[slot]) {
    const id = state.inventory[slot].id;
    state.selectedItem = state.selectedItem === id ? null : id;
    return;
  }
  const target = hotspotAt(p.x, p.y);
  if (target) {
    interactWith(state, target);
    return;
  }
  // Empty floor: walk there, and put the held item away.
  state.selectedItem = null;
  state.nadia.targetX = Math.max(60, Math.min(1220, p.x));
  state.pendingAction = null;
}
