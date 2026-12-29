// Small helpers for making shapes: a mesh in one call, a limb between two points, and the light every surface reflects.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export function part(parentGroup: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parentGroup.add(mesh);
  return mesh;
}

const UP = new THREE.Vector3(0, 1, 0);
const along = new THREE.Vector3();

/** Lays a limb one unit long (a capsule standing on y) between two points of its parent. */
export function stretch(limb: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3): void {
  along.subVectors(to, from);
  const length = Math.max(0.001, along.length());
  limb.position.addVectors(from, to).multiplyScalar(0.5);
  limb.quaternion.setFromUnitVectors(UP, along.divideScalar(length));
  limb.scale.set(1, length, 1);
}

export function limb(parentGroup: THREE.Object3D, radius: number, material: THREE.Material): THREE.Mesh {
  return part(parentGroup, new THREE.CylinderGeometry(radius, radius, 1, 10), material);
}

/** One googly eye: a white ball and a pupil that can slide about on it. */
export interface Eye { group: THREE.Group; pupil: THREE.Mesh }

export function googlyEye(parentGroup: THREE.Object3D, radius: number, white: THREE.Material, black: THREE.Material, x: number, y: number, z: number): Eye {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parentGroup.add(group);
  part(group, new THREE.SphereGeometry(radius, 18, 14), white);
  const pupil = part(group, new THREE.SphereGeometry(radius * 0.52, 14, 10), black, 0, 0, radius * 0.62);
  pupil.castShadow = false;
  return { group, pupil };
}

/** What the whole hall is reflected by: warm chandeliers above, plum floor below, one green and one red glow. */
export function ballroomLight(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const height = dome.getAttribute('position');
  const colours = new Float32Array(height.count * 3);
  for (let i = 0; i < height.count; i += 1) {
    const t = height.getY(i) / 40 + 0.5;
    colours[i * 3] = 0.16 + t * 0.5;
    colours[i * 3 + 1] = 0.1 + t * 0.4;
    colours[i * 3 + 2] = 0.16 + t * 0.3;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const lamp = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number) => {
    const material = new THREE.MeshBasicMaterial();
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  lamp(0, 14, -6, 3, 9, 6.5, 3.5);
  lamp(0, 14, 8, 3, 9, 6.5, 3.5);
  lamp(-15, 3, 0, 2.5, 0.6, 5, 1.2);
  lamp(15, 3, 0, 2.5, 6, 0.7, 0.6);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  return texture;
}
