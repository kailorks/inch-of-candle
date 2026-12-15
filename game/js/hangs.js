// The ways a lot can be hung. Each one changes how you compare the pictures, never what counts as a slip.

export const HANGS = {
  plain: { name: 'Side by side', cry: '', rule: 'Two pictures, one candle. Find what the forger changed.' },
  wet: { name: 'Wet paint', cry: 'The paint is wet!', rule: 'The forger is still at work: new slips appear while you look.', wet: 3 },
  lantern: { name: 'By lantern', cry: 'By lantern', rule: 'The room is dark. Your pointer lights the same spot in both pictures.', dark: true },
  mirrored: { name: 'Mirrored', cry: 'Hung mirrored', rule: 'The right-hand picture hangs back to front.', flipX: true },
  inverted: { name: 'Upside down', cry: 'Hung upside down', rule: 'The right-hand picture hangs on its head.', flipX: true, flipY: true },
};

/** The four unusual hangs, in the order the season teaches them. */
export const TWISTS = ['wet', 'lantern', 'mirrored', 'inverted'];

/** Split a forgery's slips into those already on the canvas and those still wet on the brush. */
export function holdBack(slips, hang) {
  const n = HANGS[hang].wet || 0;
  return { slips: slips.slice(0, slips.length - n), wet: slips.slice(slips.length - n) };
}
