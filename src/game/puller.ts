// The someone: a butler in tails, running backwards, who would like the rug back.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { googlyEye, limb, part, stretch, type Eye } from './build';
import { mix } from './rules';
import { lumps, mottled, weave } from './textures';

export interface PullerMood {
  time: number;
  /** Which way the yank being wound up will go, and how far wound up it is. */
  side: number;
  charge: number;
  /** 1 just after a yank, fading to 0. */
  strike: number;
  /** Rides past the yank without falling: he cannot believe it. */
  shock: number;
  /** 0 running, 1 flat on his back. */
  down: number;
  /** Laughing with his arms full of rug. */
  gloat: number;
  /** Metres per second of the hall, for the legs. */
  speed: number;
  /** What he holds, from where he stands: the front of the rug, or the last butler's waist. */
  hold: { x: number; y: number; z: number; spread: number };
}

/** He is a big butler: tall enough to be seen over the hat. */
const SIZE = 1.28;
const CALM = new THREE.Color(0xffd3b0);
const FURIOUS = new THREE.Color(0xff4a3a);

export class Puller {
  readonly group = new THREE.Group();
  /** Where he holds the rug, in the space of the scene. */
  readonly grab = new THREE.Vector3();
  private readonly tilt = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly skin: THREE.MeshStandardMaterial;
  private readonly eyes: Eye[] = [];
  private readonly brows: THREE.Mesh[] = [];
  private readonly teeth: THREE.Mesh;
  private readonly mouth: THREE.Mesh;
  private readonly arms: THREE.Mesh[] = [];
  private readonly hands: THREE.Mesh[] = [];
  private readonly legs: THREE.Mesh[] = [];
  private readonly shoes: THREE.Mesh[] = [];
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly c = new THREE.Vector3();

  /** size 1.28 is a big butler, seen over the hat. The giant is the same man, larger. */
  constructor(kit: Kit, private readonly size = SIZE) {
    const cloth = weave(kit, 44);
    const pores = lumps(kit, 51, 14);
    this.skin = new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffffff', 0.05, 52), color: CALM, bumpMap: pores, bumpScale: 0.5, roughness: 0.45 });
    const tails = new THREE.MeshStandardMaterial({ map: mottled(kit, '#4a3a8c', 0.1, 53), bumpMap: cloth, bumpScale: 0.7, roughness: 0.8 });
    const linen = new THREE.MeshStandardMaterial({ map: mottled(kit, '#fffaf0', 0.04, 54), bumpMap: cloth, bumpScale: 0.4, roughness: 0.8 });
    const dark = new THREE.MeshStandardMaterial({ map: mottled(kit, '#1b1424', 0.08, 55), bumpMap: pores, bumpScale: 0.3, roughness: 0.3 });
    const tie = new THREE.MeshStandardMaterial({ map: mottled(kit, '#ff3f6c', 0.08, 56), bumpMap: cloth, bumpScale: 0.4, roughness: 0.6 });

    this.group.scale.setScalar(size);
    this.group.add(this.tilt);
    // He faces the rider: +z.
    const chest = part(this.tilt, new THREE.CylinderGeometry(0.36, 0.3, 0.95, 20), tails, 0, 1.35, 0);
    chest.scale.z = 0.8;
    const front = part(this.tilt, new THREE.SphereGeometry(0.28, 18, 14), linen, 0, 1.42, 0.12);
    front.scale.set(0.75, 1.5, 0.8);
    for (const side of [-1, 1]) {
      const bow = part(this.tilt, new THREE.ConeGeometry(0.13, 0.24, 10), tie, side * 0.12, 1.84, 0.3);
      bow.rotation.z = side * Math.PI / 2;
      const tail = part(this.tilt, new THREE.BoxGeometry(0.24, 0.8, 0.05), tails, side * 0.17, 0.72, -0.26);
      tail.rotation.x = 0.35;
    }
    this.head.position.set(0, 2.25, 0.05);
    this.tilt.add(this.head);
    const skull = part(this.head, new THREE.SphereGeometry(0.42, 26, 20), this.skin);
    skull.scale.set(0.92, 1.18, 0.95);
    this.eyes.push(googlyEye(this.head, 0.14, linen, dark, -0.15, 0.1, 0.33), googlyEye(this.head, 0.14, linen, dark, 0.15, 0.1, 0.33));
    const nose = part(this.head, new THREE.SphereGeometry(0.11, 14, 10), this.skin, 0, -0.05, 0.45);
    nose.scale.set(0.9, 1.3, 1.2);
    this.mouth = part(this.head, new THREE.SphereGeometry(0.17, 16, 12), dark, 0, -0.29, 0.32);
    this.teeth = part(this.head, new THREE.BoxGeometry(0.24, 0.09, 0.05), linen, 0, -0.27, 0.42);
    for (const side of [-1, 1]) {
      const brow = part(this.head, new THREE.CapsuleGeometry(0.045, 0.2, 4, 8), dark, side * 0.16, 0.3, 0.36);
      brow.rotation.z = Math.PI / 2;
      this.brows.push(brow);
      const curl = part(this.head, new THREE.TorusGeometry(0.11, 0.035, 8, 16, Math.PI * 1.4), dark, side * 0.22, -0.13, 0.4);
      curl.rotation.z = side > 0 ? Math.PI * 0.95 : -Math.PI * 0.35;
      part(this.head, new THREE.SphereGeometry(0.14, 12, 10), dark, side * 0.37, 0.05, -0.08);
      const ear = part(this.head, new THREE.SphereGeometry(0.11, 10, 8), this.skin, side * 0.41, 0, 0.02);
      ear.scale.x = 0.5;
      this.arms.push(limb(this.group, 0.1, tails));
      this.hands.push(part(this.group, new THREE.SphereGeometry(0.15, 14, 10), linen));
      this.legs.push(limb(this.group, 0.12, tails));
      const shoe = part(this.group, new THREE.SphereGeometry(0.17, 14, 10), dark);
      shoe.scale.set(0.8, 0.6, 1.6);
      this.shoes.push(shoe);
    }
  }

