// Five little paper moons that circle the head of a rider who has met the floor.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { crescentShape } from './moons';
import { lumps, mottled } from './textures';

const COUNT = 5;

export class Dizzy {
  readonly mesh: THREE.InstancedMesh;
  private readonly place = new THREE.Object3D();

  constructor(kit: Kit) {
    this.mesh = new THREE.InstancedMesh(
      crescentShape(true),
      new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffc93a', 0.08, 97), bumpMap: lumps(kit, 98, 20), bumpScale: 2, roughness: 0.7, emissive: 0xffb51f, emissiveIntensity: 0.45 }),
      COUNT,
    );
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }

  /** since is seconds from the bump. Below zero there is nothing to be dizzy about. */
  update(since: number, clock: number, centre: THREE.Vector3): void {
    this.mesh.visible = since > 0;
    if (since <= 0) return;
    const grown = Math.min(1, since * 3);
    for (let i = 0; i < COUNT; i += 1) {
      const angle = clock * 4.2 + (i / COUNT) * Math.PI * 2;
      const out = 0.95 * grown;
      this.place.position.set(centre.x + Math.cos(angle) * out, centre.y + 0.62 + Math.sin(clock * 7 + i * 2) * 0.09, centre.z + Math.sin(angle) * out * 0.6);
      this.place.rotation.set(0, Math.sin(clock * 3 + i) * 0.5, clock * 2 + i);
      this.place.scale.setScalar(0.3 * grown);
      this.place.updateMatrix();
      this.mesh.setMatrixAt(i, this.place.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
