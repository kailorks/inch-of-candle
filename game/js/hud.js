// The readable parts of a sale: lot plate, how many are left, the clock, the four suspects and the ledger.
import { PROOF } from './sale.js';
import { FORGERS, forgerOf, paintPortrait } from './forgers.js';

const $ = (id) => document.getElementById(id);
const set = (el, text) => {
  if (el.textContent !== text) el.textContent = text;
};
const cards = new Map();
let shownLeft = null;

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
  const { scene, number } = sale.lot;
  set($('lot-number'), sale.mode === 'long' ? `Picture ${number}` : `Lot ${number} of 6`);
  set($('lot-title'), scene.title);
  set($('lot-artist'), `after ${scene.by}`);
  $('seal-row').innerHTML = sale.slips.map((_, i) => `<i>${i + 1}</i>`).join('');
}

export const closeHud = () => ($('hud').hidden = true);

const clockText = (s) => `${Math.floor(Math.ceil(s) / 60)}:${String(Math.ceil(s) % 60).padStart(2, '0')}`;

/** Bring every label in line with the sale. Cheap enough to call each frame. */
export function refreshHud(sale, { armed, loupe, hasty, errand }) {
  if (shownLeft !== sale.remaining) {
    const b = $('left-count');
    set(b, String(sale.remaining));
    b.classList.remove('pop');
    void b.offsetWidth;
    if (shownLeft !== null) b.classList.add('pop');
    shownLeft = sale.remaining;
    set($('found-count'), `${sale.found.length} of ${sale.slips.length} found`);
    [...$('seal-row').children].forEach((el, i) => el.classList.toggle('on', i < sale.found.length));
  }
  set($('purse-sum'), String(sale.purse));
  set($('clock'), sale.mode === 'daylight' ? 'daylight' : clockText(sale.left));
  $('clock').classList.toggle('low', sale.mode !== 'daylight' && sale.left < 30);
  set($('moth-count'), '●'.repeat(sale.moths) + '○'.repeat(3 - sale.moths));
  $('btn-moth').disabled = !sale.moths || sale.phase !== 'hunt';
  $('btn-loupe').classList.toggle('on', loupe);
  set($('keen'), sale.keen ? `Keen eye ×${sale.keen}` : sale.misses.length ? 'Steady now…' : 'Steady hand');
  refreshSuspects(sale, armed);
  const line = ledgerLine(sale, { armed, hasty, errand });
  if ($('ledger-line').innerHTML !== line) $('ledger-line').innerHTML = line;
}

function refreshSuspects(sale, armed) {
  const tally = sale.evidence();
  const most = Math.max(...Object.values(tally));
  const leaders = Object.values(tally).filter((n) => n === most).length;
  $('suspects').classList.toggle('verdict', sale.phase === 'verdict');
  for (const [kind, card] of cards) {
    const f = forgerOf(kind);
    card.classList.toggle('armed', armed === kind);
    card.classList.toggle('cleared', sale.cleared.has(kind));
    card.classList.toggle('guilty', sale.named === kind);
    card.classList.toggle('leading', !sale.named && most > 1 && leaders === 1 && tally[kind] === most);
    set(card.querySelector('em'), armed === kind ? `Click again: +${sale.accusationPrize()}` : f.habit);
    [...card.querySelectorAll('.pips i')].forEach((el, i) => el.classList.toggle('on', i < tally[kind]));
  }
}

function ledgerLine(sale, { armed, hasty, errand }) {
  if (hasty && sale.found.length < PROOF) return '<b>No evidence yet.</b> Seal two slips before you accuse.';
  if (armed) return `Name <b>${forgerOf(armed).name}</b>? Right pays ${sale.accusationPrize()}; wrong burns 15 seconds.`;
  if (sale.phase === 'verdict') return '<b>Every slip is sealed.</b> Now name the forger below left.';
  if (sale.phase === 'sold') return '<b>Sold!</b>';
  if (sale.phase === 'out') return '<b>The candle is out.</b> Blue rings show what got away.';
  if (errand) return errand.exact ? 'The moth has <b>landed on a slip</b>.' : 'A moth is circling <b>near a slip</b>. Look there.';
  if (sale.keen > 1) return `Find another within 14 seconds for <b>${10 * Math.min(5, sale.keen + 1)}</b> guineas`;
  if (sale.named) return `<b>${forgerOf(sale.named).name}</b> did it. Seal the rest!`;
  if (!sale.found.length) return 'Click a difference in either picture to seal it.';
  return `Name the forger early for <b>${sale.accusationPrize()}</b> guineas`;
}

export function say(text) {
  set($('status'), text);
}
