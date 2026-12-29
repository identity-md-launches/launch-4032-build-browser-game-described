// The butler's friends. They hold on to each other's waists in two lines that fan out behind him, so all of
// them can be seen and the middle of the hall stays clear, and both lines snake after the rug. Every part is drawn once for all of them, so ten butlers cost little more than one.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { stretch } from './build';
import { clamp, ease, mix, smooth } from './rules';
import { lumps, mottled } from './textures';

export const MOST = 9;
/** Metres from one butler to the next down the hall, and how far the first of a line stands to his side. */
const APART = 1.2;
const BESIDE = 1;
/** They keep off the candles. */
const WIDEST = 4.5;
const SIZE = 0.94;
/** Tall and thin, short and wide: no two in a row are alike. */
const SHAPES = [
  { wide: 1.35, tall: 0.78 }, { wide: 0.72, tall: 1.12 }, { wide: 0.9, tall: 0.72 }, { wide: 1.5, tall: 1 }, { wide: 0.68, tall: 0.86 },
  { wide: 1.2, tall: 0.68 }, { wide: 0.78, tall: 1.2 }, { wide: 1.4, tall: 0.84 }, { wide: 0.9, tall: 1.05 },
];
const TAILS = [0x2f8f83, 0xb0407a, 0x3f6fd0, 0x8a4fc4, 0xd07a2c, 0x2f8f83, 0xb0407a, 0x3f6fd0, 0x8a4fc4].map((hex) => new THREE.Color(hex));

export interface CrowdMood {
  time: number;
  count: number;
  /** Where the first of them stands: right behind the butler. */
  x: number;
  z: number;
  /** How much further out each one stands than the one he holds. Less on a narrow screen. */
  fan: number;
  /** Which way the pull is going, how far wound up, and 1 just after it. */
  side: number;
  charge: number;
  strike: number;
  /** Seconds since the rider hopped a yank and they all fell over backwards. Large when they are up. */
  tumbled: number;
  /** 0 running, 1 flat on their backs. */
  down: number;
  gloat: number;
  speed: number;
  /** How high off the floor somebody at a place down the hall has to be, to clear a fallen candle. */
  hopAt(z: number): number;
}

type Rgb = [number, number, number];
const SKIN: Rgb = [1, 0.66, 0.43];
const LINEN: Rgb = [0.96, 0.92, 0.84];
const DARK: Rgb = [0.012, 0.008, 0.02];
const TIE: Rgb = [1, 0.05, 0.15];

function painted(geometry: THREE.BufferGeometry, colour: Rgb, x: number, y: number, z: number, wide = 1, tall = 1, deep = 1, roll = 0): THREE.BufferGeometry {
  geometry.scale(wide, tall, deep);
  geometry.rotateZ(roll);
  geometry.translate(x, y, z);
  const count = geometry.getAttribute('position').count;
  const colours = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) { colours[i * 3] = colour[0]; colours[i * 3 + 1] = colour[1]; colours[i * 3 + 2] = colour[2]; }
  geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  return geometry;
}

/** The same head as the butler's, with fewer triangles and a face that never changes: they are all delighted. */
function headShape(): THREE.BufferGeometry {
  const pieces = [
    painted(new THREE.SphereGeometry(0.42, 16, 12), SKIN, 0, 0, 0, 0.92, 1.18, 0.95),
    painted(new THREE.SphereGeometry(0.11, 10, 8), SKIN, 0, -0.05, 0.45, 0.9, 1.3, 1.2),
    painted(new THREE.SphereGeometry(0.17, 12, 8), DARK, 0, -0.3, 0.32, 1.2, 0.9, 0.6),
    painted(new THREE.BoxGeometry(0.26, 0.07, 0.05), LINEN, 0, -0.23, 0.42),
  ];
  for (const side of [-1, 1]) {
    pieces.push(
      painted(new THREE.SphereGeometry(0.15, 12, 10), LINEN, side * 0.15, 0.1, 0.33),
      painted(new THREE.SphereGeometry(0.075, 8, 8), DARK, side * 0.12, 0.08, 0.45),
      painted(new THREE.BoxGeometry(0.24, 0.07, 0.07), DARK, side * 0.16, 0.31, 0.36, 1, 1, 1, side * 0.3),
      painted(new THREE.SphereGeometry(0.14, 10, 8), DARK, side * 0.37, 0.05, -0.08),
      painted(new THREE.ConeGeometry(0.07, 0.36, 8), DARK, side * 0.17, -0.15, 0.42, 1, 1, 1, side * -1.8),
    );
  }
  return mergeGeometries(pieces);
}

