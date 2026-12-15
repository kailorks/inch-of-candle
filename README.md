# An Inch of Candle

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kailorks/inch-of-candle/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/kailorks/inch-of-candle/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**A spot the difference game played at an auction "by the candle".** Two pictures hang either side of a burning candle and one of them is a forgery. Press a wax seal on every difference before the flame dies, then name the forger from the kind of mistakes they make. Everything is drawn and synthesised in code: no image files, no sound files, no network.

![Saturday at the Big Top: five of ten differences sealed, 28 seconds of candle left, a moth circling near a sixth](screenshots/1-hunt.jpg)

## How it plays

- **Seal the slips.** Click a difference in either picture. A wax seal lands in both, numbered, and the board between them counts what is left. A wrong press blows on the flame and burns seven seconds of wax.
- **The candle is the clock.** Three pins stand in it and drop as the wax burns past them. Each pin still standing at the end pays a bonus.
- **Keen eye.** Finds within 14 seconds of each other pay more, up to five times as much.
- **Name the forger.** Four suspects, four habits: Magda Pye takes things away, Nan Cuckoo slips extras in, Vesper Hue changes colours, Harlan Skip turns things round. Each find is evidence, and one of them made more slips than the rest. Accuse early for more guineas; accuse wrongly and fifteen seconds burn away.
- **Moths are the hints.** Send one and it circles *near* a slip. Send a second to the same slip and it lands on it. There are three a lot, and a slip a moth has shown you pays only the base 10 guineas.
- **The loupe** magnifies the same spot of both pictures at once.

## What there is to find

Twenty-four pictures hold 480 slips between them, twenty in each and five of every kind. A sale hangs a fresh seeded set every time and swaps which side is forged, so a lot can be played again. The season climbs from 6 slips to 13 and leans towards the smaller, slyer ones.

It also hangs the pictures in stranger ways as it goes:

| Hang | What changes |
| --- | --- |
| Side by side | nothing: learn the suspects |
| Wet paint | the forger is still at work, and three more slips land while you look |
| By lantern | the room is dark, and your pointer lights the same spot in both pictures |
| Mirrored | the right-hand picture hangs back to front |
| Cut in four | the right-hand picture was cut up and its quarters hang in the wrong places |
| Two hands | two forgers worked on it together, and both must be named |
| Upside down | the right-hand picture hangs on its head |

![The Good Ship Marmalade hung mirrored, with the loupe over the same patch of sail in both pictures](screenshots/2-mirrored-loupe.jpg)

- **Lot of the day:** one picture, one hang and one set of slips picked by the date, the same for everyone, with a count of days in a row.
- **The Long Candle:** the endless mode. One flame carries over from picture to picture, each find adds a little wax, and every third picture hangs strangely.
- **The casebook** keeps a dot for each of the 480 slips you have ever found, and how often you caught each forger.
- **By daylight** takes the clock away.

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

- `node tools/slipcheck.mjs` paints every picture with and without each slip and measures the change in pixels: none may be too faint to see or too large to be a fair target. It then draws 3,600 forgeries and checks that each has the promised number of slips and a clear culprit, or two where two are at work.
- `node tools/playtest.mjs` plays the game in headless Chrome with real mouse and key events: finds, misses, hints, accusations, every way of hanging a lot, winning, losing, the lot of the day, the casebook, the Long Candle, daylight and a small window.
- `node tools/shoot.mjs` renders the screenshots from the game's own `?shot=` scenes.

## Source map

| File | Job |
| --- | --- |
| `game/js/sale.js` | the rules of a lot, with no drawing in them |
| `game/js/forgery.js` | picks a fair, seeded set of slips and measures where each one shows |
| `game/js/hangs.js`, `dark.js` | the seven ways to hang a lot; the lantern light |
| `game/js/lots.js`, `daily.js` | the twenty-four lots and the Long Candle; the lot of the day |
| `game/js/forgers.js` | the four suspects and their portraits |
| `game/js/scenes/` | the twenty-four pictures, each with its twenty slips |
| `game/js/layout.js` | where things hang, and turning a press into a spot on a flipped or cut-up picture |
| `game/js/pen.js`, `folk.js`, `props.js`, `painter.js` | the ink-and-wash pen, animal figures, shared objects, putting a picture on canvas |
| `game/js/candle.js`, `marks.js`, `moth.js`, `loupe.js`, `gallery.js` | the flame, wax seals, hints, magnifier and saleroom |
| `game/js/hud.js`, `catalogue.js`, `verdicts.js`, `pages.js` | labels during a hunt; the wall of lots and casebook; how a sale ends; rules and pause |
| `game/js/input.js`, `sound.js`, `save.js`, `shots.js` | mouse and keys, synthesised sound, what is remembered, screenshot scenes |

MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
