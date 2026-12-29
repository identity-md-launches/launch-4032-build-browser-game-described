// What is waiting down the hall in one round: moons on strings, candles that will fall, and the yanks.
// Laid out in full when the round starts, so a round is fair: a yank never lands on top of a candle.
import { CANDLE_LENGTH, CANDLE_X, GIANT_MOON_TIME, LANE, ROUND, SLOT, distanceAt, makeRng, mix, timeAt } from './rules';

export interface Moon {
  /** Distance down the hall. */
  at: number;
  x: number;
  /** Gold moons hang high: only a hop reaches them. */
  gold: boolean;
  /** The one at the very end, too big to miss except by not hopping. */
  giant: boolean;
  state: 'hanging' | 'grabbed' | 'missed';
}

export interface Fall {
  /** Which pair of candles, and which side of the hall it stands on. */
  slot: number;
  side: -1 | 1;
  /** Late in the round both candles of a pair come down, and there is no way round. */
  both: boolean;
  at: number;
  /** The time the rug reaches it. */
  time: number;
  state: 'standing' | 'falling' | 'down' | 'passed';
}

export interface Yank { time: number; side: -1 | 1; power: number; state: 'waiting' | 'windup' | 'done' }

export interface Course { moons: Moon[]; falls: Fall[]; yanks: Yank[] }

const FALL_TIMES = [8.6, 13.4, 16, 19.6, 21.7, 24.9, 27.2];
/** From this one on, both sides fall. */
const BOTH_FROM = 19;

/** The giant moon has the last second to itself. */
const LAST_YANK = GIANT_MOON_TIME - 0.6;

export function layCourse(seed: number): Course {
  const rng = makeRng(seed);
  const falls: Fall[] = [];
  let side: -1 | 1 = rng() < 0.5 ? -1 : 1;
  for (const wanted of FALL_TIMES) {
    const slot = Math.round(distanceAt(wanted) / SLOT);
    const at = slot * SLOT;
    falls.push({ slot, side, both: wanted > BOTH_FROM, at, time: timeAt(at), state: 'standing' });
    if (rng() < 0.72) side = side === 1 ? -1 : 1;
  }

  const yanks: Yank[] = [];
  let time = 2.5;
  let pull: -1 | 1 = rng() < 0.5 ? -1 : 1;
  while (time < LAST_YANK) {
    const near = falls.find((fall) => Math.abs(fall.time - time) < 0.62);
    if (near) time = near.time + 0.75;
    if (time >= LAST_YANK) break;
    const through = time / ROUND;
    yanks.push({ time, side: pull, power: mix(2, 4, through), state: 'waiting' });
    time += mix(3.1, 1.55, through) * (0.9 + rng() * 0.25);
    if (rng() < 0.68) pull = pull === 1 ? -1 : 1;
  }

  // Moons weave from side to side. Near a fallen candle they mark the open side, and a gold one hangs over the wax.
  const moons: Moon[] = [];
  let phase = rng() < 0.5 ? 0 : Math.PI;
  for (let when = 1.7; when < GIANT_MOON_TIME - 0.5; when += mix(0.86, 0.42, when / ROUND)) {
    phase += mix(0.5, 0.6, when / ROUND) * (0.8 + rng() * 0.5);
    const fall = falls.find((one) => Math.abs(one.time - when) < 0.75);
    if (fall && (fall.both || Math.abs(fall.time - when) < 0.36)) continue;
    const x = fall ? -fall.side * (1.5 + rng() * 0.7) : Math.sin(phase) * (LANE - 0.65);
    moons.push({ at: distanceAt(when), x, gold: false, giant: false, state: 'hanging' });
  }
  for (const fall of falls) {
    // Over a pair there is gold on both sides: whichever way the rider hops, there is something to grab.
    for (const x of fall.both ? [-1.6, 0, 1.6] : [fall.side * (0.5 + rng() * 0.6)]) moons.push({ at: fall.at, x, gold: true, giant: false, state: 'hanging' });
  }
  moons.push({ at: distanceAt(GIANT_MOON_TIME), x: 0, gold: true, giant: true, state: 'hanging' });
  moons.sort((a, b) => a.at - b.at);
  return { moons, falls, yanks };
}

/** The part of the hall a fallen candle lies across, from its foot to its tip. */
export function lyingAcross(fall: Fall): { from: number; to: number } {
  if (fall.both) return { from: -CANDLE_X, to: CANDLE_X };
  const foot = fall.side * CANDLE_X;
  const tip = foot - fall.side * CANDLE_LENGTH;
  return { from: Math.min(foot, tip), to: Math.max(foot, tip) };
}