export class Crowd {
  readonly group = new THREE.Group();
  /** Where the last of the left line stands, for whoever holds on to him. */
  readonly tail = new THREE.Vector3();
  private readonly suits: THREE.InstancedMesh;
  private readonly fronts: THREE.InstancedMesh;
  private readonly heads: THREE.InstancedMesh;
  private readonly arms: THREE.InstancedMesh;
  private readonly legs: THREE.InstancedMesh;
  private readonly hands: THREE.InstancedMesh;
  private readonly shoes: THREE.InstancedMesh;
  private readonly all: THREE.InstancedMesh[];
  private readonly xs: number[] = [];
  private readonly here: number[] = [];
  private readonly base = new THREE.Object3D();
  private readonly local = new THREE.Object3D();
  private readonly bone = new THREE.Mesh();
  private readonly matrix = new THREE.Matrix4();
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();

  constructor(kit: Kit) {
    const relief = lumps(kit, 91, 14);
    const cloth = new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffffff', 0.1, 92), bumpMap: relief, bumpScale: 0.6, roughness: 0.8 });
    const inked = new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffffff', 0.05, 93), bumpMap: relief, bumpScale: 0.4, roughness: 0.5, vertexColors: true });
    const linen = new THREE.MeshStandardMaterial({ map: mottled(kit, '#fffaf0', 0.05, 94), bumpMap: relief, bumpScale: 0.4, roughness: 0.8 });
    const leather = new THREE.MeshStandardMaterial({ map: mottled(kit, '#1b1424', 0.08, 95), bumpMap: relief, bumpScale: 0.3, roughness: 0.3 });
    const suit = [painted(new THREE.CylinderGeometry(0.36, 0.3, 0.95, 14), [1, 1, 1], 0, 1.35, 0, 1, 1, 0.8)];
    const front = [painted(new THREE.SphereGeometry(0.28, 12, 10), LINEN, 0, 1.42, 0.12, 0.75, 1.5, 0.8)];
    for (const side of [-1, 1]) {
      suit.push(painted(new THREE.BoxGeometry(0.24, 0.8, 0.05), [1, 1, 1], side * 0.17, 0.75, -0.3));
      front.push(painted(new THREE.ConeGeometry(0.13, 0.24, 8), TIE, side * 0.12, 1.84, 0.3, 1, 1, 1, side * Math.PI / 2));
    }
    this.suits = new THREE.InstancedMesh(mergeGeometries(suit), cloth, MOST);
    this.fronts = new THREE.InstancedMesh(mergeGeometries(front), inked, MOST);
    this.heads = new THREE.InstancedMesh(headShape(), inked, MOST);
    this.arms = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 8), cloth, MOST * 2);
    this.legs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 8), cloth, MOST * 2);
    this.hands = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 10, 8), linen, MOST * 2);
    const shoe = new THREE.SphereGeometry(0.17, 10, 8);
    shoe.scale(0.8, 0.6, 1.6);
    this.shoes = new THREE.InstancedMesh(shoe, leather, MOST * 2);
    this.all = [this.suits, this.fronts, this.heads, this.arms, this.legs, this.hands, this.shoes];
    for (const mesh of this.all) { mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.count = 0; this.group.add(mesh); }
    for (let i = 0; i < MOST; i += 1) {
      this.xs.push(0);
      this.here.push(0);
      this.suits.setColorAt(i, TAILS[i]);
      for (const mesh of [this.arms, this.legs]) for (const k of [0, 1]) mesh.setColorAt(i * 2 + k, TAILS[i]);
    }
  }

  reset(x: number): void { for (let i = 0; i < MOST; i += 1) { this.xs[i] = x; this.here[i] = 0; } }

  /** A stick from a to b in the butler's own space. */
  private stick(mesh: THREE.InstancedMesh, i: number): void {
    stretch(this.bone, this.a, this.b);
    this.bone.updateMatrix();
    mesh.setMatrixAt(i, this.matrix.multiplyMatrices(this.base.matrix, this.bone.matrix));
  }

  private blob(mesh: THREE.InstancedMesh, i: number, x: number, y: number, z: number, pitch = 0, roll = 0, tall = 1): void {
    this.local.position.set(x, y, z);
    this.local.rotation.set(pitch, 0, roll);
    this.local.scale.set(1, tall, 1);
    this.local.updateMatrix();
    mesh.setMatrixAt(i, this.matrix.multiplyMatrices(this.base.matrix, this.local.matrix));
  }

  update(dt: number, mood: CrowdMood): void {
    const t = mood.time;
    const strain = Math.max(mood.charge, mood.strike);
    for (let i = 0; i < mood.count; i += 1) {
      const shape = SHAPES[i];
      // They arrive one after another, bounding in from the walls.
      this.here[i] = Math.min(1, this.here[i] + (i === 0 || this.here[i - 1] > 0.25 ? dt * 2 : 0));
      const come = 1 - smooth(0, 1, this.here[i]);
      const from = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      const leaderX = i < 2 ? mood.x : this.xs[i - 2];
      const wanted = clamp(leaderX + from * (row === 0 ? BESIDE : mood.fan), -WIDEST, WIDEST);
      this.xs[i] += (wanted - this.xs[i]) * ease(11, dt);
      const conga = Math.sin(t * 6 - i * 0.9) * (0.1 + row * 0.05) * (1 - mood.down);
      const z = mood.z - row * APART - (from > 0 ? 0.3 : 0);
      const x = this.xs[i] + conga + from * 8.5 * come + mood.side * mood.charge * 0.08 * row;
      if (from < 0) this.tail.set(x, 0, z);
      // Down like a row of books when the rug does not come, and up again.
      const gone = mood.tumbled - row * 0.09;
      const fallen = gone > 0 ? smooth(0, 0.22, gone) * (1 - smooth(0.6, 0.95, gone)) : 0;
      const flat = Math.max(fallen, mood.down);
      const hop = mood.hopAt(z) * (1 - mood.down) + Math.sin(come * Math.PI) * 1.6 + mood.gloat * Math.abs(Math.sin(t * 9 + i)) * 0.5;
      const pitch = -0.2 - strain * 0.35 - flat * 1.2;
      this.base.position.set(x, hop + Math.abs(Math.sin(t * 11 + i * 1.3)) * 0.07 * (1 - flat) + flat * 0.25, z);
      this.base.rotation.set(pitch, Math.atan2(leaderX - this.xs[i], APART) * (1 - mood.down * 0.6), -mood.side * mood.charge * 0.35 + conga * 0.5);
      this.base.scale.set(shape.wide * SIZE, shape.tall * SIZE, shape.wide * SIZE * 0.9);
      this.base.updateMatrix();
      this.suits.setMatrixAt(i, this.base.matrix);
      this.fronts.setMatrixAt(i, this.base.matrix);
      this.blob(this.heads, i, 0, 2.25 + Math.abs(Math.sin(t * 11 + i)) * 0.05, 0.05, 0.2 + strain * 0.2, Math.sin(t * 9 + i * 2) * 0.14 * (1 + strain), clamp(shape.wide / shape.tall, 0.8, 1.5));
      const up = Math.max(fallen, mood.gloat, come > 0.02 ? 1 : 0);
      for (let k = 0; k < 2; k += 1) {
        const side = k === 0 ? -1 : 1;
        const at = i * 2 + k;
        const flap = Math.sin(t * 15 + i + k * 2);
        this.a.set(side * 0.36, 1.68, 0);
        this.b.set(side * mix(0.34, 0.85, up), mix(1.2, 2.3 + flap * 0.35, up), mix(1.05, 0.2, up));
        this.stick(this.arms, at);
        this.blob(this.hands, at, this.b.x, this.b.y, this.b.z);
        const stride = t * (5 + mood.speed * 0.9) + k * Math.PI + i * 1.1;
        const running = Math.min(1, mood.speed / 4) * (1 - flat);
        this.a.set(side * 0.16, 0.95, -0.02);
        this.b.set(
          side * (0.2 + flat * 0.15),
          mix(0.1 + mix(0, 0.4, Math.max(0, Math.sin(stride))) * running, 0.35, flat),
          mix(Math.cos(stride) * 0.55 * running, 0.6 + flap * 0.25, flat),
        );
        this.stick(this.legs, at);
        this.blob(this.shoes, at, this.b.x, this.b.y, this.b.z + 0.1);
      }
    }
    for (const mesh of this.all) {
      mesh.count = mood.count * (mesh.instanceMatrix.count / MOST);
      mesh.visible = mood.count > 0;
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
