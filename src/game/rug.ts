// The rug: one sheet of cloth that is bent afresh every frame. It bucks, humps up over fallen candles
// and is dragged about by its front edge.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { CANDLE_RADIUS, smooth } from './rules';
import { rugSurface } from './textures';

export const RUG_FRONT = -3.4;
const RUG_BACK = 2.3;
const WIDTH = 2.7;
const ACROSS = 14;
const ALONG = 44;

export interface RugPose {
  time: number;
  /** How hard it is bucking, metres of wave. */
  buck: number;
  lean: number;
  /** The hump that runs down the rug when it is yanked: where it is, and how tall. */
  humpAt: number;
  hump: number;
  /** How far the front edge has been dragged to one side. */
  drag: number;
  /** Height of the front edge, in the puller's hands. */
  hold: number;
  /** Fallen candles under the rug: how far along, and the part across that they cover (in the rug's own x). */
  bumps: Array<{ z: number; from: number; to: number }>;
}

export class Rug {
  readonly mesh: THREE.Mesh;
  readonly pose: RugPose = { time: 0, buck: 0.2, lean: 0, humpAt: 9, hump: 0, drag: 0, hold: 1, bumps: [] };
  private readonly geometry: THREE.PlaneGeometry;

  constructor(kit: Kit) {
    const paint = rugSurface(kit);
    paint.bump.repeat.set(4, 8);
    this.geometry = new THREE.PlaneGeometry(WIDTH, RUG_BACK - RUG_FRONT, ACROSS, ALONG);
    this.mesh = new THREE.Mesh(this.geometry, new THREE.MeshStandardMaterial({
      map: paint.map, bumpMap: paint.bump, bumpScale: 1.4, roughness: 0.92, side: THREE.DoubleSide, alphaTest: 0.5,
    }));
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.update();
  }

  /** Sideways shift of the cloth at a place along it. */
  shiftAt(z: number): number {
    const pose = this.pose;
    const front = smooth(1.2, RUG_FRONT, z);
    return pose.drag * front * front + Math.sin(z * 1.7 + pose.time * 7) * pose.buck * 0.16;
  }

  heightAt(x: number, z: number): number {
    const pose = this.pose;
    const saddle = 0.5 * Math.exp(-Math.pow((z - 0.15) / 0.8, 2)) * (1 - 0.12 * x * x);
    const ends = 0.35 + 0.65 * Math.min(1, Math.abs(z) / 2);
    const wave = pose.buck * (0.5 + 0.5 * Math.sin(z * 2.3 + pose.time * 10)) * ends;
    const gallop = Math.abs(Math.sin(pose.time * 5)) * pose.buck * 0.5;
    const hump = pose.hump * Math.exp(-Math.pow((z - pose.humpAt) / 0.5, 2));
    let bump = 0;
    for (const log of pose.bumps) {
      const under = smooth(log.from - 0.5, log.from + 0.2, x) * smooth(log.to + 0.5, log.to - 0.2, x);
      bump = Math.max(bump, under * CANDLE_RADIUS * 2.15 * Math.exp(-Math.pow((z - log.z) / 0.85, 2)));
    }
    const lift = smooth(-1.5, RUG_FRONT, z) * pose.hold;
    const roll = -x * pose.lean * 0.17;
    return Math.max(0.035, 0.07 + saddle + wave + gallop + hump + bump + lift + roll);
  }

  update(): void {
    const at = this.geometry.getAttribute('position');
    let i = 0;
    for (let row = 0; row <= ALONG; row += 1) {
      const z = RUG_FRONT + ((RUG_BACK - RUG_FRONT) * row) / ALONG;
      const bunch = 1 - 0.28 * smooth(-1.4, RUG_FRONT, z) * Math.min(1, this.pose.hold);
      const shift = this.shiftAt(z);
      for (let column = 0; column <= ACROSS; column += 1) {
        const x = (column / ACROSS - 0.5) * WIDTH;
        at.setXYZ(i, x * bunch + shift, this.heightAt(x, z), z);
        i += 1;
      }
    }
    at.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }
}
