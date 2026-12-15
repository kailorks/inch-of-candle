// The rules of one lot, with no drawing and no DOM: finds, misses, the burning candle, its pins, streaks,
// the wet paint, the moths and the accusation. main.js feeds it clicks and time; it answers with events.

export const PINS = [0.5, 0.28, 0.1]; // where the three pins sit, as a share of the whole candle
export const STREAK_WINDOW = 14; // seconds between finds that keep a keen eye going
export const MISS_BURN = 7;
export const WRONG_NAME_BURN = 15;
export const PROOF = 2; // slips to seal before anyone may be accused
export const PIN_PAY = 25;
export const WET_EVERY = 15; // seconds between the slips of a forger who is still painting
const MAX_KEEN = 5;

export class Sale {
  /**
   * lot: catalogue entry · slips: [{id, kind, name, region}] · guilty: the forger kinds at work, one or two · seconds: full candle
   * wet: slips the forger has yet to paint · mode: 'season' | 'daily' | 'long' | 'daylight' · left: seconds already left on the candle (the long candle carries over)
   */
  constructor({ lot, slips, wet = [], guilty, seconds, mode = 'season', left = seconds, purse = 0, forgedSide = 1 }) {
    Object.assign(this, { lot, slips, wet, guilty, seconds, mode, left, purse, forgedSide });
    this.found = [];
    this.misses = [];
    this.phase = 'hunt'; // hunt → verdict → sold, or hunt → out
    this.time = 0;
    this.nextWet = WET_EVERY;
    this.keen = 0;
    this.bestKeen = 0;
    this.lastFind = -99;
    this.moths = 3;
    this.hinted = new Map(); // slip id → times the moth has shown it
    this.cleared = new Set(); // suspects wrongly named
    this.named = []; // forgers rightly named so far
    this.namedFor = 0;
    this.earned = 0;
  }

  get remaining() {
    return this.slips.length - this.found.length;
  }

  /** Has every guilty hand been named? */
  get solved() {
    return this.named.length === this.guilty.length;
  }

  get share() {
    return Math.max(0, this.left / this.seconds);
  }

  get pinsLeft() {
    return this.mode === 'daylight' ? 0 : PINS.filter((p) => this.share > p).length;
  }

  /** Seconds until the next pin drops, or null when none is standing. */
  get pinIn() {
    const next = this.mode === 'daylight' ? undefined : PINS.find((p) => this.share > p);
    return next === undefined ? null : (this.share - next) * this.seconds;
  }

  hidden() {
    return this.slips.filter((s) => !this.found.includes(s));
  }

  /** How many finds so far point at each kind of forger. */
  evidence() {
    const tally = { taken: 0, added: 0, dyed: 0, turned: 0 };
    for (const s of this.found) tally[s.kind]++;
    return tally;
  }

  pay(guineas) {
    this.earned += guineas;
    this.purse += guineas;
  }

  /** A press of the seal at picture coordinates x,y (either picture: they share one set of coordinates). */
  stamp(x, y) {
    if (this.phase !== 'hunt') return { type: 'idle' };
    const near = (s) => reach(s.region, x, y);
    const hit = this.hidden().filter((s) => near(s) <= 1).sort((a, b) => near(a) - near(b))[0];
    if (hit) return this.find(hit);
    if (this.found.some((s) => near(s) <= 1)) return { type: 'again' };
    this.keen = 0;
    const miss = { x, y };
    this.misses.push(miss);
    this.burn(MISS_BURN);
    return { type: 'miss', miss, burnt: this.mode === 'daylight' ? 0 : MISS_BURN };
  }

