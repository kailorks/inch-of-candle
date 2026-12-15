// An Inch of Candle: hangs the pictures, runs the clock and passes every click to the sale.
// the rules
import { Sale, PROOF } from './sale.js';
import { forge, seeded } from './forgery.js';
import { HANGS, holdBack, rehang } from './hangs.js';
// what the player sees and does on the stage
import { PANELS, PIC_SCALE, STAGE_W, STAGE_H, turnRight } from './layout.js';
import { paintPicture, cutInFour } from './painter.js';
import { drawFinds, drawMissed, drawMisses, drawRibbon } from './marks.js';
import { drawCandle, drawLight } from './candle.js';
import { Moths } from './moth.js';
import { drawTwin, drawLoupe } from './loupe.js';
import { drawDark, lightsFor } from './dark.js';
import { Input } from './input.js';
import { paintRoom, paintHall } from './gallery.js';
import { FORGERS, forgerOf } from './forgers.js';
import { play, wake, setSound, sound, musicBox } from './sound.js';
import { record, keep, keepLot, keepLong, keepDaily, keepSlip, keepForger } from './save.js';
// the catalogue, its pictures and the pages around a sale
import { hidePage, showPause } from './pages.js';
import { showHammer, showOut } from './verdicts.js';
import { LOTS, longCandleLot } from './lots.js';
import { dailyLot, runOfDays } from './daily.js';
import { buildHud, openHud, closeHud, refreshHud, recount, cry, say } from './hud.js';
import { showCatalogue, HALL_FRAMES } from './catalogue.js';
import { stageShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const pictures = [$('picture-left'), $('picture-right')];
const fx = $('fx').getContext('2d');

const game = {
  sale: null,
  time: 0, // the room's own clock: it stops when the sale is paused
  gust: 0, // how hard the last mistake blew on the flame
  moths: new Moths(),
  armed: null,
  armedAt: 0,
  hastyAt: -9, // when the player last accused someone without evidence
  loupe: false,
  dark: 0, // how deep the dark lies over a lantern lot, 0 to 1
  paused: false,
  daylight: false,
  frozen: false,
  scale: 1,
};

// ---- fitting the stage to the window ------------------------------------------------------------------------

function fit() {
  const s = Math.min(innerWidth / STAGE_W, innerHeight / STAGE_H);
  stage.style.transform = `scale(${s}) translate(-50%, -50%)`;
  game.css = s;
  game.scale = Math.min(2.2, Math.max(1, s * (devicePixelRatio || 1)));
  $('fx').width = Math.round(STAGE_W * game.scale);
  $('fx').height = Math.round(STAGE_H * game.scale);
  pictures.forEach((c, i) => Object.assign(c.style, { left: `${PANELS[i].x}px`, top: `${PANELS[i].y}px`, width: `${PANELS[i].w}px`, height: `${PANELS[i].h}px` }));
  if (game.sale) hang();
  else paintHall($('room'), game.scale, HALL_FRAMES);
}

const toStagePoint = (e) => {
  const r = stage.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * STAGE_W, ((e.clientY - r.top) / r.height) * STAGE_H];
};

// ---- opening and closing a lot ------------------------------------------------------------------------------

/** Paint the room, the true picture and the forgery. */
function hang() {
  paintRoom($('room'), game.scale);
  for (const side of [0, 1]) paintSide(side);
}

function paintSide(side) {
  const { sale } = game;
  const slips = side === sale.forgedSide ? sale.slips.map((s) => s.id) : [];
  paintPicture(pictures[side], sale.lot.scene, slips, PIC_SCALE * game.scale);
  const { flipX, flipY, quarters } = PANELS[side];
  if (quarters) cutInFour(pictures[side], quarters);
  pictures[side].style.transform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;
}

export function openLot(lot, { mode, seed = Math.floor(Math.random() * 1e9), left, purse = 0, slipsSoFar = 0 }) {
  const twist = HANGS[lot.hang];
  const forgery = forge(lot.scene, lot, seeded(seed));
  game.sale = new Sale({ lot, ...forgery, ...holdBack(forgery.slips, lot.hang), seconds: lot.seconds, mode, left, purse });
  game.sale.slipsSoFar = slipsSoFar;
  turnRight(twist, rehang(lot.hang, seed));
  Object.assign(game, { dark: twist.dark ? 1 : 0, armed: null, gust: 0, paused: false, loupe: false, moths: new Moths() });
  hidePage();
  pictures.forEach((c) => (c.hidden = false));
  stage.classList.add('hunting');
  hang();
  openHud(game.sale);
  if (lot.hang !== 'plain') cry(twist.cry, twist.rule);
  say(`${lot.scene.title}. ${twist.rule} ${game.sale.slips.length} differences to find.`);
  return game.sale;
}

