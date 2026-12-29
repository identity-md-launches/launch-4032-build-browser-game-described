// Scraps: torn paper from moons, dust, chips of wax and confetti. One pool, one draw.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { mottled } from './textures';

interface Scrap { x: number; y: number; z: number; vx: number; vy: number; vz: number; spin: number; angle: number; size: number; life: number; full: number; fall: number; drag: number }

export interface Burst { count: number; speed: number; up: number; size: number; life: number; fall: number; colours: THREE.Color[]; }

export class Scraps {
  readonly mesh: THREE.InstancedMesh;
  private readonly scraps: Scrap[] = [];
  private next = 0;
  private readonly place = new THREE.Object3D();

  constructor(private readonly kit: Kit, private readonly size = 260) {
    this.mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 0.12),
      new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffffff', 0.08, 81), roughness: 0.8, emissive: 0xffffff, emissiveIntensity: 0.08 }),
      size,
    );
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    const white = new THREE.Color(0xffffff);
    for (let i = 0; i < size; i += 1) {
      this.scraps.push({ x: 0, y: -9, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, angle: 0, size: 0, life: 0, full: 1, fall: 0, drag: 0 });
      this.mesh.setColorAt(i, white);
    }
    this.update(0, 0);
  }

  burst(x: number, y: number, z: number, what: Burst): void {
    const count = this.kit.quality === 'low' ? Math.ceil(what.count / 2) : what.count;
    for (let i = 0; i < count; i += 1) {
      const scrap = this.scraps[this.next];
      const around = Math.random() * Math.PI * 2;
      const out = what.speed * (0.4 + Math.random() * 0.6);
      scrap.x = x; scrap.y = y; scrap.z = z;
      scrap.vx = Math.cos(around) * out;
      scrap.vz = Math.sin(around) * out;
      scrap.vy = what.up * (0.4 + Math.random() * 0.9);
      scrap.spin = (Math.random() - 0.5) * 16;
      scrap.angle = Math.random() * 6;
      scrap.size = what.size * (0.6 + Math.random() * 0.8);
      scrap.full = what.life * (0.7 + Math.random() * 0.6);
      scrap.life = scrap.full;
      scrap.fall = what.fall;
      scrap.drag = 1.6;
      this.mesh.setColorAt(this.next, what.colours[Math.floor(Math.random() * what.colours.length)]);
      this.next = (this.next + 1) % this.size;
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  clear(): void { for (const scrap of this.scraps) scrap.life = 0; }

  /** drift is how fast the hall is running past: scraps are left behind with it. */
  update(dt: number, drift: number): void {
    for (let i = 0; i < this.scraps.length; i += 1) {
      const scrap = this.scraps[i];
      if (scrap.life > 0) {
        scrap.life -= dt;
        const slow = Math.exp(-scrap.drag * dt);
        scrap.vx *= slow; scrap.vz *= slow;
        scrap.vy -= scrap.fall * dt;
        scrap.x += scrap.vx * dt;
        scrap.y += scrap.vy * dt;
        scrap.z += (scrap.vz + drift) * dt;
        if (scrap.y < 0.05) { scrap.y = 0.05; scrap.vy *= -0.3; }
        scrap.angle += scrap.spin * dt;
      }
      const size = scrap.life > 0 ? scrap.size * Math.min(1, (scrap.life / scrap.full) * 2.5) : 0;
      this.place.position.set(scrap.x, scrap.y, scrap.z);
      this.place.rotation.set(scrap.angle, scrap.angle * 0.7, scrap.angle * 0.4);
      this.place.scale.setScalar(Math.max(0.0001, size));
      this.place.updateMatrix();
      this.mesh.setMatrixAt(i, this.place.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
