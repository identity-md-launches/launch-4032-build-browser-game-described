// The scene and everything in it, and how it is lit and drawn. The rules live in ride.ts; this only shows them.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Kit } from '../platform/kit/types';
import { ballroomLight } from './build';
import { buildBanners, type Banners } from './banner';
import { buildCandles, type Candles } from './candles';
import { Crowd } from './crowd';
import { Dizzy } from './dizzy';
import { buildHall, type Hall } from './hall';
import { buildMoons, type Moons } from './moons';
import { Scraps } from './particles';
import { Puller } from './puller';
import { Rider } from './rider';
import { Rings } from './rings';
import { Rug } from './rug';

/**
 * Caps how bright a single point can be before the glow is worked out. A highlight that catches one lamp
 * dead on can be hundreds of times too bright for one frame, and the glow would spread it over the view.
 */
const CAP = {
  name: 'Cap',
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 seen = texture2D(tDiffuse, vUv);
      // A comparison with a value that is not a number is false, so one comes out black.
      vec3 safe = vec3(seen.r > 0.0 ? seen.r : 0.0, seen.g > 0.0 ? seen.g : 0.0, seen.b > 0.0 ? seen.b : 0.0);
      gl_FragColor = vec4(min(safe, vec3(4.0)), 1.0);
    }`,
};

/** Tall enough that his head is up among the chandeliers. */
export const GIANT = 2.65;

export interface Stage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  hall: Hall;
  candles: Candles;
  moons: Moons;
  rug: Rug;
  rider: Rider;
  puller: Puller;
  /** The butler's friends, and the big one. */
  crowd: Crowd;
  giant: Puller;
  banners: Banners;
  rings: Rings;
  scraps: Scraps;
  dizzy: Dizzy;
  /** One lamp for everything that hits or is grabbed, in the colour of what it was. */
  flash: THREE.PointLight;
  render(renderer: THREE.WebGLRenderer): void;
}

export function buildStage(kit: Kit): Stage {
  const scene = new THREE.Scene();
  const haze = new THREE.Color(0x3b2140);
  scene.background = haze;
  scene.fog = new THREE.Fog(haze, 26, 84);
  scene.environment = ballroomLight(kit);
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 130);

  scene.add(new THREE.HemisphereLight(0xffe2bd, 0x5a2f55, 0.9));
  const sun = new THREE.DirectionalLight(0xffe0b0, 2.3);
  sun.position.set(-4.5, 12, 5);
  sun.target.position.set(0, 0, -4);
  sun.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -11;
  sun.shadow.camera.right = 11;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -12;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 34;
  sun.shadow.normalBias = 0.05;
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target);
  const green = new THREE.PointLight(0x4dff88, 22, 15, 1.8);
  green.position.set(-3.9, 3.6, -3);
  const red = new THREE.PointLight(0xff5a4a, 22, 15, 1.8);
  red.position.set(3.9, 3.6, -3);
  const flash = new THREE.PointLight(0xffffff, 0, 18, 1.6);
  flash.position.set(0, 2.5, -9);
  scene.add(green, red, flash);

  const hall = buildHall(kit);
  const candles = buildCandles(kit);
  const moons = buildMoons(kit);
  const rug = new Rug(kit);
  const rider = new Rider(kit);
  const puller = new Puller(kit);
  const crowd = new Crowd(kit);
  const giant = new Puller(kit, GIANT);
  const banners = buildBanners(kit);
  const rings = new Rings(kit);
  const scraps = new Scraps(kit, 340);
  const dizzy = new Dizzy(kit);
  scene.add(hall.group, candles.group, moons.group, rug.mesh, rider.group, puller.group, crowd.group, giant.group, banners.group, rings.group, scraps.mesh, dizzy.mesh);

  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  return {
    scene, camera, hall, candles, moons, rug, rider, puller, crowd, giant, banners, rings, scraps, dizzy, flash,
    render(renderer) {
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(sized);
      if (!composer) {
        const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
        composer = new EffectComposer(renderer, target);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new ShaderPass(CAP));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.38, 0.5, 1.05));
        composer.addPass(new OutputPass());
      }
      const key = `${sized.x}x${sized.y}`;
      if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
      composer.render();
    },
  };
}