  find(slip) {
    this.keen = this.time - this.lastFind <= STREAK_WINDOW ? Math.min(MAX_KEEN, this.keen + 1) : 1;
    this.bestKeen = Math.max(this.bestKeen, this.keen);
    this.lastFind = this.time;
    this.found.push(slip);
    slip.paid = this.hinted.has(slip.id) ? 10 : 10 * this.keen; // no bonus for what a moth pointed out
    this.pay(slip.paid);
    if (this.mode === 'long') this.left = Math.min(this.seconds, this.left + 6);
    const done = !this.remaining && !this.wet.length;
    if (done) this.phase = this.solved ? 'sold' : 'verdict';
    else if (!this.remaining) this.nextWet = Math.min(this.nextWet, this.time + 1.2);
    return { type: 'find', slip, keen: this.keen, number: this.found.length, last: done };
  }

  /** Name the forger. Early and right pays more; wrong burns the candle and clears that suspect. */
  accuse(kind) {
    if (this.solved || this.named.includes(kind) || this.cleared.has(kind) || !['hunt', 'verdict'].includes(this.phase)) return { type: 'idle' };
    if (this.found.length < PROOF) return { type: 'tooSoon' };
    if (!this.guilty.includes(kind)) {
      this.cleared.add(kind);
      this.keen = 0;
      this.burn(WRONG_NAME_BURN);
      return { type: 'wrongName', kind };
    }
    const pay = this.accusationPrize();
    this.named.push(kind);
    this.namedFor += pay;
    this.namedWith = this.remaining + this.wet.length;
    this.pay(pay);
    if (this.mode === 'long') this.left = Math.min(this.seconds, this.left + 12);
    if (this.phase === 'verdict' && this.solved) this.phase = 'sold';
    return { type: 'rightName', kind, pay };
  }

  accusationPrize() {
    return Math.max(5, 20 + (this.remaining + this.wet.length) * 12 - this.cleared.size * 15);
  }

  /** Send a moth. It circles near a hidden slip; asked again about the same slip, it settles right on it. */
  callMoth(pick = Math.random) {
    if (this.phase !== 'hunt' || this.moths < 1 || !this.remaining) return null;
    this.moths--;
    const pool = this.hidden();
    const again = pool.find((s) => this.hinted.has(s.id));
    const slip = again || pool[Math.floor(pick() * pool.length)];
    const times = (this.hinted.get(slip.id) || 0) + 1;
    this.hinted.set(slip.id, times);
    return { slip, exact: times > 1 };
  }

  burn(seconds) {
    if (this.mode === 'daylight') return;
    const stub = this.phase === 'verdict' ? 5 : 0; // once every slip is sealed the flame cannot be blown out
    this.left = Math.max(stub, this.left - seconds);
  }

  /** The forger lays down one more slip. */
  paintNext() {
    const slip = this.wet.shift();
    this.slips.push(slip);
    this.nextWet = this.time + WET_EVERY;
    return { type: 'wet', slip };
  }

  /** Advance time; returns what happened: wet paint landing, pins dropping, the streak cooling, the flame dying. */
  tick(dt) {
    if (this.phase !== 'hunt') return [];
    this.time += dt;
    this.burn(dt);
    const events = [];
    if (this.wet.length && this.time >= this.nextWet) events.push(this.paintNext());
    this.pinsSeen ??= 3;
    while (this.mode !== 'daylight' && this.pinsSeen > this.pinsLeft) events.push({ type: 'pin', left: --this.pinsSeen });
    if (this.keen > 1 && this.time - this.lastFind > STREAK_WINDOW) {
      this.keen = 0;
      events.push({ type: 'cooled' });
    }
    if (this.mode !== 'daylight' && this.left <= 0) {
      this.phase = 'out';
      events.push({ type: 'out' });
    }
    return events;
  }

  /** Close the lot: pins still standing and a clean hand pay a bonus. */
  settle() {
    const pins = this.pinsLeft;
    const bonus = pins * PIN_PAY + (this.misses.length ? 0 : 20);
    this.pay(bonus);
    return { pins, bonus, misses: this.misses.length, keen: this.bestKeen, time: this.time, earned: this.earned };
  }
}

/** Distance from a slip's ellipse, where 1 is its rim (with a little forgiveness for small things). */
export function reach(r, x, y) {
  return Math.hypot((x - r.x) / (r.rx + 5), (y - r.y) / (r.ry + 5));
}
