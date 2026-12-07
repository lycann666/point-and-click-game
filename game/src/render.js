// One frame, in order: the painted scene, the two characters, the glowing
// hotspots, then the dialogue, the inventory, and the ending. The title is
// painted on the scene itself so every screenshot says what the game is.
import { drawBackground } from './scene.js';
import { drawKeeper, drawNadia } from './characters.js';
import { drawHotspotHighlights } from './hotspots.js';
import { drawInventoryStrip } from './inventory.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawDialogueBox(ctx, state) {
  if (!state.dialogue.visible) return;
  const box = { x: 40, y: 588, w: 1200, h: 66 };
  ctx.fillStyle = 'rgba(20,14,8,0.88)';
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 10);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(state.dialogue.speaker.toUpperCase(), box.x + 18, box.y + 10);
  ctx.fillStyle = '#f5ecd7';
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, box.w - 36);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, box.x + 18, box.y + 30 + i * 20);
  });
}

function drawCursorTooltip(ctx, state) {
  if (!state.mouse || !state.hoverLabel || state.flags.ended) return;
  const { x, y } = state.mouse;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(state.hoverLabel).width + 20;
  const tx = Math.max(8, Math.min(1280 - w - 8, x + 16));
  const ty = Math.max(8, y - 34);
  ctx.fillStyle = 'rgba(20,14,8,0.9)';
  ctx.beginPath();
  ctx.roundRect(tx, ty, w, 24, 12);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.hoverLabel, tx + 10, ty + 13);
}

function drawTitleTag(ctx) {
  ctx.fillStyle = 'rgba(20,14,8,0.55)';
  ctx.beginPath();
  ctx.roundRect(24, 18, 430, 30, 15);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Nadia and the Lost-and-Found Kiosk', 40, 34);
}

function drawEnding(ctx, state) {
  const t = Math.min(1, state.ending.t / 1.2);
  ctx.fillStyle = `rgba(255,205,110,${0.22 * t})`;
  ctx.fillRect(0, 0, 1280, 720);
  // Floating music notes.
  ctx.fillStyle = `rgba(255,233,168,${t})`;
  ctx.font = '28px Georgia, serif';
  ctx.textAlign = 'center';
  const notes = ['♪', '♫', '♪', '♫', '♪'];
  notes.forEach((note, i) => {
    const nx = 480 + i * 80 + Math.sin(state.time * 1.2 + i * 1.9) * 12;
    const ny = 300 - ((state.time * 22 + i * 46) % 160);
    ctx.globalAlpha = t * (0.5 + 0.5 * Math.sin(i + state.time));
    ctx.fillText(note, nx, ny);
  });
  ctx.globalAlpha = 1;
  // The end card.
  ctx.fillStyle = `rgba(20,14,8,${0.9 * t})`;
  ctx.beginPath();
  ctx.roundRect(390, 400, 500, 150, 14);
  ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('THE LAST TRAM CAN WAIT', 640, 448);
  ctx.fillStyle = '#f5ecd7';
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('Some things are worth finding.', 640, 486);
  ctx.fillText('— the end —', 640, 516);
  // Play again button.
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.roundRect(540, 560, 200, 52, 10);
  ctx.fill();
  ctx.fillStyle = '#2a1a10';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('Play again', 640, 587);
}

export function render(ctx, state) {
  ctx.clearRect(0, 0, 1280, 720);
  drawBackground(ctx, state);
  drawKeeper(ctx, state);
  drawNadia(ctx, state);
  drawHotspotHighlights(ctx, state);
  drawTitleTag(ctx);
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  drawCursorTooltip(ctx, state);
  if (state.ending.active) drawEnding(ctx, state);
}