function playLot(i) {
  wake();
  play('turn');
  openLot(LOTS[i], { mode: game.daylight ? 'daylight' : 'season' });
}

function playDaily() {
  wake();
  play('turn');
  const today = dailyLot();
  openLot(today.lot, { mode: 'daily', seed: today.seed });
}

/** The same kind of sale once more. */
function playAgain({ mode, lot }) {
  if (mode === 'long') playLong();
  else if (mode === 'daily') playDaily();
  else playLot(lot.number - 1);
}

function playLong() {
  wake();
  game.longRnd = seeded(Math.floor(Math.random() * 1e9));
  openLot(longCandleLot(1, game.longRnd), { mode: 'long' });
}

function nextPicture() {
  const { sale } = game;
  if (sale.mode !== 'long') return playLot(sale.lot.number);
  play('turn');
  const lot = longCandleLot(sale.lot.number + 1, game.longRnd, sale.lot.scene.id);
  openLot(lot, { mode: 'long', left: sale.left, purse: sale.purse, slipsSoFar: sale.slipsSoFar + sale.slips.length });
}

function catalogue() {
  game.sale = null;
  game.paused = false;
  closeHud();
  stage.classList.remove('hunting', 'covered');
  pictures.forEach((c) => (c.hidden = true));
  paintHall($('room'), game.scale, HALL_FRAMES);
  showCatalogue({
    scale: game.scale,
    daylight: game.daylight,
    onLot: playLot,
    onDaily: playDaily,
    onLong: playLong,
    onDaylight: () => {
      game.daylight = !game.daylight;
      catalogue();
    },
  });
}

function sold() {
  const { sale } = game;
  play('hammer');
  const result = sale.settle();
  const best = sale.mode === 'season' && keepLot(sale.lot.scene.id, result.pins, result.earned);
  if (sale.mode === 'daily') keepDaily(dailyLot().day, runOfDays(record.daily, dailyLot().day), result.earned);
  const hasNext = sale.mode === 'long' || (sale.mode !== 'daily' && sale.lot.number < LOTS.length);
  setTimeout(() => {
    if (game.sale !== sale) return;
    showHammer(sale, result, { best, hasNext, onNext: nextPicture, onAgain: () => playAgain(sale), onLeave: catalogue });
  }, 1100);
}

function candleOut() {
  const { sale } = game;
  play('out');
  const longBest = sale.mode === 'long' && keepLong(sale.lot.number - 1, sale.slipsSoFar + sale.found.length);
  showOut(sale, { longBest, onAgain: () => playAgain(sale), onLeave: catalogue });
  say('The candle is out.');
}

// ---- what the player does -----------------------------------------------------------------------------------

const live = () => game.sale && !game.paused && ['hunt', 'verdict'].includes(game.sale.phase);

const acts = {
  press(spot) {
    if (!live()) return;
    game.armed = null;
    const r = game.sale.stamp(spot.x, spot.y);
    if (r.type === 'find') {
      Object.assign(r.slip, { markedAt: game.time, markedPanel: spot.panel });
      r.slip.isNew = keepSlip(game.sale.lot.scene.id, r.slip.id);
      game.moths.recall(r.slip);
      play('find', r.keen);
      stage.classList.remove('nudge');
      void stage.offsetWidth;
      stage.classList.add('nudge');
      say(`${forgerOf(r.slip.kind).verb}: ${r.slip.name}. ${game.sale.remaining} left.`);
      if (game.sale.phase === 'sold') sold();
    } else if (r.type === 'miss') {
      r.miss.markedAt = game.time;
      game.gust = 1;
      play('miss');
    }
  },
  moth() {
    if (!live()) return;
    const errand = game.sale.callMoth();
    if (!errand) return;
    game.moths.send(errand, game.time);
    play('moth');
  },
  loupe() {
    if (game.sale) game.loupe = !game.loupe;
  },
  /** The first click on a suspect arms the accusation; the second, within four seconds, makes it. */
  accuse(kind) {
    if (typeof kind === 'number') kind = FORGERS[kind].kind;
    const { sale } = game;
    if (!live() || sale.solved || sale.named.includes(kind) || sale.cleared.has(kind)) return;
    if (sale.found.length < PROOF) {
      game.hastyAt = game.time;
      play('tick');
      return;
    }
    if (game.armed !== kind) {
      Object.assign(game, { armed: kind, armedAt: game.time });
      play('tick');
      return;
    }
    game.armed = null;
    const r = sale.accuse(kind);
    if (r.type === 'rightName') {
      keepForger(kind);
      play('right');
      say(`Guilty: ${forgerOf(kind).name}.`);
      if (sale.phase === 'sold') sold();
    } else if (r.type === 'wrongName') {
      game.gust = 1;
      play('wrong');
      say(`${forgerOf(kind).name} is innocent.`);
    }
  },
  pause() {
    if (!game.sale || !['hunt', 'verdict'].includes(game.sale.phase)) return;
    game.paused = !game.paused;
    stage.classList.toggle('covered', game.paused);
    if (game.paused) showPause({ onResume: acts.pause, onLeave: catalogue });
    else hidePage();
  },
  mute() {
    setSound(!sound.on);
    record.sound = sound.on;
    keep();
    $('btn-sound').classList.toggle('off', !sound.on);
  },
  away() {
    if (live() && game.sale.mode !== 'daylight' && !game.frozen) acts.pause();
  },
};

