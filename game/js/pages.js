// The pages over the saleroom: the catalogue wall, the hammer slip, the candle gone out, pause and how to play.
import { LOTS, TOTAL_SLIPS } from './lots.js';
import { FORGERS, forgerOf } from './forgers.js';
import { paintPicture, PIC_W } from './painter.js';
import { record } from './save.js';

const page = document.getElementById('page');
const W = 184;
const H = Math.round((W * 640) / 600);

/** Six frames along the wall, hung a little high and low as a saleroom would. */
export const HALL_FRAMES = LOTS.map((_, i) => ({ x: 28 + i * 208, y: i % 2 ? 268 : 244, w: W, h: H }));

const pinRow = (n) => '●'.repeat(n) + '○'.repeat(3 - n);

function show(html, cls, actions = {}) {
  page.hidden = false;
  page.className = cls;
  page.innerHTML = html;
  for (const [name, fn] of Object.entries(actions)) page.querySelectorAll(`[data-go="${name}"]`).forEach((b) => b.addEventListener('click', () => fn(b.dataset)));
  page.querySelector('.main')?.focus({ preventScroll: true });
}

export function hidePage() {
  page.hidden = true;
  page.innerHTML = '';
}

export function showCatalogue({ onLot, onLong, onDaylight, onHelp, daylight, scale }) {
  const next = LOTS.findIndex((l) => !record.lots[l.scene.id]);
  const start = next < 0 ? 0 : next;
  const cards = LOTS.map((l, i) => {
    const best = record.lots[l.scene.id];
    const f = HALL_FRAMES[i];
    const note = best ? `<span class="pins">${pinRow(best.pins)}</span> ${best.guineas} gn` : `${l.count} slips to find`;
    return `<button class="lot-card${i === start ? ' next' : ''}" data-go="lot" data-i="${i}" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px" aria-label="Lot ${i + 1}, ${l.scene.title}"><canvas></canvas><span class="tag">${l.scene.title.replace('Stargazers on ', '')}<small>${note}</small></span></button>`;
  }).join('');
  const long = record.long.slips ? `best: ${record.long.slips} slips` : 'one flame, endless pictures';
  show(
    `<div class="masthead"><h1>An Inch of Candle</h1>
      <p>Two pictures hang by one candle. One is a forgery.<br>Seal every difference before the flame dies, then name the forger.</p></div>
    ${cards}
    <ol class="steps">
      <li><b>Compare</b> the two pictures. ${TOTAL_SLIPS} slips exist; every sale hangs a fresh set.</li>
      <li><b>Seal</b> a difference with a click. A wrong press burns 7 seconds of wax.</li>
      <li><b>Accuse.</b> Things taken, added, recoloured or turned: the habit names the hand.</li>
    </ol>
    <div class="doors">
      <button class="big main" data-go="lot" data-i="${start}">Open the sale<small>Lot ${start + 1}: ${LOTS[start].scene.title}</small></button>
      <button class="big" data-go="long">The Long Candle<small>${long}</small></button>
      <button class="big" data-go="daylight">${daylight ? 'Daylight viewing' : 'By candlelight'}<small>${daylight ? 'no time limit: click to light it' : 'timed: click for no limit'}</small></button>
      <button class="big" data-go="help">How to play<small>keys and rules</small></button>
    </div>
    <p class="skirting"><b>The usual suspects:</b> ${FORGERS.map((f) => `${f.name} ${f.habit}`).join(' &nbsp;·&nbsp; ')}</p>`,
    'clear',
    { lot: (d) => onLot(Number(d.i)), long: onLong, daylight: onDaylight, help: onHelp },
  );
  page.querySelectorAll('.lot-card canvas').forEach((c, i) => paintPicture(c, LOTS[i].scene, [], ((W * scale) / PIC_W) * 1.15));
}

