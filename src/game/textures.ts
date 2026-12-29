// Every surface in the ballroom, painted on a canvas when the game starts. Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { makeRng } from './rules';

export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

function pen(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

function finish(canvas: HTMLCanvasElement, colour: boolean, repeat = true): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Soft light and dark speckle over whatever is on the canvas, so no surface is one flat colour. */
function speckle(ctx: CanvasRenderingContext2D, width: number, height: number, amount: number, seed: number): void {
  const rng = makeRng(seed);
  const count = Math.floor((width * height) / 90);
  for (let i = 0; i < count; i += 1) {
    const size = 1 + rng() * 3;
    ctx.fillStyle = rng() < 0.5 ? `rgba(0,0,0,${rng() * amount})` : `rgba(255,255,255,${rng() * amount})`;
    ctx.fillRect(rng() * width, rng() * height, size, size);
  }
}

/** A cloth weave in greys, for the bump of anything sewn. */
export function weave(kit: Kit, threads: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = pen(canvas);
  ctx.fillStyle = '#777';
  ctx.fillRect(0, 0, size, size);
  const step = size / threads;
  for (let i = 0; i < threads; i += 1) {
    for (let j = 0; j < threads; j += 1) {
      const over = (i + j) % 2 === 0;
      ctx.fillStyle = over ? '#d8d8d8' : '#3c3c3c';
      ctx.fillRect(i * step + step * 0.12, j * step + step * 0.12, step * 0.76, step * 0.76);
    }
  }
  speckle(ctx, size, size, 0.25, threads);
  return finish(canvas, false);
}

/** Lumps and pores in greys, for wax, plaster, skin and paper. */
export function lumps(kit: Kit, seed: number, scale: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = pen(canvas);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  const rng = makeRng(seed);
  for (let i = 0; i < 260; i += 1) {
    const x = rng() * size;
    const y = rng() * size;
    const r = (0.3 + rng()) * scale;
    const light = rng() < 0.5;
    // Drawn again across each edge, so the tile has no seam.
    for (const [ox, oy] of [[0, 0], [size, 0], [-size, 0], [0, size], [0, -size]]) {
      const glow = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      glow.addColorStop(0, light ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)');
      glow.addColorStop(1, light ? 'rgba(255,255,255,0)' : 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    }
  }
  return finish(canvas, false);
}

/** The dance floor: big waxed tiles in honey and plum, with veins and grout. */
export function floorSurface(kit: Kit): Surface {
  const size = 1024;
  const half = size / 2;
  const canvas = kit.canvas2d(size, size);
  const ctx = pen(canvas);
  const relief = kit.canvas2d(size, size);
  const rctx = pen(relief);
  rctx.fillStyle = '#c8c8c8';
  rctx.fillRect(0, 0, size, size);
  const rng = makeRng(12);
  for (let i = 0; i < 2; i += 1) {
    for (let j = 0; j < 2; j += 1) {
      const pale = (i + j) % 2 === 0;
      ctx.save();
      ctx.beginPath();
      ctx.rect(i * half, j * half, half, half);
      ctx.clip();
      ctx.fillStyle = pale ? '#c79a63' : '#4b2747';
      ctx.fillRect(i * half, j * half, half, half);
      for (let vein = 0; vein < 26; vein += 1) {
        let x = i * half + rng() * half;
        let y = j * half + rng() * half;
        ctx.strokeStyle = pale ? `rgba(120,70,40,${0.08 + rng() * 0.22})` : `rgba(190,130,170,${0.05 + rng() * 0.17})`;
        ctx.lineWidth = 1 + rng() * 5;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let k = 0; k < 6; k += 1) { x += (rng() - 0.3) * 90; y += (rng() - 0.5) * 90; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.strokeStyle = pale ? 'rgba(255,225,170,0.5)' : 'rgba(255,190,240,0.16)';
      ctx.lineWidth = 6;
      ctx.strokeRect(i * half + 34, j * half + 34, half - 68, half - 68);
      ctx.restore();
      rctx.strokeStyle = '#2a2a2a';
      rctx.lineWidth = 10;
      rctx.strokeRect(i * half, j * half, half, half);
      ctx.strokeStyle = '#241126';
      ctx.lineWidth = 6;
      ctx.strokeRect(i * half, j * half, half, half);
    }
  }
  speckle(ctx, size, size, 0.07, 3);
  speckle(rctx, size, size, 0.1, 4);
  return { map: finish(canvas, true), bump: finish(relief, false) };
}

/** Damask wallpaper over a wooden dado. One tile is one bay of the hall, floor to cornice. */
export function wallSurface(kit: Kit): Surface {
  const width = 1024;
  const height = 1024;
  const canvas = kit.canvas2d(width, height);
  const ctx = pen(canvas);
  const relief = kit.canvas2d(width, height);
  const rctx = pen(relief);
  ctx.fillStyle = '#23515a';
  ctx.fillRect(0, 0, width, height);
  rctx.fillStyle = '#808080';
  rctx.fillRect(0, 0, width, height);
  const motif = (c: CanvasRenderingContext2D, x: number, y: number, colour: string) => {
    c.fillStyle = colour;
    for (const flip of [-1, 1]) {
      c.beginPath();
      c.moveTo(x, y - 46);
      c.bezierCurveTo(x + flip * 44, y - 30, x + flip * 40, y + 12, x, y + 44);
      c.bezierCurveTo(x + flip * 14, y + 8, x + flip * 16, y - 14, x, y - 46);
      c.fill();
      c.beginPath();
      c.arc(x + flip * 34, y + 30, 9, 0, Math.PI * 2);
      c.fill();
    }
  };
  for (let row = 0; row < 9; row += 1) {
    for (let column = 0; column < 9; column += 1) {
      const x = (column + (row % 2) * 0.5) * 128;
      motif(ctx, x, row * 92, 'rgba(110,190,180,0.30)');
      motif(rctx, x, row * 92, '#b4b4b4');
    }
  }
  const dado = 270;
  const base = height - dado;
  ctx.fillStyle = '#5b2f22';
  ctx.fillRect(0, base, width, dado);
  rctx.fillStyle = '#8a8a8a';
  rctx.fillRect(0, base, width, dado);
  for (let i = 0; i < 4; i += 1) {
    const x = i * 256 + 26;
    ctx.fillStyle = '#74402c';
    ctx.fillRect(x, base + 44, 204, dado - 100);
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 7;
    ctx.strokeRect(x, base + 44, 204, dado - 100);
    rctx.strokeStyle = '#e8e8e8';
    rctx.lineWidth = 12;
    rctx.strokeRect(x, base + 44, 204, dado - 100);
  }
  for (const y of [base, height - 34]) {
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(0, y, width, 14);
    rctx.fillStyle = '#ffffff';
    rctx.fillRect(0, y, width, 14);
  }
  speckle(ctx, width, height, 0.08, 7);
  return { map: finish(canvas, true), bump: finish(relief, false) };
}

/** The rug: crimson field, a medallion with an angry pair of eyes, borders, and a fringe cut out at both ends. */
export function rugSurface(kit: Kit): Surface {
  const width = 512;
  const height = 1024;
  // Drawn at twice the size of these numbers, so the lettering is sharp right in front of the camera.
  const canvas = kit.canvas2d(width * 2, height * 2);
  const ctx = pen(canvas);
  ctx.scale(2, 2);
  ctx.clearRect(0, 0, width, height);
  const fringe = 54;
  ctx.fillStyle = '#c21f3a';
  ctx.fillRect(0, fringe, width, height - fringe * 2);
  const frame = (inset: number, colour: string, line: number) => {
    ctx.strokeStyle = colour;
    ctx.lineWidth = line;
    ctx.strokeRect(inset, fringe + inset, width - inset * 2, height - (fringe + inset) * 2);
  };
  frame(20, '#17284f', 40);
  frame(44, '#f6dca0', 7);
  frame(64, '#12776f', 26);
  frame(82, '#f6dca0', 5);
  // Stepped lozenges along the border.
  ctx.fillStyle = '#ffd35c';
  for (let y = fringe + 30; y < height - fringe - 10; y += 38) {
    for (const x of [20, width - 20]) { ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x + 11, y); ctx.lineTo(x, y + 12); ctx.lineTo(x - 11, y); ctx.fill(); }
  }
  for (let x = 58; x < width - 40; x += 40) {
    for (const y of [fringe + 20, height - fringe - 20]) { ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.lineTo(x + 12, y); ctx.lineTo(x, y + 11); ctx.lineTo(x - 12, y); ctx.fill(); }
  }
  const lozenge = (x: number, y: number, rx: number, ry: number, colour: string) => {
    const steps = 9;
    ctx.fillStyle = colour;
    for (let i = 0; i < steps; i += 1) {
      const t = (i + 1) / steps;
      ctx.fillRect(x - rx * t, y - ry * (1 - i / steps), rx * 2 * t, ry * 2 * (1 - i / steps));
    }
  };
  lozenge(256, 512, 158, 270, '#17284f');
  lozenge(256, 512, 134, 236, '#f6dca0');
  lozenge(256, 512, 118, 212, '#e2552b');
  lozenge(256, 512, 74, 140, '#12776f');
  lozenge(256, 512, 36, 74, '#ffd35c');
  // The name is woven in at both ends, each the right way up for whoever is looking from that end.
  for (const end of [-1, 1]) {
    ctx.save();
    ctx.translate(256, end > 0 ? 797 : 227);
    if (end < 0) ctx.rotate(Math.PI);
    ctx.fillStyle = '#17284f';
    ctx.fillRect(-168, -84, 336, 168);
    ctx.strokeStyle = '#f6dca0';
    ctx.lineWidth = 7;
    ctx.strokeRect(-160, -76, 320, 152);
    lettering(ctx, 'RUG', 0, -36, 292, 70, '#ffd35c');
    lettering(ctx, 'RODEO', 0, 36, 292, 70, '#fff4d6');
    ctx.restore();
  }
  // Threads: thin rows across the pile.
  for (let y = fringe; y < height - fringe; y += 4) { ctx.fillStyle = y % 8 === 0 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.05)'; ctx.fillRect(0, y, width, 2); }
  ctx.clearRect(0, 0, width, fringe);
  ctx.clearRect(0, height - fringe, width, fringe);
  ctx.fillStyle = '#ffe9b8';
  for (let i = 0; i < 32; i += 1) {
    ctx.fillRect(i * 16 + 3, 0, 10, fringe + 4);
    ctx.fillRect(i * 16 + 3, height - fringe - 4, 10, fringe + 4);
  }
  return { map: finish(canvas, true, false), bump: weave(kit, 32) };
}

/** One word drawn to fill a box exactly, whichever heavy face the browser has. */
function lettering(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, height: number, colour: string): void {
  ctx.save();
  ctx.font = `900 ${height}px 'Arial Black', Impact, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const seen = ctx.measureText(text);
  const tall = Math.max(1, seen.actualBoundingBoxAscent + seen.actualBoundingBoxDescent);
  ctx.translate(x, y);
  ctx.scale(width / Math.max(1, seen.width), (height * 0.86) / tall);
  ctx.fillStyle = colour;
  ctx.fillText(text, 0, (seen.actualBoundingBoxAscent - seen.actualBoundingBoxDescent) / 2);
  ctx.restore();
}

/** The banner over the hall: the name in gold on red, between stripes. */
export function bannerTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(2048, 372);
  const ctx = pen(canvas);
  ctx.fillStyle = '#b3152f';
  ctx.fillRect(0, 0, 2048, 372);
  ctx.fillStyle = '#17284f';
  ctx.fillRect(0, 0, 2048, 30);
  ctx.fillRect(0, 342, 2048, 30);
  ctx.fillStyle = '#ffd35c';
  ctx.fillRect(0, 30, 2048, 10);
  ctx.fillRect(0, 332, 2048, 10);
  // A fat outline behind the letters, so they read from the far end of the hall.
  for (const [dx, dy] of [[-12, 0], [12, 0], [0, -12], [0, 12], [10, 14]]) lettering(ctx, 'RUG RODEO', 1024 + dx, 186 + dy, 1560, 250, '#2a0f2b');
  lettering(ctx, 'RUG RODEO', 1024, 186, 1560, 250, '#ffe27a');
  for (const x of [118, 1930]) {
    ctx.fillStyle = '#ffd35c';
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 74 : 32;
      ctx.lineTo(x + Math.cos(angle) * r, 190 + Math.sin(angle) * r);
    }
    ctx.fill();
  }
  speckle(ctx, 2048, 372, 0.07, 97);
  return finish(canvas, true, false);
}

/** A soft ring, for a splash of light on the floor. */
export function ringTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 256);
  const ctx = pen(canvas);
  const glow = ctx.createRadialGradient(128, 128, 60, 128, 128, 127);
  glow.addColorStop(0, 'rgba(255,255,255,0)');
  glow.addColorStop(0.72, 'rgba(255,255,255,0.75)');
  glow.addColorStop(0.84, 'rgba(255,255,255,1)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 256, 256);
  return finish(canvas, true, false);
}

/** Rodeo shirt: a loud check. */
export function plaidTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = pen(canvas);
  ctx.fillStyle = '#f2c230';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = 'rgba(20,60,150,0.55)';
    ctx.fillRect(i * 64, 0, 26, size);
    ctx.fillRect(0, i * 64, size, 26);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillRect(i * 64 + 42, 0, 5, size);
    ctx.fillRect(0, i * 64 + 42, size, 5);
  }
  return finish(canvas, true);
}

/** A plain colour with some life in it: brushed felt, leather, brass, paper. */
export function mottled(kit: Kit, colour: string, amount: number, seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = pen(canvas);
  ctx.fillStyle = colour;
  ctx.fillRect(0, 0, size, size);
  speckle(ctx, size, size, amount, seed);
  return finish(canvas, true);
}

/** Night behind a tall window: a big moon, stars, and the glazing bars. */
export function windowTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(256, 512);
  const ctx = pen(canvas);
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#16245c');
  sky.addColorStop(1, '#5a6fc4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 512);
  const rng = makeRng(88);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 50; i += 1) ctx.fillRect(rng() * 256, rng() * 380, 2, 2);
  ctx.fillStyle = '#fff3c9';
  ctx.beginPath();
  ctx.arc(170, 130, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2116';
  for (const x of [0, 80, 164, 246]) ctx.fillRect(x, 0, 10, 512);
  for (const y of [0, 120, 246, 372, 500]) ctx.fillRect(0, y, 256, 10);
  return finish(canvas, true, false);
}

/** A round soft glow, white in the middle. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = pen(canvas);
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, 'rgba(255,255,255,1)');
  glow.addColorStop(0.35, 'rgba(255,255,255,0.42)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  return finish(canvas, true, false);
}
