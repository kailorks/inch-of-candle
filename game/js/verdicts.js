// How a sale ends: the bill of sale with the forger in the dock, or a candle gone out.
import { forgerOf, paintPortrait } from './forgers.js';
import { PIN_PAY } from './sale.js';
import { show, clockText } from './pages.js';

/** Sold: who did it, every slip sealed, and what it all came to. */
export function showHammer(sale, result, { best, hasNext, onNext, onAgain, onLeave }) {
  const f = forgerOf(sale.guilty);
  const timed = sale.mode !== 'daylight';
  const finds = result.earned - result.bonus - sale.namedFor;
  const lines = [
    [`${sale.slips.length} slips sealed in ${clockText(result.time)}, keenest eye ×${result.keen}`, finds],
    [`Forger named with ${sale.namedWith ? `${sale.namedWith} still hidden` : 'every slip sealed'}`, sale.namedFor],
    timed && [`Pins still standing: ${result.pins} of 3`, result.pins * PIN_PAY],
    [result.misses ? `${result.misses} wrong press${result.misses > 1 ? 'es' : ''}` : 'Not one wrong press', result.misses ? 0 : 20],
  ].filter(Boolean);
  const root = show(
    `<div class="bill"><h2>Sold! ${f.name} did it.</h2>
      <figure><canvas></canvas><strong>Guilty</strong><figcaption>${f.name} ${f.habit}.<br>The <b>${sale.forgedSide ? 'right' : 'left'}</b> picture was the forgery.</figcaption></figure>
      <ol style="--rows:${Math.ceil(sale.found.length / 2)}">${sale.found.map((s) => `<li class="${s.kind === sale.guilty ? 'tell' : ''}"><b>${forgerOf(s.kind).verb}</b> ${s.name}</li>`).join('')}</ol>
      <dl>${lines.map(([what, pay]) => `<dt>${what}</dt><dd>+${pay}</dd>`).join('')}</dl>
      <div class="total"><b>${result.earned}</b> guineas${best ? '<small>a new best</small>' : ''}</div>
      <div class="row">${hasNext ? `<button class="big main" data-go="next">${sale.mode === 'long' ? 'Next picture' : 'Next lot'}</button>` : ''}
        ${sale.mode === 'long' ? '' : `<button class="big" data-go="again">${sale.mode === 'daily' ? 'Same slips again' : 'Again, new slips'}</button>`}
        <button class="big${hasNext ? '' : ' main'}" data-go="leave">Catalogue</button></div></div>`,
    'dim',
    { next: onNext, again: onAgain, leave: onLeave },
  );
  paintPortrait(root.querySelector('canvas'), f, 4.4);
}

/** The candle is out: the pictures stay in view with the missed slips ringed, and the card sits low. */
export function showOut(sale, { longBest, onAgain, onLeave }) {
  const f = forgerOf(sale.guilty);
  const long = sale.mode === 'long';
  const tally = long ? `Your candle lit <b>${sale.lot.number - 1}</b> pictures and <b>${sale.slipsSoFar + sale.found.length}</b> slips${longBest ? ', a new best' : ''}.` : `You sealed ${sale.found.length} of ${sale.slips.length}. The rest are ringed in blue.`;
  show(
    `<div class="slip-card low"><div><h2>The candle is out</h2><p>${tally} It was <b>${f.name}</b>, who ${f.habit}.</p></div>
      <div class="row"><button class="big main" data-go="again">${long ? 'Light another' : sale.mode === 'daily' ? 'Try again' : 'Try again, new slips'}</button><button class="big" data-go="leave">Catalogue</button></div></div>`,
    'clear',
    { again: onAgain, leave: onLeave },
  );
}
