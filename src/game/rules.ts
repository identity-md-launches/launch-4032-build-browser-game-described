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

/**
 * The round gets sillier in steps, and every step is more of the same: more hands on the rug. Each one starts
 * with its caption. yank is how hard they pull, and points for a hop go up by the same count.
 */
export interface Act { from: number; helpers: number; giant: boolean; caption: string; yank: string; hopped: string; goal: string }
export const ACTS: Act[] = [
  { from: 0, helpers: 0, giant: false, caption: 'RIDE!', yank: 'YANK!', hopped: 'YOINK!', goal: 'Stay on the rug' },
  { from: 6.4, helpers: 2, giant: false, caption: 'HE BROUGHT FRIENDS!', yank: 'TRIPLE YANK!', hopped: 'TRIPLE YOINK!', goal: 'Stay on: 3 butlers' },
  { from: 12, helpers: 5, giant: false, caption: 'BUTLER CONGA!', yank: 'CONGA YANK!', hopped: 'CONGA YOINK!', goal: 'Stay on: 6 butlers' },
  { from: 18, helpers: 9, giant: false, caption: 'TOO MANY BUTLERS!', yank: 'MEGA YANK!', hopped: 'MEGA YOINK!', goal: 'Stay on: 10 butlers' },
  { from: 23.6, helpers: 9, giant: true, caption: 'GIANT BUTLER!', yank: 'GIGA YANK!', hopped: 'GIGA YOINK!', goal: 'Stay on: 1 giant' },
];
export const actAt = (time: number): number => {
  let found = 0;
  for (let i = 0; i < ACTS.length; i += 1) if (time >= ACTS[i].from) found = i;
  return found;
};
/** The last thing in the round: one moon as wide as the rug's whole path. */
export const GIANT_MOON_TIME = 29.2;
export const GIANT_MOON_POINTS = 500;
export const FINISH_POINTS = 500;

const START_SPEED = 8;
const SPEED_GAIN = 0.28;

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
  { from: 300, title: 'Human Doormat', thrown: 'Everyone in the ballroom has now wiped their feet on you.', lasted: 'You lasted the whole ride. Nobody is sure how.' },
  { from: 900, title: 'Bath Mat Bandit', thrown: 'Slippery when wet, and also when dry.', lasted: 'Damp, dizzy and still on the rug.' },
  { from: 1800, title: 'Shag Wrangler', thrown: 'You had it by the tassels. Then it had you.', lasted: 'The rug respects you. The butler does not.' },
  { from: 3200, title: 'Loom Desperado', thrown: 'A legend, briefly. The rug has moved on.', lasted: 'Wanted in nine ballrooms for being too comfortable.' },
  { from: 5200, title: 'Tassel Tycoon', thrown: 'So many moons. So little rug.', lasted: 'Pockets full of moon, seat full of splinters.' },
  { from: 8000, title: 'Rug Whisperer', thrown: 'You whispered. The rug whispered back: bye.', lasted: 'You whispered. The rug listened. The butler cried.' },
];

/** Which rank a score has reached, counted from the worst. Nothing but the score decides it, so more points are never a worse rank. */
export function rankIndex(score: number): number {
  let found = 0;
  for (let i = 0; i < RANKS.length; i += 1) if (score >= RANKS[i].from) found = i;
  return found;
}

export interface Standing { title: string; reason: string; next: string; missing: number; toNext: number }

/** The rank for a score, and how far off the next one is (0 to 1, with its name and the points missing). */
export function rankFor(score: number, lasted: boolean): Standing {
  const at = rankIndex(score);
  const rank = RANKS[at];
  const above = at + 1 < RANKS.length ? RANKS[at + 1] : null;
  return {
    title: rank.title,
    reason: lasted ? rank.lasted : rank.thrown,
    next: above ? above.title : '',
    missing: above ? above.from - score : 0,
    toNext: above ? (score - rank.from) / (above.from - rank.from) : 1,
  };
}
