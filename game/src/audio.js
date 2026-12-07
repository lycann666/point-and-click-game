// All sound is synthesized with WebAudio — no audio files, no network.
// A soft click, a pickup chime, an unlock arpeggio, and a music-box lullaby.
let ctx = null;

export function ensureAudio() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      ctx = null;
    }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, duration, type = 'sine', volume = 0.08) {
  const ac = ensureAudio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ac.currentTime + start);
  gain.gain.linearRampToValueAtTime(volume, ac.currentTime + start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + duration + 0.05);
}

export function playClick() {
  tone(620, 0, 0.07, 'triangle', 0.05);
}

export function playPickup() {
  tone(523.25, 0, 0.18, 'sine', 0.07);
  tone(783.99, 0.09, 0.24, 'sine', 0.07);
}

export function playUnlock() {
  tone(392, 0, 0.16, 'triangle', 0.07);
  tone(523.25, 0.1, 0.16, 'triangle', 0.07);
  tone(659.25, 0.2, 0.16, 'triangle', 0.07);
  tone(783.99, 0.3, 0.4, 'sine', 0.08);
}

export function playMusicBox() {
  // A slow lullaby in C major, music-box bright.
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 523.25];
  notes.forEach((freq, i) => tone(freq, i * 0.32, 0.5, 'sine', 0.06));
  notes.forEach((freq, i) => tone(freq * 2, i * 0.32, 0.3, 'sine', 0.02));
}