  update(mood: PullerMood): void {
    const t = mood.time;
    const strain = Math.max(mood.charge, mood.strike);
    const swing = mood.side * (mood.charge * 0.5 - mood.strike * 0.15);
    // Running backwards he leans away from the rug, and further as he winds up.
    this.tilt.position.set(0, mood.down * 0.35 + Math.abs(Math.sin(t * 11)) * 0.08 * (1 - mood.down), 0);
    this.tilt.rotation.set(-0.22 - strain * 0.3 - mood.down * 1.2, 0, -swing);
    this.head.rotation.set(0.2 + strain * 0.2 - mood.gloat * 0.35, 0, swing * 0.6 + Math.sin(t * (7 + strain * 40)) * 0.05 * (1 + strain));
    this.skin.color.copy(CALM).lerp(FURIOUS, Math.min(1, strain + mood.gloat * 0.2));
    const agape = Math.max(mood.shock, mood.gloat * (0.6 + 0.4 * Math.sin(t * 18)), mood.down);
    this.mouth.scale.set(1 + strain * 0.35 - agape * 0.15, 0.55 + agape * 0.95, 0.6);
    this.teeth.scale.set(1 + strain * 0.35, 1 + strain * 0.6, 1);
    this.teeth.visible = agape < 0.4;
    for (let i = 0; i < 2; i += 1) {
      const side = i === 0 ? -1 : 1;
      const cross = 0.25 + strain * 0.45 - mood.shock * 0.9;
      this.brows[i].rotation.z = Math.PI / 2 + side * cross;
      this.brows[i].position.y = 0.3 + mood.shock * 0.12 - strain * 0.03;
      this.eyes[i].group.scale.setScalar(1 + mood.shock * 0.5);
      this.eyes[i].pupil.position.set(-mood.side * mood.charge * 0.05 + mood.down * Math.cos(t * 8 + i * 2) * 0.05, -0.03 + mood.down * Math.sin(t * 8 + i * 2) * 0.05, 0.09);

      const { a, b } = this;
      a.set(side * 0.36, 1.68, -0.3 * strain).applyEuler(this.tilt.rotation);
      a.y += this.tilt.position.y;
      if (mood.down > 0.5) b.set(side * 0.95, 0.2 + Math.sin(t * 5 + i) * 0.08, -1.2);
      else b.set((mood.hold.x + side * mood.hold.spread) / this.size, mood.hold.y / this.size, mood.hold.z / this.size);
      stretch(this.arms[i], a, b);
      this.hands[i].position.copy(b);

      const stride = t * (5 + mood.speed * 0.9) + i * Math.PI;
      const running = Math.min(1, mood.speed / 4) * (1 - mood.down);
      a.set(side * 0.16, 0.92 - mood.down * 0.55, -0.1);
      b.set(side * 0.2, mix(0.1, 0.42, Math.max(0, Math.sin(stride))) * running + 0.1, Math.cos(stride) * 0.55 * running + 0.1);
      if (mood.down > 0) b.lerp(this.c.set(side * 0.35, 0.75 + Math.sin(t * 9 + i * 2) * 0.12, 0.75), mood.down);
      stretch(this.legs[i], a, b);
      this.shoes[i].position.set(b.x, b.y, b.z + 0.1);
      this.shoes[i].rotation.x = -mood.down * 1.3;
    }
    this.group.updateMatrixWorld();
    this.grab.set(0, 1.9, 0.4).applyMatrix4(this.group.matrixWorld);
  }
}
