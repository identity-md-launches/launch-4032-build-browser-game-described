// The rider: an egg in a shirt with a very large hat. Everything about them wobbles.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { googlyEye, limb, part, stretch, type Eye } from './build';
import { clamp, ease, mix } from './rules';
import { crescentShape } from './moons';
import { lumps, mottled, plaidTexture, weave } from './textures';

/** As many moons as fit on one back. */
const MOST_MOONS = 12;

export interface RiderMood {
  lean: number;
  /** 0 calm to 1 about to fall. */
  panic: number;
  /** Looking back over the shoulder at the player, 0 to 1. */
  lookBack: number;
  /** Both arms up. */
  cheer: number;
  /** Legs and arms thrashing, as when thrown. */
  flail: number;
  time: number;
}

export class Rider {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly hat = new THREE.Group();
  private readonly mouth: THREE.Mesh;
  private readonly eyes: Eye[] = [];
  private readonly arms: THREE.Mesh[] = [];
  private readonly hands: THREE.Mesh[] = [];
  private readonly thighs: THREE.Mesh[] = [];
  private readonly shins: THREE.Mesh[] = [];
  private readonly boots: THREE.Group[] = [];
  private readonly loot: THREE.InstancedMesh;
  private readonly sticker = new THREE.Object3D();
  private worn = 0;
  private grabbed = 0;
  private stuck = 1; // seconds since the last one stuck
  private squash = 0;
  private squashSpeed = 0;
  private hatLift = 0;
  private hatSpeed = 0;
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly c = new THREE.Vector3();

