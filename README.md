# Nadia and the Lost-and-Found Kiosk

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/lycann666/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/lycann666/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete point-and-click game for the [make.fun bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000): one dusk platform, one lost-and-found kiosk, and a little mystery worth solving before the last tram leaves.

## The story

Nadia arrives at the station with a tram ticket and no idea what she lost. Pak Darma, keeper of the Lost & Found kiosk, knows a brass key went to locker 7 today — but his spectacles went wandering, and he cannot read a single tag. Return his spectacles, earn the key, open locker 7, and find out what was humming inside all along.

Pak Darma remembers everything you do for him: his lines change after each step, and every wrong pairing answers back with a line of its own.

## How to play

```sh
node serve.ts
# open http://localhost:8080
```

Click a glowing label to walk over and use it. Click an item in your pocket to hold it, then click where to use it. Esc puts an item away. No install, no network — the game is plain static files under `game/`, and all sound is synthesized in the browser.

## Structure

- `game/src/state.js` — the whole game state, including what the keeper remembers
- `game/src/scene.js` — the painted platform, kiosk, lockers and lamp
- `game/src/characters.js` — Nadia and Pak Darma, drawn and walked
- `game/src/hotspots.js` — the three hotspots and the keeper, with their labels
- `game/src/dialogue.js` — every line, and the keeper's memory
- `game/src/inventory.js` — the pocket strip and its items
- `game/src/puzzle.js` — the three-step puzzle chain and the ending
- `game/src/audio.js` — synthesized clicks, chimes and the music-box lullaby
- `game/src/input.js` — mouse, touch and cursor
- `game/src/render.js` — one frame, in order
- `game/src/shots.js` — screenshot staging through the game's own state
- `game/src/main.js` — bootstrap and game loop

Original idea, art, sounds and names — nothing copied from any commercial game.