/** House rules, laid over the catalogue and taken away again. */
export function showHelp() {
  const veil = document.createElement('div');
  veil.className = 'veil';
  veil.innerHTML = `<div class="slip-card"><h2>House rules</h2>
      <ul>
        <li><kbd>Click</kbd> a difference in either picture to seal it</li>
        <li><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> move the eyeglass, <kbd>Space</kbd> seals</li>
        <li><kbd>L</kbd> or hold the right button: a loupe over both pictures</li>
        <li><kbd>H</kbd> sends a moth to circle near a slip; called twice, it lands on it</li>
        <li><kbd>1</kbd>–<kbd>4</kbd> accuse a suspect (press twice). The earlier you are right, the more it pays</li>
        <li><kbd>P</kbd> pause &nbsp; <kbd>M</kbd> sound</li>
      </ul>
      <p>Finds within 14 seconds of each other build a keen eye, up to ×5.<br>Three pins stand in the candle. Each one still standing at the end pays 25.</p>
      <div class="row"><button class="big main" data-go="back">Back</button></div></div>`;
  page.append(veil);
  const back = veil.querySelector('.main');
  back.addEventListener('click', () => veil.remove());
  back.focus({ preventScroll: true });
}

export function showPause({ onResume, onLeave }) {
  show(
    `<div class="slip-card"><h2>The sale is paused</h2><p>The pictures are covered until you come back.</p>
      <div class="row"><button class="big main" data-go="resume">Resume</button><button class="big" data-go="leave">Back to the catalogue</button></div></div>`,
    'dim',
    { resume: onResume, leave: onLeave },
  );
}

export function showHammer(sale, result, { best, hasNext, onNext, onAgain, onLeave }) {
  const f = forgerOf(sale.guilty);
  const clean = result.misses ? `${result.misses} wrong press${result.misses > 1 ? 'es' : ''}` : 'not one wrong press: +20';
  const timed = sale.mode !== 'daylight';
  const pins = timed ? `<div class="pins">${'●'.repeat(result.pins)}<s>${'○'.repeat(3 - result.pins)}</s></div>` : '';
  const mmss = `${Math.floor(result.time / 60)}:${String(Math.floor(result.time % 60)).padStart(2, '0')}`;
  show(
    `<div class="slip-card"><h2>Sold!</h2>${pins}
      <p>The <b>${sale.forgedSide ? 'right' : 'left'}</b> picture was the forgery, by <b>${f.name}</b>, who ${f.habit}.</p>
      <dl><dt>${sale.slips.length} slips sealed in</dt><dd>${mmss}</dd>
        ${timed ? `<dt>Pins still standing</dt><dd>${result.pins} × 25</dd>` : ''}
        <dt>Steady hand</dt><dd>${clean}</dd>
        <dt>Keenest eye</dt><dd>×${result.keen}</dd>
        <dt>This lot${best ? ' (a new best!)' : ''}</dt><dd>${result.earned} guineas</dd></dl>
      <div class="row">${hasNext ? `<button class="big main" data-go="next">${sale.mode === 'long' ? 'Next picture' : 'Next lot'}</button>` : ''}
        ${sale.mode === 'long' ? '' : '<button class="big" data-go="again">Again, new slips</button>'}
        <button class="big${hasNext ? '' : ' main'}" data-go="leave">Catalogue</button></div></div>`,
    'dim',
    { next: onNext, again: onAgain, leave: onLeave },
  );
}

/** The candle is out: the pictures stay in view with the missed slips ringed, and the card sits low. */
export function showOut(sale, { longBest, onAgain, onLeave }) {
  const f = forgerOf(sale.guilty);
  const long = sale.mode === 'long';
  const tally = long ? `Your candle lit <b>${sale.lot.number - 1}</b> pictures and <b>${sale.slipsSoFar + sale.found.length}</b> slips${longBest ? ', a new best' : ''}.` : `You sealed ${sale.found.length} of ${sale.slips.length}. The rest are ringed in blue.`;
  show(
    `<div class="slip-card low"><div><h2>The candle is out</h2><p>${tally} It was <b>${f.name}</b>, who ${f.habit}.</p></div>
      <div class="row"><button class="big main" data-go="again">${long ? 'Light another' : 'Try again, new slips'}</button><button class="big" data-go="leave">Catalogue</button></div></div>`,
    'clear',
    { again: onAgain, leave: onLeave },
  );
}
