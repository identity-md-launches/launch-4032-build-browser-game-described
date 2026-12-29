// The ballroom. The rider stays at the origin and the hall runs past: every bay is the same, so
// the bays only ever move by less than one bay and then start again.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { SLOT } from './rules';
import { floorSurface, lumps, mottled, wallSurface, windowTexture } from './textures';

export const HALF_WIDTH = 7.6;
export const CEILING = 9.5;
const BAY = SLOT * 2;
const BAYS = 8;

export interface Hall { group: THREE.Group; update(distance: number, time: number): void }

export function buildHall(kit: Kit): Hall {
  const group = new THREE.Group();
  const length = BAY * BAYS;
  const middle = BAY * 1.5 - length / 2;

  const floorPaint = floorSurface(kit);
  floorPaint.map.repeat.set((HALF_WIDTH * 2) / 3.5, length / 3.5);
  floorPaint.bump.repeat.copy(floorPaint.map.repeat);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(HALF_WIDTH * 2, length),
    new THREE.MeshStandardMaterial({ map: floorPaint.map, bumpMap: floorPaint.bump, bumpScale: 1.2, roughness: 0.34, metalness: 0.05 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = middle;
  floor.receiveShadow = true;
  group.add(floor);

  const bays = new THREE.Group();
  group.add(bays);
  const place = new THREE.Object3D();
  /** The same thing once in every bay, at each of the places given. */
  const everyBay = (geometry: THREE.BufferGeometry, material: THREE.Material, places: Array<{ x: number; y: number; z: number; turn?: number }>, shadow = false) => {
    const mesh = new THREE.InstancedMesh(geometry, material, BAYS * places.length);
    let i = 0;
    for (let bay = 0; bay < BAYS; bay += 1) {
      for (const at of places) {
        place.position.set(at.x, at.y, at.z + BAY - bay * BAY);
        place.rotation.set(0, at.turn ?? 0, 0);
        place.updateMatrix();
        mesh.setMatrixAt(i, place.matrix);
        i += 1;
      }
    }
    mesh.receiveShadow = true;
    mesh.castShadow = shadow;
    mesh.frustumCulled = false;
    bays.add(mesh);
    return mesh;
  };
  const bothSides = (inset: number, y: number, z: number) => [
    { x: -HALF_WIDTH + inset, y, z, turn: Math.PI / 2 },
    { x: HALF_WIDTH - inset, y, z, turn: -Math.PI / 2 },
  ];

  const wallPaint = wallSurface(kit);
  everyBay(new THREE.PlaneGeometry(BAY, CEILING), new THREE.MeshStandardMaterial({ map: wallPaint.map, bumpMap: wallPaint.bump, bumpScale: 2, roughness: 0.78 }), bothSides(0, CEILING / 2, 0));

  const plaster = lumps(kit, 5, 16);
  const stone = new THREE.MeshStandardMaterial({ map: mottled(kit, '#efe0c4', 0.12, 21), bumpMap: plaster, bumpScale: 1, roughness: 0.6 });
  const brass = new THREE.MeshStandardMaterial({ map: mottled(kit, '#e0a63c', 0.14, 22), bumpMap: plaster, bumpScale: 0.6, roughness: 0.32, metalness: 0.75 });
  const pillars = [...bothSides(0.25, 0, -BAY / 2), ...bothSides(0.25, 0, 0)];
  const shaft = new THREE.CylinderGeometry(0.42, 0.5, CEILING - 1.4, 18);
  shaft.translate(0, CEILING / 2, 0);
  everyBay(shaft, stone, pillars, false);
  const collar = new THREE.LatheGeometry([[0.02, 0], [0.78, 0], [0.78, 0.35], [0.6, 0.5], [0.66, 0.62], [0.5, 0.78]].map(([r, y]) => new THREE.Vector2(r, y)), 18);
  everyBay(collar, brass, pillars);
  const crown = new THREE.LatheGeometry([[0.44, 0], [0.62, 0.2], [0.55, 0.32], [0.9, 0.75], [0.9, 0.95]].map(([r, y]) => new THREE.Vector2(r, y)), 18);
  crown.translate(0, CEILING - 1.05, 0);
  everyBay(crown, brass, pillars);
  everyBay(new THREE.BoxGeometry(BAY, 0.6, 0.7), brass, bothSides(0.2, CEILING - 0.2, 0));

  // Tall windows with the night behind them, and curtains.
  const night = windowTexture(kit);
  const glass = new THREE.MeshStandardMaterial({ map: night, emissiveMap: night, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.25, bumpMap: plaster, bumpScale: 0.2 });
  everyBay(new THREE.PlaneGeometry(2.4, 4.4), glass, [...bothSides(0.03, 5.2, -BAY / 4), ...bothSides(0.03, 5.2, BAY / 4)]);
  const folds = new THREE.PlaneGeometry(0.95, 5.1, 18, 1);
  const fold = folds.getAttribute('position');
  for (let i = 0; i < fold.count; i += 1) fold.setZ(i, 0.16 + Math.sin(fold.getX(i) * 26) * 0.09);
  folds.computeVertexNormals();
  const velvet = new THREE.MeshStandardMaterial({ map: mottled(kit, '#8f1d3c', 0.12, 23), bumpMap: plaster, bumpScale: 0.5, roughness: 0.85, side: THREE.DoubleSide });
  const curtains: Array<{ x: number; y: number; z: number; turn: number }> = [];
  for (const z of [-BAY / 4, BAY / 4]) for (const side of [-1.35, 1.35]) curtains.push(...bothSides(0.04, 5.1, z + side));
  everyBay(folds, velvet, curtains);

  const ceilingPaint = mottled(kit, '#3a2238', 0.1, 24);
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(HALF_WIDTH * 2, length), new THREE.MeshStandardMaterial({ map: ceilingPaint, bumpMap: plaster, bumpScale: 1, roughness: 0.9 }));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, CEILING, middle);
  group.add(ceiling);
  everyBay(new THREE.BoxGeometry(HALF_WIDTH * 2, 0.45, 0.5), stone, [{ x: 0, y: CEILING - 0.2, z: 0 }, { x: 0, y: CEILING - 0.2, z: -BAY / 2 }]);

  // Chandeliers: a brass hoop on a chain with a ring of little lights.
  const hoop = new THREE.TorusGeometry(1.25, 0.09, 10, 36);
  hoop.rotateX(Math.PI / 2);
  const hang = [{ x: 0, y: 7.9, z: -BAY / 4 }];
  everyBay(hoop, brass, hang);
  const chain = new THREE.CylinderGeometry(0.035, 0.035, 1.8, 6);
  chain.translate(0, 0.9, 0);
  everyBay(chain, brass, hang);
  const bulbs: Array<{ x: number; y: number; z: number }> = [];
  for (let i = 0; i < 10; i += 1) { const a = (i / 10) * Math.PI * 2; bulbs.push({ x: Math.cos(a) * 1.25, y: 8.12, z: Math.sin(a) * 1.25 - BAY / 4 }); }
  const bulb = new THREE.SphereGeometry(0.11, 8, 8);
  bulb.scale(1, 1.7, 1);
  const flame = new THREE.MeshStandardMaterial({ color: 0x442200, emissive: 0xffc56b, emissiveIntensity: 3 });
  everyBay(bulb, flame, bulbs);

  return {
    group,
    update(distance, time) {
      bays.position.z = distance % BAY;
      floorPaint.map.offset.y = (distance / 3.5) % 1;
      floorPaint.bump.offset.y = floorPaint.map.offset.y;
      flame.emissiveIntensity = 3 + Math.sin(time * 11) * 0.3;
    },
  };
}
