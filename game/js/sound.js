// Every sound is made here from oscillators and noise: the seal, the pins, the moth, the hammer, the music box.
let ac;
let master;
let music;
export const sound = { on: true };

const note = (n) => 440 * 2 ** ((n - 69) / 12);

export function wake() {
  if (ac) return void (ac.state === 'suspended' && ac.resume());
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  ac = new Ctx();
  master = ac.createGain();
  master.gain.value = sound.on ? 0.5 : 0;
  master.connect(ac.destination);
}

export function setSound(on) {
  sound.on = on;
  if (master) master.gain.setTargetAtTime(on ? 0.5 : 0, ac.currentTime, 0.03);
}

function tone(freq, at, len, { type = 'sine', gain = 0.2, to = freq } = {}) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  const t = ac.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + len + 0.05);
}

function noise(at, len, cutoff, gain, type = 'lowpass') {
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const s = ac.createBufferSource();
  const f = ac.createBiquadFilter();
  const g = ac.createGain();
  s.buffer = buf;
  f.type = type;
  f.frequency.value = cutoff;
  g.gain.value = gain;
  s.connect(f).connect(g).connect(master);
  s.start(ac.currentTime + at);
}

const EFFECTS = {
  // a seal pressed into wax, then a bell that climbs with the streak
  find(keen = 1) {
    noise(0, 0.12, 420, 0.9);
    tone(130, 0, 0.16, { gain: 0.5, to: 55 });
    const root = 72 + [0, 2, 4, 7, 9][keen - 1];
    tone(note(root), 0.1, 0.5, { gain: 0.2 });
    tone(note(root + 7), 0.19, 0.7, { gain: 0.16 });
    tone(note(root + 12), 0.28, 0.9, { gain: 0.1, type: 'triangle' });
  },
  miss() {
    noise(0, 0.5, 900, 0.5);
    tone(180, 0, 0.3, { type: 'triangle', gain: 0.2, to: 90 });
  },
  pin() {
    tone(2350, 0, 0.8, { gain: 0.14 });
    tone(3120, 0.02, 0.5, { gain: 0.07 });
    tone(2350, 0.17, 0.4, { gain: 0.06 });
  },
  moth() {
    for (let i = 0; i < 9; i++) noise(i * 0.06, 0.05, 2600, 0.16, 'bandpass');
    tone(note(88), 0.1, 0.5, { gain: 0.06 });
    tone(note(91), 0.24, 0.6, { gain: 0.06 });
  },
  hammer() {
    for (const t of [0, 0.22]) {
      noise(t, 0.09, 1500, 1);
      tone(210, t, 0.13, { gain: 0.5, to: 85, type: 'triangle' });
    }
    [72, 76, 79, 84].forEach((n, i) => tone(note(n), 0.5 + i * 0.11, 0.9, { gain: 0.13, type: 'triangle' }));
  },
  wrong() {
    tone(note(51), 0, 0.5, { type: 'sawtooth', gain: 0.09, to: note(46) });
    noise(0.05, 0.6, 700, 0.5);
  },
  right() {
    noise(0, 0.1, 1200, 0.9);
    [67, 71, 74, 79].forEach((n, i) => tone(note(n), 0.08 + i * 0.08, 0.6, { gain: 0.14, type: 'triangle' }));
  },
  out() {
    noise(0, 1.1, 1300, 0.55, 'highpass');
    [64, 60, 57, 52].forEach((n, i) => tone(note(n), 0.35 + i * 0.22, 0.9, { gain: 0.12, type: 'triangle' }));
  },
  tick() {
    tone(880, 0, 0.05, { type: 'square', gain: 0.03, to: 500 });
  },
  brush() {
    for (const t of [0, 0.16, 0.3]) noise(t, 0.15, 3200, 0.3, 'bandpass');
    tone(note(63), 0.1, 0.5, { gain: 0.1, type: 'triangle', to: note(66) });
  },
  turn() {
    noise(0, 0.14, 1900, 0.22, 'bandpass');
  },
};

export function play(name, ...args) {
  if (ac && sound.on) EFFECTS[name](...args);
}

/** A slow waltz for a music box; it thins to a single voice when the candle is low. */
const CHORDS = [[50, 57, 65], [55, 59, 65], [48, 55, 64], [53, 57, 64], [58, 62, 65], [52, 58, 67], [57, 61, 67], [50, 57, 65]];
const AIR = [74, 77, 81, 79, 77, 76, 74, 72, 76, 79, 77, 76, 74, 73, 76, 74];
export function musicBox(isLow) {
  clearInterval(music);
  let beat = 0;
  music = setInterval(() => {
    if (!ac || !sound.on || document.hidden) return;
    const bar = Math.floor(beat / 3) % CHORDS.length;
    const k = beat % 3;
    if (!isLow()) tone(note(CHORDS[bar][k] + 12), 0, 0.9, { gain: 0.025, type: 'triangle' });
    if (k === 0 || (k === 2 && bar % 2)) tone(note(AIR[(bar * 2 + (k ? 1 : 0)) % AIR.length] + 12), 0.01, 1.3, { gain: 0.03 });
    beat++;
  }, 430);
}
