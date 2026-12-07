// The puzzle chain: three steps, each unlocked by the story, each remembered
// by the keeper. Nothing is solved by combining everything with everything —
// every wrong pairing answers back with a line of its own.
import { LINES, say } from './dialogue.js';
import { addItem, removeItem } from './inventory.js';
import { playMusicBox, playPickup, playUnlock } from './audio.js';

// Walk to x first, then run the action — one click walks AND uses.
export function walkToAndDo(state, x, action) {
  if (Math.abs(state.nadia.x - x) < 34) {
    action();
    return;
  }
  state.nadia.targetX = x;
  state.pendingAction = { run: action };
}

function takeSpectacles(state) {
  state.flags.tookSpectacles = true;
  addItem(state, 'spectacles');
  playPickup();
  say(state, 'Nadia', LINES.spectaclesFound);
}

function giveSpectacles(state) {
  state.flags.gaveSpectacles = true;
  state.keeper.glassesOn = true;
  removeItem(state, 'spectacles');
  playPickup();
  say(state, 'Pak Darma', LINES.spectaclesGiven);
}

function takeKey(state) {
  state.flags.tookKey = true;
  addItem(state, 'key');
  playPickup();
  say(state, 'Nadia', LINES.keyTaken);
}

function unlockLocker(state) {
  state.flags.lockerOpen = true;
  removeItem(state, 'key');
  playUnlock();
  say(state, 'Pak Darma', LINES.lockerOpened);
  state.endingDelay = 1.6;
}

// A held item used on a target: returns true when the pairing has an answer.
function tryCombination(state, itemId, targetId) {
  const pair = `${itemId}:${targetId}`;
  const answers = {
    'spectacles:keeper': () => walkToAndDo(state, 790, () => giveSpectacles(state)),
    'key:locker': () => walkToAndDo(state, 300, () => unlockLocker(state)),
    'key:keeper': () => walkToAndDo(state, 790, () => say(state, 'Pak Darma', LINES.keyOnKeeper)),
    'spectacles:locker': () => walkToAndDo(state, 300, () => say(state, 'Nadia', LINES.lockerSpectacles)),
    'key:shelf': () => walkToAndDo(state, 690, () => say(state, 'Nadia', LINES.keyOnShelf)),
    'spectacles:keyHook': () => walkToAndDo(state, 985, () => say(state, 'Nadia', LINES.spectaclesOnKey)),
    'ticket:keeper': () => walkToAndDo(state, 790, () => say(state, 'Pak Darma', 'He stamps it with a smile. “Valid till midnight, dear.”')),
    'ticket:locker': () => walkToAndDo(state, 300, () => say(state, 'Nadia', 'The ticket opens no lockers — but it does get Nadia home.')),
  };
  const run = answers[pair];
  if (!run) return false;
  run();
  return true;
}

export function interactWith(state, target) {
  if (state.flags.ended) return;
  if (state.selectedItem) {
    if (tryCombination(state, state.selectedItem, target.id)) return;
    // A pairing with no story answer still answers: it does not belong there.
    const held = state.selectedItem;
    state.selectedItem = null;
    const standX = target.id === 'keeper' ? 790 : target.id === 'locker' ? 300 : target.id === 'shelf' ? 690 : 985;
    walkToAndDo(state, standX, () => say(state, 'Nadia', `The ${held === 'ticket' ? 'tram ticket' : held} does not belong there.`));
    return;
  }

  if (target.id === 'shelf') {
    if (state.flags.tookSpectacles) {
      walkToAndDo(state, 690, () => say(state, 'Nadia', LINES.spectaclesOnShelf));
    } else {
      walkToAndDo(state, 690, () => takeSpectacles(state));
    }
    return;
  }
  if (target.id === 'keyHook') {
    if (!state.flags.gaveSpectacles) {
      walkToAndDo(state, 985, () => say(state, 'Nadia', LINES.keyTooSoon));
    } else if (state.flags.tookKey) {
      walkToAndDo(state, 985, () => say(state, 'Nadia', 'Just the empty hook, swaying a little.'));
    } else {
      walkToAndDo(state, 985, () => takeKey(state));
    }
    return;
  }
  if (target.id === 'locker') {
    if (state.flags.lockerOpen) {
      walkToAndDo(state, 300, () => say(state, 'Nadia', 'The music box hums its little tune, patient as ever.'));
    } else if (!state.flags.gaveSpectacles) {
      walkToAndDo(state, 300, () => say(state, 'Nadia', LINES.lockerSmudged));
    } else {
      walkToAndDo(state, 300, () => say(state, 'Nadia', LINES.lockerLocked));
    }
    return;
  }
  if (target.id === 'keeper') {
    if (!state.flags.metKeeper) {
      state.flags.metKeeper = true;
      walkToAndDo(state, 790, () => say(state, 'Pak Darma', LINES.intro));
    } else if (!state.flags.gaveSpectacles) {
      walkToAndDo(state, 790, () => say(state, 'Pak Darma', LINES.askAgain));
    } else if (!state.flags.tookKey) {
      walkToAndDo(state, 790, () => say(state, 'Pak Darma', LINES.spectaclesRemembered));
    } else {
      walkToAndDo(state, 790, () => say(state, 'Pak Darma', 'Locker 7, dear — the key is already in your pocket.'));
    }
  }
}

export function updateEnding(state, dt) {
  if (state.endingDelay !== undefined && state.endingDelay > 0) {
    state.endingDelay -= dt;
    if (state.endingDelay <= 0) {
      state.endingDelay = undefined;
      state.flags.ended = true;
      state.ending.active = true;
      state.ending.t = 0;
      playMusicBox();
      say(state, 'Nadia', LINES.ending);
    }
  }
  if (state.ending.active) state.ending.t += dt;
}
