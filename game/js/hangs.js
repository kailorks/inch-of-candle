// The ways a lot can be hung. Each one changes how you compare the pictures, never what counts as a slip.

export const HANGS = {
  plain: { name: 'Side by side', cry: '', rule: 'Two pictures, one candle. Find what the forger changed.' },
  wet: { name: 'Wet paint', cry: 'The paint is wet!', rule: 'The forger is still at work: new slips appear while you look.', wet: 3 },
  lantern: { name: 'By lantern', cry: 'By lantern', rule: 'The room is dark. Your pointer lights the same spot in both pictures.', dark: true },
  mirrored: { name: 'Mirrored', cry: 'Hung mirrored', rule: 'The right-hand picture hangs back to front.', flipX: true },
  inverted: { name: 'Upside down', cry: 'Hung upside down', rule: 'The right-hand picture hangs on its head.', flipX: true, flipY: true },
  cut: { name: 'Cut in four', cry: 'Cut in four', rule: 'The right-hand picture was cut up and its quarters are in the wrong places.', cut: true },
  pair: { name: 'Two hands', cry: 'Two hands at work', rule: 'Two forgers worked on this one, side by side. Name them both.', hands: 2 },
};

/** The unusual hangs, in the order the season teaches them. */
export const TWISTS = ['wet', 'lantern', 'mirrored', 'cut', 'pair', 'inverted'];

// where each quarter of a cut picture ends up: 0 and 1 along the top, 2 and 3 below; none stays at home
const REHANGS = [[1, 3, 0, 2], [2, 0, 3, 1], [3, 2, 1, 0], [1, 2, 3, 0], [3, 0, 1, 2]];
export const rehang = (hang, seed) => (HANGS[hang].cut ? REHANGS[seed % REHANGS.length] : null);

/** Split a forgery's slips into those already on the canvas and those still wet on the brush. */
export function holdBack(slips, hang) {
  const n = HANGS[hang].wet || 0;
  return { slips: slips.slice(0, slips.length - n), wet: slips.slice(slips.length - n) };
}
