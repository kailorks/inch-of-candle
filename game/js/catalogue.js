// The catalogue wall: every lot in its frame, the lot of the day, and the casebook of everything found so far.
import { LOTS, TOTAL_SLIPS } from './lots.js';
import { HANGS, TWISTS } from './hangs.js';
import { FORGERS, paintPortrait } from './forgers.js';
import { dailyLot, runOfDays } from './daily.js';
import { paintPicture, PIC_W, PIC_H } from './painter.js';
import { record } from './save.js';
import { show, showHelp, veil } from './pages.js';

const W = 118;
const H = Math.round((W * PIC_H) / PIC_W);

/** Three rows of eight frames along the wall. */
export const HALL_FRAMES = LOTS.map((_, i) => ({ x: 42 + (i % 8) * 154, y: 140 + Math.floor(i / 8) * 167, w: W, h: H }));

/** One line that says how much there is to find. */
export const CONTENTS = `${LOTS.length} pictures · ${TOTAL_SLIPS} slips · ${FORGERS.length} forgers · ${TWISTS.length + 1} ways to hang a lot`;

const pinRow = (n) => '●'.repeat(n) + '○'.repeat(3 - n);
const knownOf = (id) => record.known[id]?.length || 0;
const knownInAll = () => LOTS.reduce((n, l) => n + knownOf(l.scene.id), 0);

export function showCatalogue({ onLot, onDaily, onLong, onDaylight, daylight, scale }) {
  const next = LOTS.findIndex((l) => !record.lots[l.scene.id]);
  const start = next < 0 ? 0 : next;
  const today = dailyLot();
  const run = runOfDays(record.daily, today.day);
  const sold = record.daily.last === today.day;
  const root = show(
    `<div class="masthead"><h1>An Inch of Candle</h1>
      <p>One of each pair is a forgery. Seal every slip before the flame dies, then name the forger.</p></div>
    ${LOTS.map((l, i) => lotCard(l, i, i === start)).join('')}
    <div class="doors">
      <button class="big main" data-go="lot" data-i="${start}">Open the sale<small>Lot ${start + 1} of ${LOTS.length}</small></button>
      <button class="big" data-go="daily">Lot of the day<small>${today.label}${sold ? ': sold' : ''}${run > 1 ? ` · ${run} in a row` : ''}</small></button>
      <button class="big" data-go="long">The Long Candle<small>${record.long.slips ? `best: ${record.long.slips} slips` : 'one flame, no end'}</small></button>
      <button class="big" data-go="casebook">Casebook<small>${knownInAll()} of ${TOTAL_SLIPS} slips known</small></button>
      <button class="big" data-go="daylight">${daylight ? 'By daylight' : 'By candle'}<small>${daylight ? 'no time limit' : 'timed: click for none'}</small></button>
      <button class="big" data-go="help">House rules<small>and keys</small></button>
    </div>
    <p class="skirting">${CONTENTS}</p>`,
    'clear',
    { lot: (d) => onLot(Number(d.i)), daily: onDaily, long: onLong, daylight: onDaylight, help: showHelp, casebook: showCasebook },
  );
  root.querySelectorAll('.lot-card canvas').forEach((c, i) => c.replaceWith(thumbnail(LOTS[i].scene, scale)));
}

const thumbnails = new Map();

/** A lot's picture at catalogue size, painted once and kept until the window changes size. */
function thumbnail(scene, scale) {
  const kept = thumbnails.get(scene.id);
  if (kept?.scale === scale) return kept.canvas;
  const canvas = paintPicture(document.createElement('canvas'), scene, [], ((W * scale) / PIC_W) * 1.15);
  thumbnails.set(scene.id, { canvas, scale });
  return canvas;
}

function lotCard({ scene, hang, count }, i, isNext) {
  const best = record.lots[scene.id];
  const f = HALL_FRAMES[i];
  const note = best ? `<span class="pins">${pinRow(best.pins)}</span> ${best.guineas} gn` : `${count} slips to find`;
  const flag = hang === 'plain' ? '' : `<b class="hang-flag">${HANGS[hang].name}</b>`;
  return `<button class="lot-card${isNext ? ' next' : ''}" data-go="lot" data-i="${i}" style="left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px"
    aria-label="Lot ${i + 1}, ${scene.title}, ${HANGS[hang].name}"><canvas></canvas><b class="lot-no">${i + 1}</b>${flag}<span class="tag"><b style="font-size:${Math.min(13, 256 / scene.title.length)}px">${scene.title}</b><small>${note}</small></span></button>`;
}

/** Every slip in the house as a wax dot: filled once found, with its name on hover. */
function showCasebook() {
  const rows = LOTS.map(({ scene }) => {
    const known = new Set(record.known[scene.id]);
    const dot = (s) => `<i class="${known.has(s.id) ? 'on' : ''}" title="${known.has(s.id) ? s.name : 'not found yet'}"></i>`;
    const dots = FORGERS.map((f) => `<span style="--ink-of:${f.colour}">${scene.slips.filter((s) => s.kind === f.kind).map(dot).join('')}</span>`).join('');
    return `<li><b>${scene.title}</b>${dots}<em>${known.size}/${scene.slips.length}</em></li>`;
  }).join('');
  const el = veil(`<div class="slip-card casebook"><h2>The casebook</h2>
    <p>${knownInAll()} of ${TOTAL_SLIPS} slips known. Every sale hangs a fresh set, so a lot is never the same twice.</p>
    <div class="rogues">${FORGERS.map((f) => `<div style="--ink-of:${f.colour}"><canvas></canvas><b>${f.name}</b><small>caught ${record.caught[f.kind] || 0}×</small></div>`).join('')}</div>
    <ol>${rows}</ol>
    <div class="row"><button class="big main" data-go="back">Back</button></div></div>`);
  el.querySelectorAll('canvas').forEach((c, i) => paintPortrait(c, FORGERS[i], 1.2));
}
