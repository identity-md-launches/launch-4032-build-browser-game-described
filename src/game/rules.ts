// The numbers of a round and the ranks it ends in. No three.js here: the rules can be run on their own.

export const ROUND = 30;

/** How far the rug may slide to either side of the middle of the hall. */
export const LANE = 2.9;

/** Candles stand in pairs, one pair every SLOT metres of hall. */
export const SLOT = 7;
export const CANDLE_X = 5.7;
export const CANDLE_LENGTH = 6;
export const CANDLE_RADIUS = 0.55;

/** A candle starts to topple this many seconds before the rug reaches it, and takes FALL_TIME to land. */
export const FALL_LEAD = 1.95;
export const FALL_TIME = 0.75;

/** How long the puller winds up before a yank. */
export const WINDUP = 0.8;

export const HOP_SPEED = 6.4;
export const GRAVITY = 19;
/** The least height that carries the rider over a fallen candle and up to a gold moon. */
export const CLEAR_HEIGHT = 0.22;

const START_SPEED = 8;
const SPEED_GAIN = 1 / 6;

export const speedAt = (time: number): number => START_SPEED + SPEED_GAIN * time;
export const distanceAt = (time: number): number => START_SPEED * time + (SPEED_GAIN / 2) * time * time;
export const timeAt = (distance: number): number => (-START_SPEED + Math.sqrt(START_SPEED * START_SPEED + 2 * SPEED_GAIN * distance)) / SPEED_GAIN;

export const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (low: number, high: number, value: number): number => {
  const t = clamp((value - low) / (high - low), 0, 1);
  return t * t * (3 - 2 * t);
};
/** The share of the way to a target covered in dt, for a chase that is the same at any frame rate. */
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);

export function makeRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Rank { from: number; title: string; thrown: string; lasted: string }

const RANKS: Rank[] = [
  { from: 0, title: 'Carpet Burn', thrown: 'You met the floor. The floor won.', lasted: 'You held on with your face, but you held on.' },
  { from: 200, title: 'Human Doormat', thrown: 'Everyone in the ballroom has now wiped their feet on you.', lasted: 'You lasted the whole ride. Nobody is sure how.' },
  { from: 600, title: 'Bath Mat Bandit', thrown: 'Slippery when wet, and also when dry.', lasted: 'Damp, dizzy and still on the rug.' },
  { from: 1300, title: 'Shag Wrangler', thrown: 'You had it by the tassels. Then it had you.', lasted: 'The rug respects you. The butler does not.' },
  { from: 2400, title: 'Loom Desperado', thrown: 'A legend, briefly. The rug has moved on.', lasted: 'Wanted in nine ballrooms for being too comfortable.' },
  { from: 3500, title: 'Tassel Tycoon', thrown: 'So many moons. So little rug.', lasted: 'Pockets full of moon, seat full of splinters.' },
  { from: 4600, title: 'Rug Whisperer', thrown: '', lasted: 'You whispered. The rug listened. The butler cried.' },
];

/** The rank for a score. The last one is kept for a rider who also lasted the round. */
export function rankFor(score: number, lasted: boolean): { title: string; reason: string } {
  let found = RANKS[0];
  for (const rank of RANKS) {
    if (score >= rank.from && (lasted || rank.thrown !== '')) found = rank;
  }
  return { title: found.title, reason: lasted ? found.lasted : found.thrown };
}
