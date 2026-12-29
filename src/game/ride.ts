// The one mechanic: staying on. The rider is a stick balanced on a moving rug.
//
// lean runs from -1 (hanging off the left side) to 1 (hanging off the right).
// A small lean rights itself; past TIPPING it runs away and only the player's
// weight brings it back. Lean is also the steering, so every moon off to the
// side is an invitation to fall off.
import { lyingAcross, layCourse, type Course } from './course';
import { CLEAR_HEIGHT, FALL_LEAD, FALL_TIME, FINISH_POINTS, GIANT_MOON_POINTS, GRAVITY, HOP_SPEED, LANE, ROUND, WINDUP, actAt, clamp, distanceAt, mix, speedAt } from './rules';

export type RideEvent =
  | { kind: 'act'; act: number }
  | { kind: 'grab'; x: number; gold: boolean; giant: boolean; points: number; combo: number }
  | { kind: 'windup'; side: number }
  | { kind: 'yank'; side: number; power: number; dodged: boolean; points: number }
  | { kind: 'hop' }
  | { kind: 'land' }
  | { kind: 'crack'; slot: number; side: number; both: boolean }
  | { kind: 'slam'; slot: number; side: number; both: boolean }
  | { kind: 'bonk' }
  | { kind: 'cleared' }
  | { kind: 'slip'; side: number }
  | { kind: 'saved' }
  | { kind: 'thrown'; side: number; why: 'slipped' | 'bonked' }
  | { kind: 'lasted' };

const TIPPING = 0.45;
const WEIGHT = 8;
const DAMPING = 2.9;
const HOP_MEMORY = 0.16;
const TRICK_POINTS = 100;
const CLEAR_POINTS = 50;
const POINTS_PER_SECOND = 10;

export class Ride {
  time = 0;
  distance = 0;
  speed = speedAt(0);
  /** Where the rug is across the hall. */
  x = 0;
  lean = 0;
  leanSpeed = 0;
  /** Height of the rider above the rug, during a hop. */
  height = 0;
  grip = 1;
  /** Which of the round's steps this is: see ACTS. */
  act = 0;
  combo = 0;
  bestCombo = 0;
  moons = 0;
  tricks = 0;
  over: 'riding' | 'thrown' | 'lasted' = 'riding';
  /** The yank being wound up, or 0: which side it will go, and how far through the windup it is. */
  pullSide = 0;
  pullCharge = 0;
  course: Course;
  readonly events: RideEvent[] = [];
  private points = 0;
  private slideSpeed = 0;
  private hopSpeed = 0;
  private airborne = false;
  private rested = 0;
  /** A press a moment too early still counts: seconds for which it is remembered. */
  private asked = 0;
  private slipping = false;
  private asleep = 0;
  private lastHit: 'slipped' | 'bonked' = 'slipped';

  constructor(seed: number) { this.course = layCourse(seed); }

  get score(): number { return Math.floor(this.points + this.time * POINTS_PER_SECOND); }
  get progress(): number { return clamp(this.time / ROUND, 0, 1); }
  get flying(): boolean { return this.airborne; }
  get multiplier(): number { return Math.min(5, 1 + Math.floor(this.combo / 3)); }

  /** One step. steer is where the player puts their weight, -1 to 1. */
  step(dt: number, steer: number, hop: boolean): void {
    this.events.length = 0;
    if (this.over !== 'riding') return;
    // The lean is stiff enough to need small steps on a slow machine.
    const steps = Math.max(1, Math.ceil(dt / 0.012));
    for (let i = 0; i < steps && this.over === 'riding'; i += 1) this.advance(dt / steps, clamp(steer, -1, 1), hop && i === 0);
  }

  private advance(dt: number, steer: number, hop: boolean): void {
    this.time = Math.min(ROUND, this.time + dt);
    const through = this.progress;
    const before = this.distance;
    this.distance = distanceAt(this.time);
    this.speed = speedAt(this.time);
    const act = actAt(this.time);
    if (act !== this.act) { this.act = act; this.events.push({ kind: 'act', act }); }

    // A rider who does nothing at all nods off, and loses their grip however lucky the rug is.
    this.asleep = Math.abs(steer) > 0.05 || hop ? 0 : this.asleep + dt;
    this.hopping(dt, hop);
    this.balance(dt, steer, through);
    this.pulls();
    this.candles();
    this.grabbing(before);
    this.holding(dt, through);
    if (this.over === 'riding' && this.time >= ROUND) { this.points += FINISH_POINTS; this.over = 'lasted'; this.events.push({ kind: 'lasted' }); }
  }

  private hopping(dt: number, hop: boolean): void {
    this.rested += dt;
    this.asked = hop ? HOP_MEMORY : this.asked - dt;
    if (!this.airborne) {
      if (this.asked <= 0 || this.rested < 0.12) return;
      this.asked = 0;
      this.airborne = true;
      this.hopSpeed = HOP_SPEED;
      this.events.push({ kind: 'hop' });
    }
    this.height += this.hopSpeed * dt;
    this.hopSpeed -= GRAVITY * dt;
    if (this.height > 0) return;
    this.height = 0;
    this.airborne = false;
    this.rested = 0;
    // A landing keeps whatever lean the rider had, and adds to it: hopping crooked is how to fall off.
    this.leanSpeed += (this.lean >= 0 ? 1 : -1) * (0.35 + Math.abs(this.lean) * 1.5);
    this.events.push({ kind: 'land' });
  }

