// What the game draws over the view: the shouting, the points, the butler's opinions, and which way to lean.
// Everything is placed inside kit.hud.layout().free, and nothing is drawn over anything already drawn.
import type { HudLayout, InputState, Kit, Rect } from '../platform/kit/types';
import { clamp } from './rules';

const CREAM = '#fff4d6';
const INK = '#2a0f2b';
const GOLD = '#ffd23f';
/** The kit's own face, which its page carries, then whatever is heavy and near. */
const FACE = "Rubik, ui-rounded, 'Arial Black', system-ui, sans-serif";

/** weight 2 is a new step of the round and is lettered larger; a lighter shout does not cut a heavier one short. */
interface Shout { text: string; colour: string; age: number; life: number; weight: number }
interface Floater { text: string; colour: string; x: number; y: number; age: number }
/** A point in the view, in the pixels of the overlay. */
export interface Spot { x: number; y: number }

export interface OverlayState {
  riding: boolean;
  time: number;
  lean: number;
  /** 0 to 1: how much of the yank is wound up. */
  charge: number;
  pullSide: number;
  height: number;
  device: InputState['device'];
  puller: Spot;
}

export class Overlay {
  private shout: Shout | null = null;
  private speech: { text: string; age: number; life: number } | null = null;
  private readonly floaters: Floater[] = [];
  private readonly used: Rect[] = [];
  private clock = 0;
  /** The player has been seen to lean, and to hop: the prompts go once both are known. */
  private leaned = 0;
  private hopped = false;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.shout = null;
    this.speech = null;
    this.floaters.length = 0;
    this.leaned = 0;
    this.hopped = false;
  }

  /** Leaves nothing behind for the end screen to stand on. */
  clear(): void {
    const canvas = this.kit.hud.canvas;
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  }

  say(text: string, seconds = 1.3): void { this.speech = { text, age: 0, life: seconds }; }
  yell(text: string, colour = CREAM, seconds = 0.9, weight = 0): void {
    if (this.shout && weight < this.shout.weight && this.shout.age < this.shout.life) return;
    this.shout = { text, colour, age: 0, life: seconds, weight };
  }
  points(text: string, at: Spot, gold: boolean): void {
    if (this.floaters.length > 4) this.floaters.shift();
    this.floaters.push({ text, colour: gold ? GOLD : CREAM, x: at.x, y: at.y, age: 0 });
  }

  draw(dt: number, state: OverlayState): void {
    const canvas = this.kit.hud.canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.clock += dt;
    this.used.length = 0;
    const layout = this.kit.hud.layout();
    const free = layout.free;
    const room: Rect = { left: free.left + 10, top: free.top + 8, right: free.right - 10, bottom: free.bottom - 8 };
    const width = room.right - room.left;
    const height = room.bottom - room.top;
    if (width < 120 || height < 60) return;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    // Three sizes for everything: the shout, a label, and small print.
    const big = Math.round(clamp(Math.min(width * 0.1, height * 0.17), 24, 76));
    const label = Math.round(clamp(big * 0.45, 17, 30));

    if (state.riding && Math.abs(state.lean) > 0.25 && state.time > 0.8) this.leaned += dt;
    if (state.height > 0) this.hopped = true;
    this.drawShout(ctx, dt, room, big);
    if (state.riding) {
      this.drawLeanWarning(ctx, room, big, state);
      if (state.time < 7 && !(this.leaned > 1 && this.hopped)) this.drawHelp(ctx, room, label, state, layout);
    }
    this.drawSpeech(ctx, dt, room, label, state.puller);
    this.drawFloaters(ctx, dt, room, label);
  }

  /** Takes a box for a piece if it is inside the room and clear of the pieces before it. */
  private claim(room: Rect, left: number, top: number, width: number, height: number): boolean {
    const box: Rect = { left, top, right: left + width, bottom: top + height };
    if (box.left < room.left || box.right > room.right || box.top < room.top || box.bottom > room.bottom) return false;
    for (const other of this.used) if (box.left < other.right && box.right > other.left && box.top < other.bottom && box.bottom > other.top) return false;
    this.used.push(box);
    return true;
  }

  private lettering(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, colour: string): void {
    ctx.font = `900 ${size}px ${FACE}`;
    ctx.lineWidth = Math.max(4, size * 0.2);
    ctx.strokeStyle = INK;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = colour;
    ctx.fillText(text, x, y);
  }

  private drawShout(ctx: CanvasRenderingContext2D, dt: number, room: Rect, big: number): void {
    const shout = this.shout;
    if (!shout) return;
    shout.age += dt;
    if (shout.age > shout.life) { this.shout = null; return; }
    let size = shout.weight > 1 ? Math.round(big * 1.35) : big;
    ctx.font = `900 ${size}px ${FACE}`;
    const wide = ctx.measureText(shout.text).width;
    const most = (room.right - room.left) * 0.9;
    if (wide > most) size = Math.floor((size * most) / wide);
    const width = Math.min(wide, most) + size * 0.3;
    const x = (room.left + room.right) / 2;
    const y = room.top + size * 0.72;
    if (!this.claim(room, x - width / 2, y - size * 0.7, width, size * 1.4)) return;
    const still = this.kit.reducedMotion;
    const pop = still ? 1 : 1 + 0.12 * Math.exp(-shout.age * 14) * Math.cos(shout.age * 30);
    ctx.save();
    ctx.globalAlpha = clamp((shout.life - shout.age) * 5, 0, 1);
    ctx.translate(x, y);
    ctx.scale(Math.min(1.06, pop), Math.min(1.06, pop));
    this.lettering(ctx, shout.text, 0, 0, size, shout.colour);
    ctx.restore();
  }

  private keycap(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, size: number, down: boolean): void {
    const height = size * 1.7;
    const push = down ? 4 : 0;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(x - width / 2, y - height / 2 + 5, width, height, 9);
    ctx.fill();
    ctx.fillStyle = down ? GOLD : CREAM;
    ctx.beginPath();
    ctx.roundRect(x - width / 2, y - height / 2 + push, width, height - 3, 9);
    ctx.fill();
  }

  private arrow(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, side: number, colour: string): void {
    ctx.beginPath();
    ctx.moveTo(x + side * size * 0.55, y);
    ctx.lineTo(x - side * size * 0.35, y - size * 0.55);
    ctx.lineTo(x - side * size * 0.35, y + size * 0.55);
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
  }

  /** Two arrows and the word: what to do, shown with the thing it is done with. */
  private drawHelp(ctx: CanvasRenderingContext2D, room: Rect, label: number, state: OverlayState, layout: HudLayout): void {
    const touch = layout.touch || state.device === 'touch';
    const size = label;
    const cap = size * 1.8;
    ctx.font = `900 ${size}px ${FACE}`;
    const word = ctx.measureText('LEAN').width;
    const leanWidth = cap * 2 + word + size * 1.6;
    const button = touch ? 'HOP' : state.device === 'gamepad' ? 'A' : 'SPACE';
    const hopKey = ctx.measureText(button).width + size * 1.2;
    const hopWidth = touch ? 0 : hopKey + size * 0.5 + ctx.measureText('HOP').width;
    const gap = size * 2;
    const beside = !touch && leanWidth + gap + hopWidth < room.right - room.left;
    const width = beside ? leanWidth + gap + hopWidth : Math.max(leanWidth, hopWidth);
    const height = size * 2.3 * (beside || touch ? 1 : 2) + (touch ? size * 1.5 : 0);
    // On a phone on its side the middle is where the rider is, so the help stands to the left.
    const middle = layout.shape === 'short' ? room.left + width / 2 + 14 : (room.left + room.right) / 2;
    const y0 = room.bottom - height;
    if (!this.claim(room, middle - width / 2 - 14, y0, width + 28, height)) return;
    ctx.fillStyle = 'rgba(42, 15, 43, 0.72)';
    ctx.beginPath();
    ctx.roundRect(middle - width / 2 - 14, y0, width + 28, height, 14);
    ctx.fill();
    const lit = this.kit.reducedMotion ? 0 : Math.sin(this.clock * 5) > 0 ? 1 : -1;
    let x = beside ? middle - width / 2 + leanWidth / 2 : middle;
    let y = y0 + size * 1.15;
    if (touch) {
      const slide = this.kit.reducedMotion ? 0 : Math.sin(this.clock * 4) * (word * 0.5 + size * 0.6);
      this.arrow(ctx, x - leanWidth / 2 + cap / 2, y, size, -1, CREAM);
      this.arrow(ctx, x + leanWidth / 2 - cap / 2, y, size, 1, CREAM);
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.arc(x + slide, y + size * 1.5, size * 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      this.keycap(ctx, x - leanWidth / 2 + cap / 2, y, cap, size, lit < 0);
      this.keycap(ctx, x + leanWidth / 2 - cap / 2, y, cap, size, lit > 0);
      this.arrow(ctx, x - leanWidth / 2 + cap / 2, y, size * 0.9, -1, INK);
      this.arrow(ctx, x + leanWidth / 2 - cap / 2, y, size * 0.9, 1, INK);
    }
    this.lettering(ctx, 'LEAN', x, y, size, CREAM);
    if (touch) return;
    if (beside) x = middle + width / 2 - hopWidth / 2; else y += size * 2.3;
    this.keycap(ctx, x - hopWidth / 2 + hopKey / 2, y, hopKey, size, false);
    ctx.font = `900 ${size}px ${FACE}`;
    ctx.fillStyle = INK;
    ctx.fillText(button, x - hopWidth / 2 + hopKey / 2, y);
    ctx.textAlign = 'right';
    this.lettering(ctx, 'HOP', x + hopWidth / 2, y, size, CREAM);
    ctx.textAlign = 'center';
  }

  /** About to go: a stack of arrows on the side the player has to lean to. Shape says it as well as colour. */
  private drawLeanWarning(ctx: CanvasRenderingContext2D, room: Rect, big: number, state: OverlayState): void {
    const off = Math.abs(state.lean);
    const winding = state.charge > 0 && state.height <= 0;
    if (off < 0.62 && !winding) return;
    const danger = off >= 0.62;
    const side = danger ? -Math.sign(state.lean) : state.pullSide;
    const size = big * (danger ? 1.05 : 0.6 + state.charge * 0.3);
    const width = size * 2.1;
    const x = side < 0 ? room.left + width * 0.6 : room.right - width * 0.6;
    const y = room.top + (room.bottom - room.top) * 0.56;
    if (!this.claim(room, x - width / 2, y - size * 0.75, width, size * 1.5)) return;
    const beat = this.kit.reducedMotion ? 0 : Math.sin(this.clock * 16) * size * 0.08;
    for (let i = 0; i < 2; i += 1) {
      const at = x + side * (i - 0.5) * size * 0.8 + side * beat;
      ctx.lineWidth = size * 0.16;
      ctx.strokeStyle = INK;
      this.arrow(ctx, at, y, size * 0.85, side, danger ? '#ff5a3c' : GOLD);
      ctx.stroke();
      ctx.fill();
    }
  }

  private drawSpeech(ctx: CanvasRenderingContext2D, dt: number, room: Rect, label: number, puller: Spot): void {
    const speech = this.speech;
    if (!speech) return;
    speech.age += dt;
    if (speech.age > speech.life) { this.speech = null; return; }
    ctx.font = `900 ${label}px ${FACE}`;
    const width = ctx.measureText(speech.text).width + label * 1.4;
    const height = label * 1.9;
    const x = clamp(puller.x, room.left + width / 2, room.right - width / 2);
    const y = clamp(puller.y - height * 0.9, room.top + height / 2, room.bottom - height);
    if (!this.claim(room, x - width / 2, y - height / 2, width, height)) return;
    ctx.fillStyle = CREAM;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    const nib = clamp(puller.x, x - width / 2 + 18, x + width / 2 - 18);
    ctx.beginPath();
    ctx.roundRect(x - width / 2, y - height / 2, width, height, height * 0.4);
    ctx.stroke();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(nib - 9, y + height / 2 - 2);
    ctx.lineTo(nib + 2, y + height / 2 + 11);
    ctx.lineTo(nib + 10, y + height / 2 - 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(speech.text, x, y);
  }

  private drawFloaters(ctx: CanvasRenderingContext2D, dt: number, room: Rect, label: number): void {
    for (let i = this.floaters.length - 1; i >= 0; i -= 1) {
      const floater = this.floaters[i];
      floater.age += dt;
      if (floater.age > 0.8) { this.floaters.splice(i, 1); continue; }
      ctx.font = `900 ${label}px ${FACE}`;
      const width = ctx.measureText(floater.text).width + label * 0.4;
      const x = clamp(floater.x, room.left + width / 2, room.right - width / 2);
      const y = clamp(floater.y - floater.age * label * 2.6, room.top + label, room.bottom - label);
      if (!this.claim(room, x - width / 2, y - label * 0.65, width, label * 1.3)) continue;
      ctx.globalAlpha = clamp((0.8 - floater.age) * 5, 0, 1);
      this.lettering(ctx, floater.text, x, y, label, floater.colour);
      ctx.globalAlpha = 1;
    }
  }
}