  constructor(kit: Kit) {
    const cloth = weave(kit, 40);
    const pores = lumps(kit, 41, 14);
    const shirt = new THREE.MeshStandardMaterial({ map: plaidTexture(kit), bumpMap: cloth, bumpScale: 0.6, roughness: 0.85 });
    const skin = new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffb27a', 0.05, 42), bumpMap: pores, bumpScale: 0.5, roughness: 0.55 });
    const denim = new THREE.MeshStandardMaterial({ map: mottled(kit, '#2f55b0', 0.14, 43), bumpMap: cloth, bumpScale: 0.8, roughness: 0.9 });
    const felt = new THREE.MeshStandardMaterial({ map: mottled(kit, '#f7ead2', 0.07, 44), bumpMap: pores, bumpScale: 0.8, roughness: 0.9, side: THREE.DoubleSide });
    const band = new THREE.MeshStandardMaterial({ map: mottled(kit, '#d42a55', 0.08, 45), bumpMap: cloth, bumpScale: 0.5, roughness: 0.7 });
    const leather = new THREE.MeshStandardMaterial({ map: mottled(kit, '#7a3b1d', 0.14, 46), bumpMap: pores, bumpScale: 1, roughness: 0.5 });
    const white = new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffffff', 0.02, 47), roughness: 0.18 });
    const black = new THREE.MeshStandardMaterial({ map: mottled(kit, '#16101c', 0.04, 48), roughness: 0.2 });

    this.group.add(this.body);
    const belly = part(this.body, new THREE.SphereGeometry(0.44, 24, 18), shirt, 0, 0.45, 0);
    belly.scale.set(1, 1.12, 0.92);
    const seat = part(this.body, new THREE.SphereGeometry(0.42, 22, 14, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), denim, 0, 0.32, 0);
    seat.scale.set(1.06, 0.9, 1);
    const belt = part(this.body, new THREE.TorusGeometry(0.435, 0.045, 8, 28), leather, 0, 0.32, 0);
    belt.rotation.x = Math.PI / 2;
    const scarf = part(this.body, new THREE.TorusGeometry(0.24, 0.09, 8, 20), band, 0, 0.92, 0);
    scarf.rotation.x = Math.PI / 2;

    this.head.position.set(0, 1.25, 0);
    this.body.add(this.head);
    // The face looks down the hall: -z.
    const face = new THREE.Group();
    face.rotation.y = Math.PI;
    this.head.add(face);
    const skull = part(face, new THREE.SphereGeometry(0.4, 26, 20), skin);
    skull.scale.set(1, 1.08, 0.96);
    this.eyes.push(googlyEye(face, 0.15, white, black, -0.15, 0.1, 0.32), googlyEye(face, 0.17, white, black, 0.16, 0.12, 0.31));
    part(face, new THREE.SphereGeometry(0.1, 14, 10), skin, 0, -0.03, 0.43);
    this.mouth = part(face, new THREE.SphereGeometry(0.13, 16, 12), black, 0, -0.24, 0.31);
    for (const side of [-1, 1]) {
      const whisker = part(face, new THREE.ConeGeometry(0.085, 0.42, 10), leather, side * 0.17, -0.14, 0.39);
      whisker.rotation.z = side * -1.9;
      const ear = part(face, new THREE.SphereGeometry(0.1, 10, 8), skin, side * 0.4, 0, 0);
      ear.scale.x = 0.6;
    }

    // The moons that are grabbed stick to the shirt, on the side the player sees.
    this.loot = new THREE.InstancedMesh(
      crescentShape(true),
      new THREE.MeshStandardMaterial({ map: mottled(kit, '#fff6dd', 0.05, 49), bumpMap: pores, bumpScale: 1, roughness: 0.75, emissive: 0xffe9b8, emissiveIntensity: 0.3 }),
      MOST_MOONS,
    );
    this.loot.count = 0;
    this.loot.castShadow = true;
    this.loot.frustumCulled = false;
    this.body.add(this.loot);

    this.hat.position.y = 0.28;
    this.head.add(this.hat);
    const brim = new THREE.RingGeometry(0.2, 0.78, 36, 5);
    brim.rotateX(-Math.PI / 2);
    const at = brim.getAttribute('position');
    for (let i = 0; i < at.count; i += 1) at.setY(i, Math.pow(Math.abs(at.getX(i)) / 0.78, 2) * 0.34);
    brim.computeVertexNormals();
    part(this.hat, brim, felt);
    const crown = part(this.hat, new THREE.LatheGeometry([[0.4, 0], [0.38, 0.25], [0.34, 0.46], [0.2, 0.54], [0, 0.44]].map(([r, y]) => new THREE.Vector2(r, y)), 28), felt);
    crown.scale.x = 0.9;
    const ribbon = part(this.hat, new THREE.CylinderGeometry(0.395, 0.405, 0.12, 28, 1, true), band, 0, 0.08, 0);
    ribbon.scale.x = 0.9;

    for (let i = 0; i < 2; i += 1) {
      this.arms.push(limb(this.body, 0.1, shirt));
      this.hands.push(part(this.body, new THREE.SphereGeometry(0.15, 14, 10), skin));
      this.thighs.push(limb(this.body, 0.14, denim));
      this.shins.push(limb(this.body, 0.12, denim));
      const boot = new THREE.Group();
      const toe = part(boot, new THREE.SphereGeometry(0.17, 14, 10), leather, 0, -0.05, -0.12);
      toe.scale.set(0.8, 0.7, 1.5);
      part(boot, new THREE.CylinderGeometry(0.15, 0.13, 0.26, 12), leather, 0, 0.08, 0.03);
      this.body.add(boot);
      this.boots.push(boot);
    }
  }

  /** The hat leaves the head by itself when the rider goes up or down in a hurry. */
  pop(speed: number): void { this.hatSpeed = Math.max(this.hatSpeed, speed); }

  /** Knocks the rider flat (above zero) or long and thin (below): they spring back like jelly. */
  squeeze(speed: number): void { this.squashSpeed += speed; }

  /** How many moons have been grabbed. Once the shirt is full the last one still jumps for each. */
  wear(count: number): void {
    const next = Math.min(MOST_MOONS, count);
    if (count > this.grabbed) this.stuck = 0;
    this.grabbed = count;
    this.worn = next;
    this.loot.count = next;
  }

  private stick(dt: number): void {
    this.stuck += dt;
    for (let i = 0; i < this.worn; i += 1) {
      // Round the back in a spiral, so they are spread out however many there are.
      const up = 0.86 - ((i * 0.618) % 1) * 1.25;
      const round = (((i * 0.382) % 1) - 0.5) * 2.5;
      const out = Math.sqrt(Math.max(0, 1 - up * up));
      this.sticker.position.set(Math.sin(round) * out * 0.47, 0.45 + up * 0.52, Math.cos(round) * out * 0.44);
      this.sticker.rotation.set(-up * 0.8, round, i * 1.7);
      const fresh = i === this.worn - 1 ? 1 + 1.6 * Math.exp(-this.stuck * 9) : 1;
      this.sticker.scale.setScalar(0.31 * fresh);
      this.sticker.updateMatrix();
      this.loot.setMatrixAt(i, this.sticker.matrix);
    }
    this.loot.instanceMatrix.needsUpdate = true;
  }

