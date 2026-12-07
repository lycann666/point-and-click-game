// Screenshot staging: ?shot=cover|play|talk|end sets the game to a real,
// reachable state through the game's own state — the same code the player
// runs, frozen at the frame that shows the game best. Nothing here draws
// anything the game itself cannot show.
import { LINES, say } from './dialogue.js';
import { addItem } from './inventory.js';

export function applyShotPreset(state, name) {
  if (name === 'cover') {
    // The fullest frame: the ticket and the brass key in the pocket, the key
    // in hand, Nadia mid-platform before locker 7, the keeper wearing the
    // spectacles she returned to him.
    state.flags.metKeeper = true;
    state.flags.tookSpectacles = true;
    state.flags.gaveSpectacles = true;
    state.flags.tookKey = true;
    state.keeper.glassesOn = true;
    addItem(state, 'key');
    state.selectedItem = 'key';
    state.nadia.x = 520;
    state.nadia.facing = 1;
    state.hover = 'locker';
    state.hoverLabel = 'Use Brass Key on Locker 7';
    say(state, 'Pak Darma', LINES.spectaclesGiven);
    return;
  }
  if (name === 'talk') {
    // The keeper remembers: spectacles returned, glasses on, new lines.
    state.flags.metKeeper = true;
    state.flags.tookSpectacles = true;
    state.flags.gaveSpectacles = true;
    state.keeper.glassesOn = true;
    state.nadia.x = 760;
    state.nadia.facing = 1;
    state.hover = 'keeper';
    state.hoverLabel = 'Talk to Pak Darma';
    say(state, 'Pak Darma', LINES.spectaclesRemembered);
    return;
  }
  if (name === 'end') {
    // The music box, the golden light, the end card.
    state.flags.metKeeper = true;
    state.flags.tookSpectacles = true;
    state.flags.gaveSpectacles = true;
    state.flags.tookKey = true;
    state.flags.lockerOpen = true;
    state.keeper.glassesOn = true;
    state.nadia.x = 300;
    state.nadia.facing = 1;
    state.flags.ended = true;
    state.ending.active = true;
    state.ending.t = 1.4;
    say(state, 'Nadia', LINES.ending);
    return;
  }
  // 'play' (and anything else): the opening frame, as a new player sees it.
  state.nadia.x = 290;
  state.hover = 'shelf';
  state.hoverLabel = 'Take Spectacles';
  say(state, 'Pak Darma', LINES.intro);
}