// ---- each frame ---------------------------------------------------------------------------------------------

function update(dt) {
  game.time += dt;
  game.gust = Math.max(0, game.gust - dt * 1.6);
  input.step(dt);
  if (game.armed && game.time - game.armedAt > 4) game.armed = null;
  if (game.sale.phase !== 'hunt') game.dark = Math.max(0, game.dark - dt * 1.4); // the lamps come up when the hunt is over
  const secondsBefore = Math.ceil(game.sale.left);
  for (const e of game.sale.tick(dt)) {
    if (e.type === 'wet') {
      paintSide(game.sale.forgedSide);
      recount(game.sale);
      play('brush');
      cry('A fresh slip!', `The forger has just changed something else: ${game.sale.remaining} to find now.`);
      say(`A new slip has been painted. ${game.sale.remaining} left.`);
    } else if (e.type === 'pin') {
      play('pin');
      game.gust = 0.4;
      say(`A pin has dropped. ${e.left} left.`);
    } else if (e.type === 'out') candleOut();
  }
  if (game.sale.mode !== 'daylight' && game.sale.phase === 'hunt' && game.sale.left < 15 && Math.ceil(game.sale.left) < secondsBefore) play('tick');
}

export function drawFx() {
  const { sale, time } = game;
  fx.setTransform(game.scale, 0, 0, game.scale, 0, 0);
  fx.clearRect(0, 0, STAGE_W, STAGE_H);
  if (!sale) return;
  drawLight(fx, time, sale.mode === 'daylight' ? 0.85 : sale.phase === 'out' ? 0 : sale.share, game.gust);
  const spotlit = live() ? input.spot : null;
  drawDark(fx, time, lightsFor(sale, spotlit, game.moths.errand), game.dark);
  drawFinds(fx, sale, time);
  if (sale.phase === 'out') drawMissed(fx, sale, time);
  drawMisses(fx, sale, time);
  drawCandle(fx, time, sale, game.gust);
  if (sale.phase === 'hunt') game.moths.draw(fx, time, sale);
  const { spot, keyboard, glass } = input;
  if (spot && live()) {
    if (game.loupe || glass) drawLoupe(fx, spot, pictures);
    else drawTwin(fx, spot, keyboard);
  }
  drawRibbon(fx, sale, time);
  refreshHud(sale, { armed: game.armed, loupe: game.loupe || glass, hasty: time - game.hastyAt < 3, errand: game.moths.errand });
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (game.sale && !game.paused && !game.frozen) {
    update(dt);
    drawFx();
  } else if (!game.sale) drawFx();
  requestAnimationFrame(frame);
}

// ---- opening the doors --------------------------------------------------------------------------------------

const input = new Input(stage, toStagePoint, acts);
buildHud({ onAccuse: acts.accuse });
$('btn-moth').addEventListener('click', acts.moth);
$('btn-loupe').addEventListener('click', acts.loupe);
$('btn-pause').addEventListener('click', acts.pause);
$('btn-sound').addEventListener('click', acts.mute);
addEventListener('pointerdown', wake);
let refit;
addEventListener('resize', () => {
  clearTimeout(refit);
  refit = setTimeout(fit, 120);
});
setSound(record.sound);
$('btn-sound').classList.toggle('off', !sound.on);
musicBox(() => game.sale && game.sale.share < 0.28 && game.sale.mode !== 'daylight');
fit();
catalogue();
window.inchOfCandle = Object.assign(game, { input }); // for the repository's play-test
stageShot(new URLSearchParams(location.search), { game, input, openLot, drawFx, finish: sold });
requestAnimationFrame(frame);
