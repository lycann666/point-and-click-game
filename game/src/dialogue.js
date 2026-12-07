// Every line anyone says, and the keeper's memory: what he says depends on
// what the player has already done for him. No line repeats the same
// information twice — the scene is worth re-reading because he changes.
export const LINES = {
  intro:
    'Evening, traveller. Lost something? A brass key went to locker 7 today, but I cannot read a single tag — my spectacles went wandering again.',
  askAgain:
    'My spectacles, dear. Round, brass-rimmed. They were on the shelf by my elbow, I swear it.',
  spectaclesFound:
    'Spectacles — round, brass-rimmed. Someone misses these.',
  spectaclesGiven:
    'Ah — I can see again! Locker 7, dear. The brass key for it hangs by my lamp. Take it, and mind the last tram.',
  spectaclesRemembered:
    'My spectacles! I can finally read the tags. Locker 7 is yours — the key hangs by my lamp.',
  keyTaken: 'The brass key, warm from the lamp. Locker 7 is waiting.',
  keyTooSoon:
    'The key hangs just out of reach of the story — Pak Darma would notice. Best ask him first.',
  lockerSmudged:
    'Locker 7. The tag is smudged — half a name, half a song. The keeper could read it, if he had his spectacles.',
  lockerLocked:
    'Locked tight. It wants the brass key from the hook by the lamp.',
  lockerSpectacles:
    'The locker stares back. It cannot read either.',
  lockerOpened:
    'Inside: a little music box, wound tight, humming a tune Nadia almost remembers.',
  keyOnKeeper:
    'He chuckles. “That key opens a locker, dear — not a conversation.”',
  spectaclesOnShelf:
    'Just an empty hook and a dusty shelf now.',
  keyOnShelf: 'Nothing up there wants unlocking.',
  spectaclesOnKey: 'The key does not need reading glasses.',
  ending:
    'The last tram can wait. Some things are worth finding.',
};

export function say(state, speaker, text) {
  state.dialogue = { speaker, text, visible: true };
  const status = document.getElementById('status');
  if (status) status.textContent = `${speaker}: ${text}`;
}

export function hideDialogue(state) {
  state.dialogue.visible = false;
}
