// The readable parts of a sale: lot plate, how many are left, what the next pin costs, the suspects and the ledger.
import { PROOF } from './sale.js';
import { HANGS } from './hangs.js';
import { LOTS } from './lots.js';
import { CONTENTS } from './catalogue.js';
import { FORGERS, forgerOf, paintPortrait } from './forgers.js';

const $ = (id) => document.getElementById(id);
const set = (el, text) => {
  if (el.textContent !== text) el.textContent = text;
};
const cards = new Map();
let shownLeft = null;
let cryEnds;

export function buildHud({ onAccuse }) {
  for (const f of FORGERS) {
    const b = document.createElement('button');
    b.className = 'suspect';
    b.dataset.kind = f.kind;
    const face = document.createElement('canvas');
    paintPortrait(face, f, 2);
    b.append(face);
    b.insertAdjacentHTML('beforeend', `<strong>${f.name}</strong><em></em><span class="pips">${'<i></i>'.repeat(5)}</span>`);
    b.addEventListener('click', () => onAccuse(f.kind));
    $('suspects').append(b);
    cards.set(f.kind, b);
  }
}

export function openHud(sale) {
  $('hud').hidden = false;
  shownLeft = null;
  const { scene, number, hang } = sale.lot;
  set($('lot-number'), { long: `Picture ${number}`, daily: 'Lot of the day' }[sale.mode] || `Lot ${number} of ${LOTS.length}`);
  set($('lot-hang'), HANGS[hang].name);
  $('lot-hang').hidden = hang === 'plain';
  set($('lot-title'), scene.title);
  $('lot-title').title = `after ${scene.by}`;
  $('contents').innerHTML = `<b>An Inch of Candle</b> ${CONTENTS}`;
  set($('hook').lastElementChild, sale.guilty.length > 1 ? 'name both forgers' : 'name the forger');
  recount(sale);
}

/** One empty seal for every slip on the canvas, and a drying one for each still to come. */
export function recount(sale) {
  shownLeft = null;
  $('seal-row').classList.toggle('many', sale.slips.length + sale.wet.length > 12);
  $('seal-row').innerHTML = sale.slips.map((_, i) => `<i>${i + 1}</i>`).join('') + sale.wet.map(() => '<i class="wet">?</i>').join('');
}

export function closeHud() {
  $('hud').hidden = true;
  $('cry').hidden = true;
}

/** The auctioneer calls something out: a banner over the suspects' shelf, gone in a few seconds. */
export function cry(headline, detail) {
  const el = $('cry');
  el.hidden = true;
  void el.offsetWidth;
  set(el.firstChild, headline);
  set(el.lastChild, detail);
  el.hidden = false;
  clearTimeout(cryEnds);
  cryEnds = setTimeout(() => (el.hidden = true), 3400);
}

const clockText = (s) => `${Math.floor(Math.ceil(s) / 60)}:${String(Math.ceil(s) % 60).padStart(2, '0')}`;

/** Bring every label in line with the sale. Cheap enough to call each frame. */
export function refreshHud(sale, { armed, loupe, hasty, errand }) {
  if (shownLeft !== sale.remaining) {
    const b = $('left-count');
    set(b, String(sale.remaining));
    b.classList.remove('pop');
    void b.offsetWidth;
    b.classList.add('pop');
    shownLeft = sale.remaining;
    set($('left-label'), sale.phase === 'verdict' ? 'who did it?' : 'still to find');
    set($('found-count'), sale.wet.length ? `${sale.found.length} found, ${sale.wet.length} wet` : `${sale.found.length} of ${sale.slips.length} found`);
    [...$('seal-row').children].forEach((el, i) => el.classList.toggle('on', i < sale.found.length));
  }
  set($('purse-sum'), String(sale.purse));
  set($('clock'), sale.mode === 'daylight' ? 'daylight' : clockText(sale.left));
  $('clock').classList.toggle('low', sale.mode !== 'daylight' && sale.left < 30);
  set($('stake'), stakeLine(sale));
  set($('moth-count'), '●'.repeat(sale.moths) + '○'.repeat(3 - sale.moths));
  $('btn-moth').disabled = !sale.moths || sale.phase !== 'hunt';
  $('btn-loupe').classList.toggle('on', loupe);
  set($('keen'), sale.keen ? `Keen eye ×${sale.keen}` : sale.misses.length ? 'Steady…' : 'Steady hand');
  refreshSuspects(sale, armed);
  const line = ledgerLine(sale, { armed, hasty, errand });
  if ($('ledger-line').innerHTML !== line) $('ledger-line').innerHTML = line;
}

/** What the candle is about to take, said under the clock. */
function stakeLine(sale) {
  if (sale.mode === 'daylight') return 'no time limit';
  if (sale.phase === 'out') return 'out';
  const s = sale.pinIn;
  return s === null ? 'no pins left' : `pin falls ${clockText(s)}`;
}

function refreshSuspects(sale, armed) {
  const tally = sale.evidence();
  const hands = sale.guilty.length;
  const most = Object.values(tally).sort((a, b) => b - a)[hands - 1]; // with two hands at work, the second most counts
  const leaders = Object.values(tally).filter((n) => n >= most).length;
  $('suspects').classList.toggle('verdict', sale.phase === 'verdict');
  for (const [kind, card] of cards) {
    const f = forgerOf(kind);
    card.classList.toggle('armed', armed === kind);
    card.classList.toggle('cleared', sale.cleared.has(kind));
    card.classList.toggle('guilty', sale.named.includes(kind));
    card.classList.toggle('leading', !sale.solved && !sale.named.includes(kind) && most > 1 && leaders === hands && tally[kind] >= most);
    set(card.querySelector('em'), armed === kind ? `Click again: +${sale.accusationPrize()}` : f.habit);
    [...card.querySelectorAll('.pips i')].forEach((el, i) => el.classList.toggle('on', i < tally[kind]));
  }
}

function ledgerLine(sale, { armed, hasty, errand }) {
  if (hasty && sale.found.length < PROOF) return '<b>No evidence yet.</b> Seal two slips before you accuse.';
  if (armed) return `Name <b>${forgerOf(armed).name}</b>? Right pays ${sale.accusationPrize()}; wrong burns 15 seconds.`;
  const [first] = sale.named;
  const half = first && !sale.solved;
  if (sale.phase === 'verdict') return `<b>Every slip is sealed.</b> ${half ? 'Who was the other hand?' : sale.guilty.length > 1 ? 'Now name both forgers.' : 'Now name the forger.'}`;
  if (sale.phase === 'sold') return '<b>Sold!</b>';
  if (sale.phase === 'out') return '<b>The candle is out.</b> Blue rings show what got away.';
  if (errand) return errand.exact ? 'The moth has <b>landed on a slip</b>.' : 'A moth is circling <b>near a slip</b>. Look there.';
  if (sale.keen > 1) return `Find another within 14 seconds for <b>${10 * Math.min(5, sale.keen + 1)}</b> guineas`;
  if (half) return `<b>${forgerOf(first).name}</b> was one of them. Who was the other?`;
  if (first) return `<b>${sale.named.map((k) => forgerOf(k).name).join(' and ')}</b> did it. Seal the rest!`;
  if (!sale.found.length) return 'Click a difference in either picture to seal it.';
  return `Name ${sale.guilty.length > 1 ? 'either' : 'the'} forger early for <b>${sale.accusationPrize()}</b> guineas`;
}

export function say(text) {
  set($('status'), text);
}
