# The Last Lighthouse Keeper

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/zzz-zzz0910/last-lighthouse-keeper/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/zzz-zzz0910/last-lighthouse-keeper/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point-and-click game for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

The lamp has gone out on a storm night, and a ship is waiting offshore.
Help Maren, the last lighthouse keeper — in her yellow oilskin coat,
with her ginger cat at her feet — bring the light back before the ship
reaches the rocks. Talk to Maren, find the brass key in the toolbox,
open the lighthouse door, take the oil can from the drum, climb to the
lamp room, oil the great lens and strike a match.

## Play

Serve `game/` with any static server and open `game/index.html` in a
desktop browser — it plays fully offline, with no network requests:

```
python3 -m http.server --directory game 8080
# then open http://localhost:8080
```

Mouse or keyboard: click the hotspots (or press Tab to move between
them and Enter to use one, Esc to step back). The whole game is one
shore scene plus the lamp-room view, about five minutes, no dead ends —
every wrong click gets a gentle in-character answer.

## Screenshots

Four real renders of the game's own code, under `screenshots/`:

1. `1-opening.jpg` — the dusk scene, Maren and the cat, the lamp dark
2. `2-midgame.jpg` — door open, brass key and oil can in the inventory strip
3. `3-lamproom.jpg` — the great lens, oiled and waiting for a flame
4. `4-ending.jpg` — the beam lit, the ship turning safe

## Layout

- `game/` — the playable game: `index.html` (painted SVG scene, all art
  hand-drawn inline, no external assets) and `game.js` (the whole game:
  dialogue, inventory, puzzle flow, keyboard play, screenshot staging
  via `?shot=start|mid|lamp|end`)
- `main.ts` — the entrypoint (Node 22): copies `game/` and `screenshots/`
  to `/output` and writes `/output/dossier.json` with the vendored
  `vendor/makefun-game.ts`
- `screenshots/` — the four screenshots above
- `vendor/makefun-game.ts` — the kit's file, copied unchanged

## License

MIT — see [LICENSE](LICENSE).
