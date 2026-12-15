// Fairness audit: paints every picture with every slip on its own in headless Chrome and measures what changed.
// Fails if a slip changes too little to see, is bigger than a fair target, or if a lot cannot be forged at full count.
// Usage: node tools/slipcheck.mjs [--all]
import { openGame } from './browser.mjs';

const { evaluate, close, errors } = await openGame('?fresh');
const report = await evaluate(`(async () => {
  const { LOTS } = await import('./js/lots.js');
  const { measureSlip, forge, seeded } = await import('./js/forgery.js');
  const t0 = performance.now();
  const rows = LOTS.flatMap((l) => l.scene.slips.map((s) => ({ scene: l.scene.id, id: s.id, kind: s.kind, tier: s.tier, ...measureSlip(l.scene, s.id) })));
  const ms = performance.now() - t0;
  const short = [];
  for (const l of LOTS) for (let seed = 1; seed <= 150; seed++) {
    const f = forge(l.scene, l, seeded(seed));
    const count = (kinds) => kinds.map((k) => f.slips.filter((s) => s.kind === k).length);
    const n = Math.min(...count(f.guilty));
    const rival = Math.max(...count(['taken', 'added', 'dyed', 'turned'].filter((k) => !f.guilty.includes(k))));
    if (f.slips.length < l.count || n <= rival) short.push(l.scene.id + ' seed ' + seed + ': ' + f.slips.length + '/' + l.count + ', guilty ' + n + ' v ' + rival);
  }
  return { rows, ms, short, drawn: LOTS.length * 150 };
})()`);

let bad = 0;
for (const r of report.rows) {
  const faint = r.changed < 90;
  const huge = r.rx > 95 || r.ry > 95;
  if (faint || huge) bad++;
  if (faint || huge || process.argv.includes('--all')) console.log(`${faint ? 'FAINT' : huge ? 'HUGE ' : 'ok   '} ${r.scene}/${r.id}  ${r.kind} tier ${r.tier}  changed ${r.changed}  at ${Math.round(r.x)},${Math.round(r.y)}  size ${Math.round(r.rx * 2)}x${Math.round(r.ry * 2)}`);
}
console.log(`${report.rows.length} slips measured in ${Math.round(report.ms)} ms, ${bad} to look at`);
console.log(`${report.drawn} forgeries drawn, ${report.short.length} short or ambiguous`);
report.short.slice(0, 12).forEach((s) => console.log('  ' + s));
if (errors.length) console.log('page errors:', errors);
await close();
process.exitCode = bad || report.short.length || errors.length ? 1 : 0;
