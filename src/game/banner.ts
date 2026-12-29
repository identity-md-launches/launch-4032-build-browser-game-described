// The name of the show, strung across the hall every so often. It is hoisted out of the way as the rug gets there.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { HALF_WIDTH } from './hall';
import { smooth } from './rules';
import { bannerTexture, mottled, weave } from './textures';

const EVERY = 63;
const FIRST = 24;
const WIDE = 11;
const TALL = 2;
const HEIGHT = 5.4;
const SHOWN = 2;

export interface Banners { group: THREE.Group; /** early: hoist them sooner, over the giant's head. */ update(distance: number, clock: number, early: boolean): void }

export function buildBanners(kit: Kit): Banners {
  const group = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({ map: bannerTexture(kit), bumpMap: weave(kit, 48), bumpScale: 0.5, roughness: 0.85, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.12 });
  const cord = new THREE.MeshStandardMaterial({ map: mottled(kit, '#e0a63c', 0.14, 96), roughness: 0.6 });
  const banners: Array<{ hang: THREE.Group; sheet: THREE.PlaneGeometry }> = [];
  for (let i = 0; i < SHOWN; i += 1) {
    const hang = new THREE.Group();
    const sheet = new THREE.PlaneGeometry(WIDE, TALL, 28, 2);
    const mesh = new THREE.Mesh(sheet, cloth);
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    hang.add(mesh);
    for (const side of [-1, 1]) {
      const reach = HALF_WIDTH - WIDE / 2;
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, reach, 6), cord);
      rope.rotation.z = Math.PI / 2;
      rope.position.set(side * (WIDE / 2 + reach / 2), TALL / 2 - 0.1, 0);
      hang.add(rope);
    }
    group.add(hang);
    banners.push({ hang, sheet });
  }

  return {
    group,
    update(distance, clock, early) {
      const next = Math.max(0, Math.ceil((distance - FIRST) / EVERY));
      for (let i = 0; i < SHOWN; i += 1) {
        const { hang, sheet } = banners[i];
        const z = distance - (FIRST + (next + i) * EVERY);
        hang.position.set(0, HEIGHT + (early ? smooth(-36, -24, z) : smooth(-15, -7, z)) * 5, z);
        hang.visible = z < -5 && z > -84;
        const at = sheet.getAttribute('position');
        for (let k = 0; k < at.count; k += 1) at.setZ(k, Math.sin(at.getX(k) * 1.1 + clock * 5 + i) * 0.16 + Math.sin(at.getX(k) * 2.3 - clock * 7) * 0.05);
        at.needsUpdate = true;
        sheet.computeVertexNormals();
      }
    },
  };
}
