// Giant green and red wax candles, in pairs down the hall, and the way they come down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { CANDLE_LENGTH, CANDLE_RADIUS, CANDLE_X, FALL_LEAD, FALL_TIME, SLOT, clamp } from './rules';
import type { Fall } from './course';
import { glowTexture, lumps, mottled } from './textures';

const PAIRS = 15;
const GREEN = new THREE.Color(0x1fd65f);
const RED = new THREE.Color(0xff2f3d);

/** Which colour the candle at a place in the hall is. Always the same one, so it does not change as it passes. */
export function candleColour(slot: number, side: number): THREE.Color {
  const mixed = Math.imul(slot * 2 + (side > 0 ? 1 : 0) + 977, 2654435761) >>> 0;
  return mixed % 97 < 48 ? GREEN : RED;
}

export interface Candles { group: THREE.Group; update(distance: number, time: number, clock: number, falls: Fall[]): void }

export function buildCandles(kit: Kit): Candles {
  const group = new THREE.Group();
  const count = PAIRS * 2;
  const wax = new THREE.LatheGeometry(
    [[0, 0.1], [0.62, 0.1], [0.66, 0.3], [CANDLE_RADIUS, 0.62], [CANDLE_RADIUS * 0.96, 2], [CANDLE_RADIUS, 3.4], [CANDLE_RADIUS * 0.95, 4.6], [CANDLE_RADIUS * 1.06, 5.1], [CANDLE_RADIUS * 0.98, 5.35], [0.42, 5.38], [0.3, 5.22], [0, 5.18]]
      .map(([r, y]) => new THREE.Vector2(r, y)), 26);
  // Drips run down from the rim, and the wax is brighter near the flame.
  const at = wax.getAttribute('position');
  const shade = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i += 1) {
    const y = at.getY(i);
    const angle = Math.atan2(at.getZ(i), at.getX(i));
    if (y > 0.5 && y < 5.3) { const bulge = 1 + Math.max(0, Math.sin(angle * 5)) * 0.13 * clamp((y - 1.4) / 3, 0, 1); at.setX(i, at.getX(i) * bulge); at.setZ(i, at.getZ(i) * bulge); }
    const light = 0.62 + Math.pow(y / 5.4, 3) * 0.75;
    shade[i * 3] = light; shade[i * 3 + 1] = light; shade[i * 3 + 2] = light;
  }
  wax.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  wax.computeVertexNormals();
  const bump = lumps(kit, 61, 22);
  const waxPaint = mottled(kit, '#ffffff', 0.06, 62);
  const body = new THREE.InstancedMesh(wax, new THREE.MeshStandardMaterial({ map: waxPaint, vertexColors: true, bumpMap: bump, bumpScale: 2, roughness: 0.36 }), count);
  const plate = new THREE.LatheGeometry([[0, 0], [0.95, 0], [1, 0.1], [0.72, 0.18], [0.7, 0.42], [0.6, 0.42]].map(([r, y]) => new THREE.Vector2(r, y)), 24);
  const foot = new THREE.InstancedMesh(plate, new THREE.MeshStandardMaterial({ map: mottled(kit, '#e0a63c', 0.14, 63), bumpMap: bump, bumpScale: 0.6, metalness: 0.75, roughness: 0.32 }), count);
  const wickShape = new THREE.CylinderGeometry(0.05, 0.05, 0.5, 6);
  wickShape.translate(0, 5.4, 0);
  const wick = new THREE.InstancedMesh(wickShape, new THREE.MeshStandardMaterial({ map: mottled(kit, '#2a1c16', 0.1, 64), bumpMap: bump, roughness: 1 }), count);
  const flameShape = new THREE.SphereGeometry(0.24, 12, 10);
  const flameAt = flameShape.getAttribute('position');
  for (let i = 0; i < flameAt.count; i += 1) { const y = flameAt.getY(i); if (y > 0) { const pinch = 1 - y * 2.6; flameAt.setXYZ(i, flameAt.getX(i) * pinch, y * 3, flameAt.getZ(i) * pinch); } }
  const flame = new THREE.InstancedMesh(flameShape, new THREE.MeshStandardMaterial({ color: 0x331100, emissive: 0xffa63a, emissiveIntensity: 3.2 }), count);
  const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTexture(kit), transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), count);
  for (const mesh of [body, foot, wick]) { mesh.castShadow = true; mesh.receiveShadow = true; }
  for (const mesh of [body, foot, wick, flame, pool]) { mesh.frustumCulled = false; group.add(mesh); }

  const base = new THREE.Object3D();
  const tip = new THREE.Object3D();
  const flat = new THREE.Object3D();
  const matrix = new THREE.Matrix4();
  flat.rotation.x = -Math.PI / 2;

  /** How far over a falling candle is, 0 standing to 1 on the floor, with a bounce when it lands. */
  const toppled = (fall: Fall, time: number): number => {
    const t = (time - (fall.time - FALL_LEAD)) / FALL_TIME;
    if (t <= 0) return Math.sin(time * 40) * 0.02 * clamp(1 + t, 0, 1);
    if (t < 1) return t * t * t;
    return 1 - Math.abs(Math.sin((t - 1) * 8)) * 0.06 * Math.exp(-(t - 1) * 4);
  };

  return {
    group,
    update(distance, time, clock, falls) {
      const first = Math.floor(distance / SLOT) - 1;
      for (let i = 0; i < count; i += 1) {
        // Each instance keeps its own candle until that candle is behind the camera.
        const pair = Math.floor(i / 2);
        const slot = first + ((((pair - first) % PAIRS) + PAIRS) % PAIRS);
        const side = i % 2 === 0 ? -1 : 1;
        const fall = falls.find((one) => one.slot === slot && (one.both || one.side === side));
        const over = fall ? toppled(fall, time) : 0;
        const z = distance - slot * SLOT;
        base.position.set(side * CANDLE_X, over * CANDLE_RADIUS, z);
        base.rotation.set(0, 0, side * over * (Math.PI / 2));
        base.scale.setScalar(CANDLE_LENGTH / 6);
        base.updateMatrix();
        body.setMatrixAt(i, base.matrix);
        wick.setMatrixAt(i, base.matrix);
        foot.setMatrixAt(i, base.matrix);
        const flicker = 1 + Math.sin(clock * 13 + i * 2.1) * 0.12 + Math.sin(clock * 21 + i) * 0.08;
        tip.position.set(0, 5.78, 0);
        tip.scale.set(1, flicker * (1 - over * 0.45), 1);
        tip.updateMatrix();
        flame.setMatrixAt(i, matrix.multiplyMatrices(base.matrix, tip.matrix));
        flat.position.set(side * (CANDLE_X - over * 3), 0.02, z);
        flat.scale.set(5.5 * flicker, 5.5 * flicker, 1);
        flat.updateMatrix();
        pool.setMatrixAt(i, flat.matrix);
        const colour = candleColour(slot, side);
        body.setColorAt(i, colour);
        pool.setColorAt(i, colour);
      }
      for (const mesh of [body, foot, wick, flame, pool]) mesh.instanceMatrix.needsUpdate = true;
      if (body.instanceColor) body.instanceColor.needsUpdate = true;
      if (pool.instanceColor) pool.instanceColor.needsUpdate = true;
    },
  };
}
