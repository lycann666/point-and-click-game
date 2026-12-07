// The whole game state in one place: where Nadia stands, what the keeper
// remembers, what the player carries, and what is being said right now.
import { ITEMS } from './inventory.js';

export function createGameState() {
  return {
    time: 0,
    nadia: { x: 290, y: 556, targetX: null, facing: 1, walking: false, bobPhase: 0 },
    keeper: { glassesOn: false },
    // Story memory: the keeper remembers every step, and his lines change.
    flags: {
      metKeeper: false,
      tookSpectacles: false,
      gaveSpectacles: false,
      tookKey: false,
      lockerOpen: false,
      ended: false,
    },
    // Nadia always carries her tram ticket — it is a keepsake, not a key.
    inventory: [ITEMS.ticket],
    selectedItem: null, // id of the inventory item currently in hand
    dialogue: { speaker: '', text: '', visible: false },
    hover: null, // hotspot id, 'keeper', or 'floor'
    hoverLabel: '',
    pendingAction: null, // { kind, target } — runs when Nadia arrives
    ending: { active: false, t: 0 },
    toast: '', // one short hint line under the dialogue box
  };
}

export function resetGameState(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
