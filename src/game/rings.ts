// Rings of light that spread over the floor: under a landing, a yank that missed, and anything heavy coming down.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { ringTexture } from './textures';

const POOL = 6;

export class Rings {
  readonly group = new THREE.Group();
  private readonly rings: Array<{ mesh: THREE.Mesh; paint: THREE.MeshBasicMaterial; age: number; life: number; size: number; bright: number }> = [];
  private next = 0;

  constructor(private readonly kit: Kit) {
    const map = ringTexture(kit);
    const flat = new THREE.PlaneGeometry(1, 1);
    flat.rotateX(-Math.PI / 2);
    for (let i = 0; i < POOL; i += 1) {
      const paint = new THREE.MeshBasicMaterial({ map, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      const mesh = new THREE.Mesh(flat, paint);
      mesh.visible = false;
      this.group.add(mesh);
      this.rings.push({ mesh, paint, age: 1, life: 1, size: 1, bright: 1 });
    }
  }

  spread(x: number, z: number, size: number, colour: THREE.Color, life = 0.45): void {
    const ring = this.rings[this.next];
    this.next = (this.next + 1) % POOL;
    ring.mesh.position.set(x, 0.06 + this.next * 0.004, z);
    ring.paint.color.copy(colour);
    ring.age = 0;
    ring.life = life;
    ring.size = size;
    ring.bright = this.kit.reducedMotion ? 0.35 : 0.65;
  }

  clear(): void { for (const ring of this.rings) ring.age = ring.life; }

  update(dt: number, drift: number): void {
    for (const ring of this.rings) {
      ring.age += dt;
      const t = Math.min(1, ring.age / ring.life);
      ring.mesh.visible = t < 1;
      ring.mesh.position.z += drift * dt * 0.35;
      ring.mesh.scale.setScalar(ring.size * (0.25 + 0.75 * (1 - (1 - t) * (1 - t))));
      ring.paint.opacity = ring.bright * (1 - t);
    }
  }
}
