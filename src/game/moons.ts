// Paper moons on strings. Pale ones hang at arm's height, gold ones where only a hop reaches.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Moon } from './course';
import { CEILING } from './hall';
import { clamp } from './rules';
import { lumps, mottled } from './textures';

const POOL = 30;
export const MOON_HEIGHT = 2.55;
export const GOLD_HEIGHT = 3.75;
export const GIANT_HEIGHT = 4.7;
const GIANT_SIZE = 4.6;
/** Moons get bigger as the round goes on: this is how much, at the end of the hall. */
const SWELL = 0.45;
const HALL_RUN = 360;
const PAPER = new THREE.Color(0xfff1cf);
const GOLD = new THREE.Color(0xffb51f);

export interface Moons { group: THREE.Group; update(distance: number, clock: number, moons: Moon[]): void }

/** The cut-out every moon in the game is made of. Small ones, of which there are many, do without the soft edge. */
export function crescentShape(small = false): THREE.ExtrudeGeometry {
  const crescent = new THREE.Shape();
  crescent.absarc(0, 0, 0.62, Math.PI * 0.32, Math.PI * 1.68, false);
  crescent.absarc(0.3, 0, 0.545, Math.PI * 1.55, Math.PI * 0.45, true);
  const cut = new THREE.ExtrudeGeometry(crescent, { depth: 0.1, bevelEnabled: !small, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: small ? 6 : 20 });
  cut.translate(0.1, 0, -0.05);
  return cut;
}

export function buildMoons(kit: Kit): Moons {
  const group = new THREE.Group();
  const cut = crescentShape();
  const crease = lumps(kit, 71, 30);
  const paper = new THREE.InstancedMesh(cut, new THREE.MeshStandardMaterial({ map: mottled(kit, '#ffffff', 0.06, 72), bumpMap: crease, bumpScale: 3, roughness: 0.8, emissive: 0xffc870, emissiveIntensity: 0.28 }), POOL);
  const eyeShape = new THREE.SphereGeometry(0.055, 8, 8);
  eyeShape.translate(-0.24, 0.14, 0.1);
  const eye = new THREE.InstancedMesh(eyeShape, new THREE.MeshStandardMaterial({ map: mottled(kit, '#2a1530', 0.05, 73), roughness: 0.4 }), POOL);
  const thread = new THREE.CylinderGeometry(0.018, 0.018, 1, 5);
  thread.translate(0, 0.5, 0);
  const string = new THREE.InstancedMesh(thread, new THREE.MeshStandardMaterial({ map: mottled(kit, '#fff6e0', 0.05, 74), roughness: 0.9 }), POOL);
  for (const mesh of [paper, eye, string]) { mesh.castShadow = mesh !== string; mesh.frustumCulled = false; group.add(mesh); }
  const place = new THREE.Object3D();
  const line = new THREE.Object3D();

  return {
    group,
    update(distance, clock, moons) {
      let i = 0;
      for (const moon of moons) {
        if (i >= POOL) break;
        const z = distance - moon.at;
        if (z > 2.4 || z < -72 || moon.state === 'grabbed') continue;
        const swing = Math.sin(clock * 2.2 + moon.at) * 0.16;
        const y = moon.giant ? GIANT_HEIGHT : moon.gold ? GOLD_HEIGHT : MOON_HEIGHT;
        // One that was missed folds away before it can fill the camera.
        const size = (moon.giant ? GIANT_SIZE : (moon.gold ? 1.3 : 1.05) * (1 + SWELL * Math.min(1, moon.at / HALL_RUN))) * clamp((2.4 - z) / 1.6, 0.001, 1);
        place.position.set(moon.x + swing * 0.5, y, z);
        place.rotation.set(0, Math.sin(clock * 1.4 + moon.at * 2) * (moon.giant ? 0.15 : 0.5), swing + 0.2);
        place.scale.setScalar(size);
        place.updateMatrix();
        paper.setMatrixAt(i, place.matrix);
        eye.setMatrixAt(i, place.matrix);
        paper.setColorAt(i, moon.gold ? GOLD : PAPER);
        line.position.set(moon.x + swing * 0.5, y + 0.6 * size, z);
        line.rotation.set(0, 0, swing * 0.1);
        line.scale.set(moon.giant ? 4 : 1, Math.max(0.1, CEILING - y - 0.6 * size), moon.giant ? 4 : 1);
        line.updateMatrix();
        string.setMatrixAt(i, line.matrix);
        i += 1;
      }
      for (const mesh of [paper, eye, string]) { mesh.count = i; mesh.instanceMatrix.needsUpdate = true; }
      if (paper.instanceColor) paper.instanceColor.needsUpdate = true;
    },
  };
}