  private balance(dt: number, steer: number, through: number): void {
    if (this.airborne) {
      this.leanSpeed += (steer * WEIGHT * 0.45 - this.leanSpeed * 1.5) * dt;
    } else {
      const topple = mix(2.4, 5, through) * this.lean * (Math.abs(this.lean) / TIPPING - 1);
      const t = this.time;
      const buck = mix(0.6, 2.2, through) * (Math.sin(t * 4.1) * 0.6 + Math.sin(t * 6.7 + 1.3) * 0.4);
      // Weight thrown back the other way counts for more, so a save answers at once.
      const saving = steer * this.lean < 0 ? 1.3 : 1;
      this.leanSpeed += (topple + buck + steer * WEIGHT * saving - this.leanSpeed * DAMPING) * dt;
    }
    this.lean += this.leanSpeed * dt;
    if (Math.abs(this.lean) > 1) { this.lean = Math.sign(this.lean); this.leanSpeed = 0; }
    this.slideSpeed += (this.lean * 6 - this.slideSpeed) * (1 - Math.exp(-9 * dt));
    this.x = clamp(this.x + this.slideSpeed * dt, -LANE, LANE);
  }

  private pulls(): void {
    this.pullSide = 0;
    this.pullCharge = 0;
    for (const yank of this.course.yanks) {
      if (yank.state === 'done') continue;
      if (yank.state === 'waiting' && this.time >= yank.time - WINDUP) { yank.state = 'windup'; this.events.push({ kind: 'windup', side: yank.side }); }
      if (yank.state !== 'windup') break;
      this.pullSide = yank.side;
      this.pullCharge = clamp(1 - (yank.time - this.time) / WINDUP, 0, 1);
      if (this.time < yank.time) break;
      yank.state = 'done';
      const dodged = this.airborne;
      const points = TRICK_POINTS * (this.act + 1);
      if (dodged) { this.points += points; this.tricks += 1; }
      else {
        // The rug goes one way, so the rider goes the other.
        this.leanSpeed -= yank.side * yank.power;
        this.slideSpeed += yank.side * yank.power * 1.4;
        this.lastHit = 'slipped';
      }
      this.events.push({ kind: 'yank', side: yank.side, power: yank.power, dodged, points });
      break;
    }
  }

  private candles(): void {
    for (const fall of this.course.falls) {
      if (fall.state === 'passed') continue;
      if (fall.state === 'standing' && this.time >= fall.time - FALL_LEAD) { fall.state = 'falling'; this.events.push({ kind: 'crack', slot: fall.slot, side: fall.side, both: fall.both }); }
      if (fall.state === 'falling' && this.time >= fall.time - FALL_LEAD + FALL_TIME) { fall.state = 'down'; this.events.push({ kind: 'slam', slot: fall.slot, side: fall.side, both: fall.both }); }
      if (fall.state !== 'down' || this.time < fall.time) continue;
      fall.state = 'passed';
      const wax = lyingAcross(fall);
      if (this.x < wax.from - 0.35 || this.x > wax.to + 0.35) continue;
      if (this.airborne && this.height > CLEAR_HEIGHT) { this.points += CLEAR_POINTS; this.events.push({ kind: 'cleared' }); continue; }
      this.leanSpeed += (this.lean >= 0 ? 1 : -1) * 2.6;
      this.grip -= fall.both ? 0.45 : 0.26;
      this.lastHit = 'bonked';
      this.events.push({ kind: 'bonk' });
    }
  }

  private grabbing(before: number): void {
    for (const moon of this.course.moons) {
      if (moon.at > this.distance) break;
      if (moon.state !== 'hanging' || moon.at <= before - 0.01) continue;
      const reach = moon.giant || Math.abs(this.x + this.lean * 0.5 - moon.x) < 1.15;
      if (reach && (!moon.gold || this.height > CLEAR_HEIGHT)) {
        moon.state = 'grabbed';
        this.combo += 1;
        this.bestCombo = Math.max(this.bestCombo, this.combo);
        this.moons += 1;
        const points = moon.giant ? GIANT_MOON_POINTS : 50 * this.multiplier * (moon.gold ? 3 : 1);
        this.points += points;
        this.events.push({ kind: 'grab', x: moon.x, gold: moon.gold, giant: moon.giant, points, combo: this.combo });
      } else {
        moon.state = 'missed';
        if (!moon.gold) this.combo = 0;
      }
    }
  }

  private holding(dt: number, through: number): void {
    const off = Math.abs(this.lean);
    // The first seconds are kinder, while the player finds out which way is which.
    const slick = mix(0.36, 0.76, through) * (this.time < 5 ? 0.6 : 1);
    if (off > 0.97) this.grip -= slick * dt;
    else if (off > 0.8) this.grip -= slick * 0.45 * dt;
    else if (off < 0.5) this.grip = Math.min(1, this.grip + 0.15 * dt);
    if (this.asleep > 4) this.grip -= 0.32 * dt;
    if (off > 0.88 && !this.slipping) { this.slipping = true; this.events.push({ kind: 'slip', side: Math.sign(this.lean) }); }
    if (off < 0.5 && this.slipping) { this.slipping = false; this.events.push({ kind: 'saved' }); }
    if (this.grip > 0) return;
    this.grip = 0;
    this.over = 'thrown';
    this.events.push({ kind: 'thrown', side: this.lean >= 0 ? 1 : -1, why: this.lastHit });
  }
}
