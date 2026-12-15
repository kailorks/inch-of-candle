# An Inch of Candle

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kailorks/inch-of-candle/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kailorks/inch-of-candle/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**A spot the difference game played at an auction "by the candle".** Two pictures hang either side of a burning candle and one of them is a forgery. Press a wax seal on every difference before the flame dies, then name the forger from the kind of mistakes they make. Everything is drawn and synthesised in code: no image files, no sound files, no network.

![The Tide Library: five of nine differences sealed, the candle burning low between the two pictures](screenshots/1-hunt.jpg)

## How it plays

- **Seal the slips.** Click a difference in either picture. A wax seal lands in both, numbered, and the board between them counts what is left. A wrong press blows on the flame and burns seven seconds of wax.
- **The candle is the clock.** Three pins stand in it and drop as the wax burns past them. Each pin still standing at the end pays a bonus.
- **Keen eye.** Finds within 14 seconds of each other pay more, up to five times as much.
- **Name the forger.** Four suspects, four habits: Magda Pye takes things away, Nan Cuckoo slips extras in, Vesper Hue changes colours, Harlan Skip turns things round. Each find is evidence, and one of them made more slips than the rest. Accuse early for more guineas; accuse wrongly and fifteen seconds burn away.
- **Moths are the hints.** Send one and it circles *near* a slip. Send a second to the same slip and it lands on it. There are three a lot, and each ends your streak.
- **The loupe** magnifies the same spot of both pictures at once.

## What there is to find

Six pictures hold 120 slips between them, twenty in each and five of every kind. A sale hangs a fresh seeded set every time and swaps which side is forged, so a lot can be played again. The season climbs from 6 slips to 12 and leans towards the smaller, slyer ones. **The Long Candle** is the endless mode: one flame carries over from picture to picture and each find adds a little wax. **Daylight viewing** takes the clock away.

| Control | What it does |
| --- | --- |
| Click, or arrow keys and Space | seal a difference |
| L, or hold the right button | loupe |
| H | send a moth |
| 1 to 4, pressed twice | accuse a suspect |
| P, M | pause (the pictures are covered), sound |

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Needs Node 22.18 or later and a desktop browser. The hand-in for make.fun is `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Checks

- `node tools/slipcheck.mjs` paints every picture with and without each slip and measures the change in pixels: none may be too faint to see or too large to be a fair target. It then draws 900 forgeries and checks that each has the promised number of slips and one clear culprit.
- `node tools/playtest.mjs` plays the game in headless Chrome with real mouse and key events: finds, misses, hints, accusations, winning, losing, the long candle, daylight and a small window.
- `node tools/shoot.mjs` renders the screenshots from the game's own `?shot=` scenes.

## Source map

| File | Job |
| --- | --- |
| `game/js/sale.js` | the rules of a lot, with no drawing in them |
| `game/js/forgery.js` | picks a fair, seeded set of slips and measures where each one shows |
| `game/js/lots.js`, `forgers.js` | the six lots and the Long Candle; the four suspects and their portraits |
| `game/js/scenes/` | the six pictures, each with its twenty slips |
| `game/js/pen.js`, `folk.js`, `props.js`, `painter.js` | the ink-and-wash pen, animal figures, shared objects, putting a picture on canvas |
| `game/js/candle.js`, `marks.js`, `moth.js`, `loupe.js`, `gallery.js` | the flame, wax seals, hints, magnifier and saleroom |
| `game/js/hud.js`, `pages.js`, `input.js`, `sound.js`, `save.js` | labels, cards, mouse and keys, synthesised sound, best results |

MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
