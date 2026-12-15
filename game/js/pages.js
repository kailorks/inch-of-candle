// The pages that cover a sale: how one is shown and taken away, the house rules and the pause card.
import { HANGS, TWISTS } from './hangs.js';

const page = document.getElementById('page');

/** Put a page up. `actions` maps each data-go name to what its buttons do. */
export function show(html, cls, actions = {}) {
  page.hidden = false;
  page.className = cls;
  page.innerHTML = html;
  wire(page, actions);
  page.querySelector('.main')?.focus({ preventScroll: true });
  return page;
}

function wire(root, actions) {
  for (const [name, fn] of Object.entries(actions)) root.querySelectorAll(`[data-go="${name}"]`).forEach((b) => b.addEventListener('click', () => fn(b.dataset)));
}

export function hidePage() {
  page.hidden = true;
  page.innerHTML = '';
}

/** Lay a card over the page that is up, and take it away again with Back. */
export function veil(html) {
  const el = document.createElement('div');
  el.className = 'veil';
  el.innerHTML = html;
  page.append(el);
  wire(el, { back: () => el.remove() });
  el.querySelector('.main').focus({ preventScroll: true });
  return el;
}

export const clockText = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function showHelp() {
  veil(`<div class="slip-card wide"><h2>House rules</h2>
    <div class="columns"><ul>
      <li><kbd>Click</kbd> a difference in either picture to seal it</li>
      <li><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> move the eyeglass, <kbd>Space</kbd> seals</li>
      <li><kbd>L</kbd> or hold the right button: a loupe over both</li>
      <li><kbd>H</kbd> a moth circles near a slip, which then pays only 10</li>
      <li><kbd>1</kbd>–<kbd>4</kbd> accuse a suspect (press twice)</li>
      <li><kbd>P</kbd> pause &nbsp; <kbd>M</kbd> sound</li>
    </ul><ul>
      <li><b>A wrong press</b> burns 7 seconds, a wrong name 15</li>
      <li><b>Keen eye:</b> finds within 14 seconds pay up to ×5</li>
      <li><b>Three pins</b> stand in the wax: each left pays 25</li>
      ${TWISTS.map((t) => `<li><b>${HANGS[t].name}:</b> ${HANGS[t].rule}</li>`).join('')}
    </ul></div>
    <div class="row"><button class="big main" data-go="back">Back</button></div></div>`);
}

export function showPause({ onResume, onLeave }) {
  show(
    `<div class="slip-card"><h2>The sale is paused</h2><p>The pictures are covered until you come back.</p>
      <div class="row"><button class="big main" data-go="resume">Resume</button><button class="big" data-go="leave">Back to the catalogue</button></div></div>`,
    'dim',
    { resume: onResume, leave: onLeave },
  );
}
