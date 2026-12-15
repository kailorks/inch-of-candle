// Plays An Inch of Candle in headless Chrome with real mouse and key events and checks what the sale did.
// Usage: node tools/playtest.mjs [folder for pictures of each stage]
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { openGame, sleep } from './browser.mjs';

const folder = process.argv[2];
if (folder) mkdirSync(folder, { recursive: true });
const results = [];
const check = (name, ok, note = '') => {
  results.push(ok);
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${note ? `  (${note})` : ''}`);
};

const g = await openGame('?fresh');
const snap = (name) => folder && g.shoot(join(folder, `${name}.jpg`));
const sale = () => g.evaluate(`(() => { const s = inchOfCandle.sale; return s && { phase: s.phase, left: s.left, found: s.found.length, total: s.slips.length, misses: s.misses.length, purse: s.purse, keen: s.keen, moths: s.moths, named: s.named, guilty: s.guilty, seconds: s.seconds, mode: s.mode, number: s.lot.number, cleared: s.cleared.size, kinds: s.evidence(), hidden: s.hidden().map((h) => ({ id: h.id, ...h.region })) }; })()`);
const text = (sel) => g.evaluate(`document.querySelector(${JSON.stringify(sel)})?.textContent ?? ''`);
const clickOn = async (sel) => {
  const p = await g.evaluate(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  await g.click(...p);
};
const at = (panel, p) => [panel ? 1280 - 25 - 540 + p.x * 0.9 : 25 + p.x * 0.9, 79 + p.y * 0.9];
const KINDS = ['taken', 'added', 'dyed', 'turned'];
const sealAll = async () => {
  for (let s = await sale(); s.hidden.length; s = await sale()) {
    const before = s.hidden.length;
    await g.click(...at(s.found % 2, s.hidden[0]));
    if ((await sale()).hidden.length >= before) throw new Error(`could not seal ${s.hidden[0].id}`);
  }
};
const accuse = async (kind) => {
  await clickOn(`.suspect[data-kind="${kind}"]`);
  await clickOn(`.suspect[data-kind="${kind}"]`);
};
/** A spot in the picture with no slip near it. */
const bareSpot = (s) => {
  for (let y = 600; y > 40; y -= 20) for (let x = 40; x < 560; x += 20) if (s.hidden.every((h) => Math.hypot(h.x - x, h.y - y) > Math.max(h.rx, h.ry) + 40)) return { x, y };
};

check('the catalogue opens', (await text('#page h1')) === 'An Inch of Candle');
await clickOn('[data-go="help"]');
check('house rules open', (await text('h2')) === 'House rules');
await snap('help');
await clickOn('[data-go="back"]');

// Lot 1 by mouse
await clickOn('.big.main');
let s = await sale();
check('lot 1 opens with six slips', s.total === 6 && s.phase === 'hunt');
check('the board shows how many are left', (await text('#left-count')) === '6');
await accuse(s.guilty);
check('nobody is accused without evidence', !(await sale()).named && (await text('#ledger-line')).includes('No evidence'));
await g.click(...at(0, s.hidden[0]));
let t = await sale();
check('a click on a slip seals it', t.found === 1 && t.purse === 10);
await g.click(...at(1, t.hidden[0]));
t = await sale();
check('the other picture works too, and a quick find pays more', t.found === 2 && t.purse === 30 && t.keen === 2);
check('the count falls with each find', (await text('#left-count')) === '4');
const left = t.left;
await g.click(...at(0, bareSpot(t)));
t = await sale();
check('a wrong press burns seven seconds and ends the streak', t.misses === 1 && left - t.left > 6.9 && t.keen === 0);
await g.click(...at(0, bareSpot(t)));
await snap('miss');

// Moth, loupe, pause
await g.key('KeyH', 'h');
await sleep(1600);
t = await sale();
check('H sends a moth', t.moths === 2);
await snap('moth');
await g.mouse('mouseMoved', ...at(0, { x: 300, y: 300 }), 'none');
await g.key('KeyL', 'l');
await sleep(120);
check('L lifts the loupe', await g.evaluate('inchOfCandle.loupe'));
await g.key('KeyL', 'l');
await g.key('KeyP', 'p');
const held = (await sale()).left;
await sleep(600);
check('P stops the clock and covers the pictures', (await sale()).left === held && (await text('h2')).includes('paused'));
await snap('pause');
await g.key('KeyP', 'p');
await sleep(300);
check('P lights it again', (await sale()).left < held);

// Accusations and the hammer
t = await sale();
const innocent = KINDS.find((k) => k !== t.guilty);
await accuse(innocent);
let u = await sale();
check('a wrong name costs fifteen seconds and clears that suspect', u.cleared === 1 && t.left - u.left > 14.9);
await accuse(t.guilty);
u = await sale();
check('the right name pays', u.named === t.guilty && u.purse > t.purse);
await sealAll();
check('sealing the last slip sells the lot', (await sale()).phase === 'sold');
await snap('sold');
await sleep(1400);
check('the hammer card opens', (await text('h2')) === 'Sold!');
await snap('hammer');

// Lot 2 by keyboard alone: steer the eyeglass onto a slip, then name the forger last
await clickOn('[data-go="next"]');
s = await sale();
check('lot 2 follows', s.number === 2 && s.total === 7);
const goal = s.hidden[0];
await g.mouse('mouseMoved', ...at(0, { x: 300, y: 320 }), 'none');
for (const [code, d] of [[goal.x > 300 ? 'ArrowRight' : 'ArrowLeft', Math.abs(goal.x - 300)], [goal.y > 320 ? 'ArrowDown' : 'ArrowUp', Math.abs(goal.y - 320)]]) {
  const down = (type) => g.send('Input.dispatchKeyEvent', { type, code, key: code, windowsVirtualKeyCode: { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[code] });
  await down('keyDown');
  for (let i = 0; i < 200 && d > 2; i++) {
    await sleep(8);
    const spot = await g.evaluate(`(() => { const el = inchOfCandle.input.spot; return el; })()`);
    if (code === 'ArrowRight' ? spot.x >= goal.x - 4 : code === 'ArrowLeft' ? spot.x <= goal.x + 4 : code === 'ArrowDown' ? spot.y >= goal.y - 4 : spot.y <= goal.y + 4) break;
  }
  await down('keyUp');
}
await g.key('Space', ' ');
check('arrows and Space seal a slip', (await sale()).found === 1);
await sealAll();
t = await sale();
check('with every slip sealed the sale waits for a name', t.phase === 'verdict');
await snap('verdict');
const digit = KINDS.indexOf(t.guilty) + 1;
await g.key(`Digit${digit}`, String(digit));
await g.key(`Digit${digit}`, String(digit));
check('number keys accuse', (await sale()).phase === 'sold');
await sleep(1300);
await clickOn('[data-go="leave"]');
check('the catalogue takes the last pictures down', await g.evaluate(`getComputedStyle(document.getElementById('picture-left')).display === 'none'`));
check('the catalogue remembers both lots', (await g.evaluate(`document.querySelectorAll('.lot-card .pins').length`)) === 2);
await snap('catalogue');

// The candle goes out
await clickOn('.big.main');
await g.evaluate('void (inchOfCandle.sale.left = 0.4)');
await sleep(900);
check('the candle can go out', (await sale()).phase === 'out' && (await text('h2')) === 'The candle is out');
check('its card hides none of the pictures', await g.evaluate(`document.querySelector('.slip-card').getBoundingClientRect().top >= document.getElementById('picture-left').getBoundingClientRect().bottom`));
await snap('out');
await clickOn('[data-go="leave"]');

// The Long Candle carries its flame and its purse over
await clickOn('[data-go="long"]');
t = await sale();
check('the Long Candle starts at picture 1', t.mode === 'long' && t.number === 1);
await sealAll();
await accuse((await sale()).guilty);
t = await sale();
await sleep(1300);
await clickOn('[data-go="next"]');
u = await sale();
check('the next picture keeps the same flame', u.number === 2 && Math.abs(u.left - t.left) < 2 && u.purse >= t.purse);
await g.key('KeyP', 'p');
await clickOn('[data-go="leave"]');

// Daylight has no clock
await clickOn('[data-go="daylight"]');
await clickOn('.big.main');
t = await sale();
await g.click(...at(0, bareSpot(t)));
await sleep(500);
u = await sale();
check('daylight never burns down', u.mode === 'daylight' && u.left === t.left);
await snap('daylight');

// A small window
await g.send('Emulation.setDeviceMetricsOverride', { width: 900, height: 700, deviceScaleFactor: 1, mobile: false });
await sleep(500);
const box = await g.evaluate(`(() => { const r = document.getElementById('stage').getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom].map(Math.round); })()`);
check('the stage fits a small window', box[0] >= 0 && box[1] <= 901 && box[2] >= 0 && box[3] <= 701, box.join(' '));
await snap('small');

check('no page errors', !g.errors.length, g.errors[0]);
const asked = await g.evaluate(`performance.getEntriesByType('resource').map((r) => r.name).filter((n) => !n.startsWith(location.origin))`);
check('nothing is fetched from outside', !asked.length, asked[0]);
await g.close();
const failed = results.filter((ok) => !ok).length;
console.log(`${results.length - failed} of ${results.length} checks passed`);
process.exit(failed ? 1 : 0);