  /** Where the head is in the hall. */
  headAt(into: THREE.Vector3): THREE.Vector3 { return this.head.getWorldPosition(into); }

  /** onBack: lying down, so flat is front to back and not top to bottom. */
  private jelly(dt: number, onBack: boolean): void {
    // In small steps, or a slow frame would throw the spring further than it came.
    for (let i = 0; i < 4; i += 1) {
      this.squashSpeed += (-420 * this.squash - 13 * this.squashSpeed) * (dt / 4);
      this.squash = clamp(this.squash + this.squashSpeed * (dt / 4), -0.4, 0.5);
    }
    const wide = 1 + this.squash * 0.55;
    const flat = 1 - this.squash;
    this.body.scale.set(wide, onBack ? wide : flat, onBack ? flat : wide);
  }

  update(dt: number, mood: RiderMood): void {
    this.jelly(dt, mood.flail > 0);
    this.stick(dt);
    const t = mood.time;
    this.hatSpeed -= 26 * dt;
    this.hatLift += this.hatSpeed * dt;
    if (this.hatLift < 0) { this.hatLift = 0; this.hatSpeed = 0; }
    this.hat.position.y = 0.28 + this.hatLift;
    this.hat.rotation.z = -mood.lean * 0.18 + this.hatLift * 0.6 * Math.sin(t * 9);

    this.head.rotation.y += (mood.lookBack * 2.75 - this.head.rotation.y) * ease(11, dt);
    // The head stays level a little longer than the body does.
    this.head.rotation.z = mood.lean * 0.5 + Math.sin(t * 10) * 0.05;
    this.head.position.y = 1.25 + Math.sin(t * 10 + 0.8) * 0.03;
    const open = 0.35 + Math.max(mood.panic, mood.cheer, mood.flail) * 1.25;
    this.mouth.scale.set(0.8 + open * 0.35, open, 0.6);
    for (let i = 0; i < 2; i += 1) {
      const spin = t * (9 + i * 3) + i * 2;
      const wild = 0.02 + Math.max(mood.panic, mood.flail) * 0.045;
      this.eyes[i].pupil.position.x = Math.cos(spin) * wild;
      this.eyes[i].pupil.position.y = Math.sin(spin * 1.3) * wild;
      this.eyes[i].group.scale.setScalar(1 + mood.panic * 0.25);
    }

    const { a, b, c } = this;
    for (let i = 0; i < 2; i += 1) {
      const side = i === 0 ? -1 : 1;
      a.set(side * 0.36, 0.72, 0);
      // The left hand holds the rug, the right one waves. Cheering or thrown, both go up.
      const wave = Math.sin(t * (9 + mood.panic * 9) + i);
      const free = side > 0 ? 1 : Math.max(mood.cheer, mood.flail);
      b.set(
        mix(side * 0.3 + mood.lean * 0.1, side * (0.75 + wave * 0.18) - mood.lean * 0.5, free),
        mix(0.12, 1.35 + Math.cos(t * 11 + i * 2) * 0.16, free),
        mix(-0.62, -0.1 + wave * 0.12, free),
      );
      if (mood.flail > 0) b.set(side * (0.7 + wave * 0.25), 0.7 + Math.sin(t * 17 + i * 3) * 0.7 * mood.flail, Math.cos(t * 15 + i) * 0.5);
      stretch(this.arms[i], a, b);
      this.hands[i].position.copy(b);

      const kick = Math.max(mood.panic * 0.5, mood.flail) * Math.sin(t * 14 + i * Math.PI);
      a.set(side * 0.2, 0.24, -0.05);
      c.set(side * (0.66 + mood.flail * 0.1), 0.2 + kick * 0.25, -0.36 + kick * 0.2);
      stretch(this.thighs[i], a, c);
      b.set(side * (0.8 + Math.abs(kick) * 0.15), -0.3 + kick * 0.35, -0.12 + kick * 0.4);
      stretch(this.shins[i], c, b);
      this.boots[i].position.copy(b);
      this.boots[i].rotation.set(kick * 0.8, side * -0.35, 0);
    }
  }
}
