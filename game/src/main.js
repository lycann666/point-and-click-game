// Bootstrap: one canvas, one loop, no libraries, no network. ?shot= picks a
// staged frame for screenshots; without it the game opens as a new player
// sees it, with the keeper's first line already waiting.
import { createGameState } from './state.js';
import { render } from './render.js';
import { updateNadia } from './characters.js';
import { updateEnding } from './puzzle.js';
import { attachInput } from './input.js';
import { applyShotPreset } from './shots.js';
import { say, LINES } from './dialogue.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createGameState();
window.__game = { state };

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShotPreset(state, shot);
} else {
  say(state, 'Pak Darma', LINES.intro);
}

attachInput(canvas, state);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  updateNadia(state, dt);
  updateEnding(state, dt);
  render(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
