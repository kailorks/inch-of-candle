// How a sale ends: the bill of sale with the forger in the dock, or a candle gone out.
import { forgerOf, paintPortrait } from './forgers.js';
import { PIN_PAY } from './sale.js';
import { show, clockText } from './pages.js';

const both = (kinds, tell) => kinds.map((k) => tell(forgerOf(k))).join(' and ');

/** Sold: who did it, every slip sealed, and what it all came to. */
export function showHammer(sale, result, { best, hasNext, onNext, onAgain, onLeave }) {
  const pair = sale.guilty.length > 1;
  const timed = sale.mode !== 'daylight';
  const finds = result.earned - result.bonus - sale.namedFor;
  const lines = [
    [`${sale.slips.length} slips sealed in ${clockText(result.time)}, keenest eye ×${result.keen}`, finds],
    [`${pair ? 'Both named' : 'Forger named'} with ${sale.namedWith ? `${sale.namedWith} still hidden` : 'every slip sealed'}`, sale.namedFor],
    timed && [`Pins still standing: ${result.pins} of 3`, result.pins * PIN_PAY],
    [result.misses ? `${result.misses} wrong press${result.misses > 1 ? 'es' : ''}` : 'Not one wrong press', result.misses ? 0 : 20],
  ].filter(Boolean);
  const root = show(
    `<div class="bill"><h2>Sold! ${pair ? both(sale.guilty, (f) => f.name.split(' ')[1]) : forgerOf(sale.guilty[0]).name} did it.</h2>
      <figure class="${pair ? 'pair' : ''}">${sale.guilty.map(() => '<canvas></canvas>').join('')}<strong>Guilty</strong><figcaption>${sale.guilty.map((k) => `${forgerOf(k).name} ${forgerOf(k).habit}.`).join('<br>')}<br>The <b>${sale.forgedSide ? 'right' : 'left'}</b> picture was the forgery.</figcaption></figure>
      <ol style="--rows:${Math.ceil(sale.found.length / 2)}">${sale.found.map((s) => `<li class="${sale.guilty.includes(s.kind) ? 'tell' : ''}"><b>${forgerOf(s.kind).verb}</b> ${s.name}</li>`).join('')}</ol>
      <dl>${lines.map(([what, pay]) => `<dt>${what}</dt><dd>+${pay}</dd>`).join('')}</dl>
      <div class="total"><b>${result.earned}</b> guineas${best ? '<small>a new best</small>' : ''}</div>
      <div class="row">${hasNext ? `<button class="big main" data-go="next">${sale.mode === 'long' ? 'Next picture' : 'Next lot'}</button>` : ''}
        ${sale.mode === 'long' ? '' : `<button class="big" data-go="again">${sale.mode === 'daily' ? 'Same slips again' : 'Again, new slips'}</button>`}
        <button class="big${hasNext ? '' : ' main'}" data-go="leave">Catalogue</button></div></div>`,
    'dim',
    { next: onNext, again: onAgain, leave: onLeave },
  );
  root.querySelectorAll('canvas').forEach((c, i) => paintPortrait(c, forgerOf(sale.guilty[i]), 4.4));
}

/** The candle is out: the pictures stay in view with the missed slips ringed, and the card sits low. */
export function showOut(sale, { longBest, onAgain, onLeave }) {
  const long = sale.mode === 'long';
  const tally = long ? `Your candle lit <b>${sale.lot.number - 1}</b> pictures and <b>${sale.slipsSoFar + sale.found.length}</b> slips${longBest ? ', a new best' : ''}.` : `You sealed ${sale.found.length} of ${sale.slips.length}. The rest are ringed in blue.`;
  show(
    `<div class="slip-card low"><div><h2>The candle is out</h2><p>${tally} It was ${both(sale.guilty, (f) => `<b>${f.name}</b>, who ${f.habit}`)}.</p></div>
      <div class="row"><button class="big main" data-go="again">${long ? 'Light another' : sale.mode === 'daily' ? 'Try again' : 'Try again, new slips'}</button><button class="big" data-go="leave">Catalogue</button></div></div>`,
    'clear',
    { again: onAgain, leave: onLeave },
  );
}
