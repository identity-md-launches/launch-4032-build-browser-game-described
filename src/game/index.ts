// Rug Rodeo: ride a living room rug down a ballroom while a butler tries to pull it out from under you.
//
// rules.ts and course.ts say what a round is, ride.ts plays it, and this file shows it: it moves the
// people and the cloth to match the ride, points the camera, and ends the round through the kit.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { candleColour } from './candles';
import { lyingAcross } from './course';
import { GOLD_HEIGHT, MOON_HEIGHT } from './moons';
import { Overlay, type Spot } from './overlay';
import { Ride, type RideEvent } from './ride';
import { ROUND, SLOT, clamp, distanceAt, ease, mix, rankFor, smooth } from './rules';
import { RUG_FRONT } from './rug';
import { createSound } from './sound';
import { buildStage } from './stage';

type Scene = 'title' | 'riding' | 'thrown' | 'lasted';

/** Where across the hall the rug is for the menu view. */
const PARKED = -1.5;
const PULLER_AT = RUG_FRONT - 0.85;
/** How long the fall, or the cheering, is watched before the end screen. */
const THROWN_SECONDS = 1.7;
const LASTED_SECONDS = 1.9;

const GRUMBLES = ['MINE!', 'LET GO!', 'THIS IS DRY CLEAN ONLY!', 'OFF MY RUG!', 'SHOES! SHOES!', 'IT WAS A GIFT!', 'GIMME!', 'I JUST VACUUMED!'];
const AMAZED = ['HOW?!', 'EXCUSE ME?', 'UNHAND IT!', 'NO FAIR!'];
const PAPER = [new THREE.Color(0xfff1cf), new THREE.Color(0xffffff), new THREE.Color(0xffd98a)];
const GILT = [new THREE.Color(0xffb51f), new THREE.Color(0xffe27a), new THREE.Color(0xffffff)];
const DUST = [new THREE.Color(0xd9b58a), new THREE.Color(0xb98f78)];
const PARTY = [new THREE.Color(0x1fd65f), new THREE.Color(0xff2f3d), new THREE.Color(0xffd23f), new THREE.Color(0x47c8ff), new THREE.Color(0xffffff)];

function setup(kit: Kit): Game {
  const stage = buildStage(kit);
  const { scene, camera, rug, rider, puller, scraps } = stage;
  const sound = createSound(kit);
  const overlay = new Overlay(kit);

  let ride = new Ride(1);
  let mode: Scene = 'title';
  let clock = 0;
  let since = 0;
  let ended = false;
  let roll = 0; // how far the hall has run, whatever is moving it
  let pace = 9; // and how fast
  let weight = 0; // the mouse, a dragged finger or the right stick, as a lean that fades
  let strike = 0;
  let strikeSide = 1;
  let shock = 0;
  let cheer = 0;
  let lookBack = 0;
  let shake = 0;
  let hump = 0;
  let humpAt = 9;
  let grumble = 0;
  let device: InputState['device'] = 'keyboard';
  // A thrown rider is on their own.
  const body = new THREE.Vector3();
  const flying = new THREE.Vector3();
  let bounced = 0;
  let turn = 0;

  const eye = new THREE.Vector3(5, 2.4, -4);
  const target = new THREE.Vector3(0, 1.2, 0);
  const eyeWanted = new THREE.Vector3();
  const targetWanted = new THREE.Vector3();
  const spot = new THREE.Vector3();

  const onScreen = (x: number, y: number, z: number): Spot => {
    spot.set(x, y, z).project(camera);
    return { x: (spot.x * 0.5 + 0.5) * kit.hud.canvas.width, y: (0.5 - spot.y * 0.5) * kit.hud.canvas.height };
  };

  const jolt = (amount: number) => { if (!kit.reducedMotion) shake = Math.max(shake, amount); };

  const react = (event: RideEvent) => {
    switch (event.kind) {
      case 'grab': {
        const y = event.gold ? GOLD_HEIGHT : MOON_HEIGHT;
        scraps.burst(event.x, y, -0.2, { count: event.gold ? 26 : 12, speed: 4, up: 2.5, size: 0.17, life: 0.9, fall: 5, colours: event.gold ? GILT : PAPER });
        overlay.points(event.combo >= 3 ? `+${event.points}  x${ride.multiplier}` : `+${event.points}`, onScreen(event.x, y, 0), event.gold);
        sound.play(event.gold ? 'gold' : 'grab', event.combo);
        if (event.gold) overlay.yell('GOLD MOON!', '#ffd23f');
        break;
      }
      case 'windup':
        sound.play('windup');
        if (ride.time < 7) overlay.yell('HOP!', '#ffd23f', 0.8);
        if (grumble % 2 === 0) overlay.say(GRUMBLES[(grumble / 2) % GRUMBLES.length]);
        grumble += 1;
        break;
      case 'yank':
        strike = 1;
        strikeSide = event.side;
        hump = 0.55;
        humpAt = RUG_FRONT;
        if (event.dodged) {
          shock = 1;
          cheer = 1;
          sound.play('trick');
          overlay.yell('YOINK! +100', '#7dffb0');
          overlay.say(AMAZED[ride.tricks % AMAZED.length], 0.9);
        } else {
          sound.play('yank');
          overlay.yell('YANK!', '#ff7a5c', 0.6);
          jolt(0.16 + event.power * 0.05);
          if (event.power > 2.8) rider.pop(3.5);
        }
        break;
      case 'hop':
        sound.play('hop');
        rider.pop(5);
        scraps.burst(ride.x, 0.3, 0.4, { count: 6, speed: 2.5, up: 1.2, size: 0.13, life: 0.5, fall: 3, colours: DUST });
        break;
      case 'land':
        sound.play('land');
        hump = Math.max(hump, 0.25);
        humpAt = 0.4;
        scraps.burst(ride.x, 0.2, 0.4, { count: 10, speed: 4, up: 1, size: 0.14, life: 0.5, fall: 3, colours: DUST });
        break;
      case 'crack':
        sound.play('crack');
        overlay.yell('TIMBER!', '#ffd23f', 0.8);
        break;
      case 'slam': {
        sound.play('slam');
        jolt(0.34);
        const colour = candleColour(event.slot, event.side);
        const z = ride.distance - event.slot * SLOT;
        for (const x of [event.side * 3.6, event.side * 1.6, -event.side * 0.1]) scraps.burst(x, 0.5, z, { count: 10, speed: 5, up: 4.5, size: 0.2, life: 0.9, fall: 13, colours: [colour] });
        if (!kit.reducedMotion) { stage.flash.color.copy(colour); stage.flash.position.set(event.side * 1.5, 2, z); stage.flash.intensity = 90; }
        break;
      }
      case 'bonk':
        sound.play('bonk');
        overlay.yell('BONK!', '#ff7a5c', 0.7);
        jolt(0.4);
        rider.pop(6);
        lookBack = 0.7;
        break;
      case 'cleared':
        overlay.yell('HURDLED! +50', '#7dffb0', 0.8);
        break;
      case 'slip':
        sound.play('slip');
        lookBack = 1.1;
        break;
      case 'saved':
        sound.play('saved');
        break;
      case 'thrown':
        mode = 'thrown';
        since = 0;
        sound.play('thrown');
        overlay.yell('YEEEEET!', '#ff7a5c', 1.2);
        body.set(ride.x + ride.lean * 0.7, 0.9, 0.2);
        flying.set(event.side * 2.2, 7.4, -1.5);
        bounced = 0;
        turn = 0;
        rider.pop(9);
        jolt(0.3);
        break;
      case 'lasted':
        mode = 'lasted';
        since = 0;
        sound.play('win');
        overlay.yell('YEEEEHAW!', '#ffd23f', 1.7);
        overlay.say('MY RUG...', 1.8);
        for (const x of [-3, 0, 3]) scraps.burst(x, 4.5, -1.5, { count: 40, speed: 4, up: 4, size: 0.2, life: 3, fall: 2.6, colours: PARTY });
        rider.pop(8);
        break;
    }
  };

  const finish = () => {
    if (ended) return;
    ended = true;
    const won = ride.over === 'lasted';
    const rank = rankFor(ride.score, won);
    overlay.clear();
    kit.end({
      won,
      title: rank.title,
      reason: rank.reason,
      results: [
        { label: 'Seconds on the rug', value: `${ride.time.toFixed(1)} of ${ROUND}` },
        { label: 'Paper moons', value: String(ride.moons) },
        { label: 'Best moon streak', value: String(ride.bestCombo) },
        { label: 'Yanks hopped', value: String(ride.tricks) },
      ],
    });
  };

  /** Puts the rug, the rider and the butler where the ride says they are. */
  const pose = (dt: number) => {
    const onRug = mode === 'riding' || mode === 'lasted';
    const demo = mode === 'title';
    const lean = demo ? Math.sin(clock * 1.7) * 0.42 : ride.lean;
    const across = demo ? PARKED + Math.sin(clock * 0.8) * 0.2 : mode === 'lasted' ? mix(ride.x, PARKED, smooth(0.2, 1.5, since)) : ride.x;
    // On the title he keeps trying, over and over.
    const cycle = (clock % 2.6) / 2.6;
    if (demo && cycle > 0.62 && cycle - dt / 2.6 <= 0.62) { strike = 1; strikeSide = Math.floor(clock / 2.6) % 2 === 0 ? 1 : -1; hump = 0.5; humpAt = RUG_FRONT; rider.pop(4); }
    const charge = demo ? smooth(0.25, 0.6, cycle) * (cycle < 0.62 ? 1 : 0) : mode === 'riding' ? ride.pullCharge : 0;
    const pullSide = charge > 0 ? (demo ? (Math.floor(clock / 2.6) % 2 === 0 ? 1 : -1) : ride.pullSide) : strikeSide;

    strike *= Math.exp(-4.5 * dt);
    shock *= Math.exp(-1.6 * dt);
    cheer *= Math.exp(-2.4 * dt);
    lookBack = Math.max(0, lookBack - dt);
    hump *= Math.exp(-1.6 * dt);
    humpAt += 13 * dt;

    const buck = demo ? 0.24 : mode === 'riding' ? mix(0.18, 0.4, ride.progress) : 0.04;
    const gone = mode === 'thrown' ? since : 0;
    const spent = mode === 'lasted' ? smooth(0.1, 0.6, since) : 0;
    const cloth = rug.pose;
    cloth.time = clock;
    cloth.buck += (buck - cloth.buck) * ease(6, dt);
    cloth.lean = lean;
    cloth.hump = hump;
    cloth.humpAt = humpAt;
    cloth.drag += ((charge * 0.3 + strike * 1.15) * pullSide - cloth.drag) * ease(24, dt);
    cloth.hold = mix(1, 0.02, spent);
    cloth.bumps.length = 0;
    const rugZ = -gone * gone * 9 - gone * 2;
    if (mode !== 'title') {
      for (const fall of ride.course.falls) {
        if (fall.state !== 'down' && fall.state !== 'passed') continue;
        const z = ride.distance + (roll - rollAtEnd) * (mode === 'riding' ? 0 : 1) - fall.at - rugZ;
        if (z < RUG_FRONT - 2 || z > 4) continue;
        const wax = lyingAcross(fall);
        cloth.bumps.push({ z, from: wax.from - across, to: wax.to - across });
      }
    }
    rug.update();
    rug.mesh.position.set(across, 0, rugZ);

    // The butler.
    const front = across + rug.shiftAt(RUG_FRONT);
    puller.group.position.set(mix(across + cloth.drag * 0.45, across, spent), 0, PULLER_AT + rugZ + spent * 1.3);
    puller.update({
      time: clock, side: pullSide, charge, strike, shock: Math.min(1, shock * 1.4), down: spent,
      gloat: mode === 'thrown' ? smooth(0.3, 0.7, since) : 0, speed: mode === 'thrown' ? 12 : pace,
    }, front - puller.group.position.x, rug.heightAt(0, RUG_FRONT));

    // The rider.
    const panic = demo ? 0.15 + strike * 0.5 : onRug ? clamp(smooth(0.5, 0.95, Math.abs(lean)) + strike * 0.5, 0, 1) : 0;
    const seat = rug.heightAt(0, 0.15) - 0.04;
    if (mode === 'thrown') {
      body.addScaledVector(flying, dt);
      flying.y -= 17 * dt;
      if (body.y < 0.34 && flying.y < 0) {
        body.y = 0.34;
        flying.y *= -0.32;
        flying.x *= 0.5;
        flying.z *= 0.5;
        if (bounced === 0) { sound.play('splat'); overlay.yell('SPLAT!', '#ff7a5c', 0.8); jolt(0.4); scraps.burst(body.x, 0.2, body.z, { count: 26, speed: 5, up: 2.5, size: 0.17, life: 0.9, fall: 4, colours: DUST }); }
        bounced += 1;
        if (Math.abs(flying.y) < 0.8) flying.y = 0;
      }
      body.x = clamp(body.x, -2.6, 2.6);
      if (bounced > 0) flying.multiplyScalar(Math.exp(-3 * dt));
      // Tumbles through the air and stops face up, feet to the camera.
      const flat = Math.PI * 2 + Math.PI / 2;
      turn = bounced > 0 ? turn + (flat - turn) * ease(14, dt) : Math.min(flat, turn + 8 * dt);
      rider.group.position.copy(body);
      rider.group.rotation.set(-turn, Math.PI * smooth(0, 0.45, since) - Math.sign(ride.lean) * 0.45 * smooth(0.6, 0.9, since), 0);
    } else {
      const high = demo ? 0 : ride.height;
      const party = mode === 'lasted' ? Math.abs(Math.sin(since * 7)) * 0.35 * Math.exp(-since * 0.5) : 0;
      rider.group.position.set(across + lean * 0.42, seat + high + party - Math.max(0, Math.abs(lean) - 0.7) * 0.9, 0.15);
      rider.group.rotation.set(Math.sin(clock * 10) * cloth.buck * 0.35 - high * 0.12, 0, -lean * 1.12);
    }
    rider.update(dt, {
      lean, panic,
      lookBack: clamp(lookBack * 2, 0, 1),
      cheer: Math.max(cheer, mode === 'lasted' ? 1 : 0, ride.flying && mode === 'riding' ? 0.9 : 0),
      flail: mode === 'thrown' ? (bounced > 0 ? 0.22 * Math.exp(-since * 0.3) : 1) : 0,
      time: clock,
    });
  };

  let rollAtEnd = 0;

  /** The menu view: the butler, the rug and the rider side on, to the right of the kit's panel or under it. */
  const beside = (tall: boolean): number => {
    if (tall) {
      // The shorter the phone, the more of it the panel covers, and the lower the three of them have to stand.
      eyeWanted.set(4.9, 3, -13);
      targetWanted.set(-0.16, 5.5 + clamp((760 - kit.hud.canvas.height) / 120, 0, 1) * 0.8, -4.4);
      return 62;
    }
    eyeWanted.set(4.4, 2.3, -8.2);
    if (camera.aspect > 1.95) targetWanted.set(1.89, 1.4, -0.6); else targetWanted.set(0.83, 1.4, -1.04);
    return 48;
  };

  const look = (dt: number, snap: boolean) => {
    const tall = camera.aspect < 0.85;
    const across = mode === 'title' ? 0 : ride.x;
    // An upright phone sees little to the sides, so there the camera keeps closer to the rug.
    const follow = tall ? 0.85 : 0.65;
    let fov = tall ? 66 : 52;
    if (mode === 'title') {
      fov = beside(tall);
    } else if (mode === 'riding') {
      // From over the rider's shoulder and a little to one side, so the hat never hides the butler.
      eyeWanted.set(across * follow + (tall ? 1 : 1.7), tall ? 5.4 : 5.7, tall ? 8.2 : 7.3);
      targetWanted.set(across * (follow + 0.1), tall ? 1.6 : 1.25, -3);
    } else if (mode === 'thrown') {
      const near = smooth(0.35, 1.2, since);
      eyeWanted.set(mix(across * follow, body.x + (tall ? 0 : 0.2), near), mix(5.4, tall ? 4.6 : 2.9, near), mix(7, body.z + (tall ? 6.5 : 5), near));
      targetWanted.set(mix(across * (follow + 0.1), body.x - (tall ? 0 : 1.7), near), mix(1.25, tall ? 4.6 : 0.9, near), mix(-3, body.z - (tall ? 0 : 1), near));
    } else {
      fov = beside(tall);
      // A little further round, to take in the butler on his back.
      if (!tall) targetWanted.x -= 0.6;
    }
    const quick = snap ? 1 : ease(mode === 'riding' ? 7 : 4, dt);
    eye.lerp(eyeWanted, quick);
    target.lerp(targetWanted, quick);
    camera.position.copy(eye);
    if (shake > 0.002) {
      camera.position.x += Math.sin(clock * 71) * shake;
      camera.position.y += Math.sin(clock * 83 + 1) * shake;
      shake *= Math.exp(-8 * dt);
    }
    camera.lookAt(target);
    if (Math.abs(camera.fov - fov) > 0.05) { camera.fov += (fov - camera.fov) * quick; camera.updateProjectionMatrix(); }
  };

  const show = (dt: number, snap = false) => {
    clock += dt;
    since += dt;
    if (mode === 'riding') { roll = ride.distance; rollAtEnd = roll; pace = ride.speed; }
    else {
      if (mode === 'title') pace = 9; else pace *= Math.exp(-(mode === 'thrown' ? 2.6 : 1.7) * dt);
      roll += pace * dt;
    }
    pose(dt);
    stage.flash.intensity *= Math.exp(-7 * dt);
    scraps.update(dt, pace);
    stage.hall.update(roll, clock);
    const falls = mode === 'title' ? [] : ride.course.falls;
    stage.candles.update(roll, ride.time, clock, falls);
    stage.moons.update(roll, clock, ride.course.moons);
    look(dt, snap);
    sound.update(mode === 'riding' ? ride.progress : 0, mode === 'riding');
  };

  const hud = (dt: number) => {
    kit.hud.meter('grip', 'Grip', ride.grip);
    kit.hud.counter('moons', 'Moons', String(ride.moons));
    kit.hud.counter('time', 'Time', String(Math.ceil(ROUND - ride.time)));
    kit.hud.counter('score', 'Score', String(ride.score));
    overlay.draw(dt, {
      riding: mode === 'riding', time: ride.time, lean: ride.lean, charge: ride.pullCharge, pullSide: ride.pullSide, height: ride.height, device,
      puller: onScreen(puller.grab.x, puller.grab.y + 1, puller.grab.z),
    });
  };

  show(0, true);
  return {
    scene,
    camera,
    render: stage.render,
    resize() { look(0, true); },
    start() {
      ride = new Ride(Math.floor(Math.random() * 1e9));
      mode = 'riding';
      since = 0;
      ended = false;
      weight = 0;
      strike = 0;
      shock = 0;
      cheer = 0;
      lookBack = 0;
      shake = 0;
      hump = 0;
      humpAt = 9;
      grumble = Math.floor(Math.random() * GRUMBLES.length) * 2;
      rug.pose.drag = 0;
      rug.pose.hold = 1;
      stage.flash.intensity = 0;
      scraps.clear();
      overlay.reset();
      overlay.yell('RIDE!', '#ffd23f', 1);
      kit.hud.objective('Stay on the rug');
      sound.play('go');
      show(0, true);
      hud(0);
    },
    update(dt, input) {
      device = input.device;
      if (mode === 'riding') {
        weight = clamp(weight * Math.exp(-3.2 * dt) + input.look.x * 4, -1, 1);
        ride.step(dt, clamp(input.move.x + weight, -1, 1), input.pressed('jump') || input.pressed('primary'));
        for (const event of ride.events) react(event);
      }
      show(dt);
      hud(dt);
      if (mode === 'thrown' && since > THROWN_SECONDS) finish();
      if (mode === 'lasted' && since > LASTED_SECONDS) finish();
    },
    idle(dt) {
      // Back on the title the demo ride starts over; after a round, the last moment carries on behind the end screen.
      if (!ended && mode !== 'title') toTitle();
      show(dt);
      if (mode === 'lasted' && !kit.reducedMotion && Math.random() < dt * 3) scraps.burst((Math.random() - 0.5) * 7, 7, -1, { count: 8, speed: 2, up: 1, size: 0.2, life: 3, fall: 2.4, colours: PARTY });
    },
    snapshot() {
      return {
        score: ride.score,
        progress: ride.progress,
        health: ride.grip,
        stats: {
          speed: Math.round(ride.speed * 10) / 10,
          lean: Math.round(ride.lean * 100) / 100,
          side: Math.round(ride.x * 100) / 100,
          height: Math.round(ride.height * 100) / 100,
          pull: Math.round(ride.pullSide * ride.pullCharge * 100) / 100,
          combo: ride.combo,
          moons: ride.moons,
          tricks: ride.tricks,
        },
      };
    },
  };

  function toTitle(): void {
    mode = 'title';
    ride = new Ride(1);
    roll = distanceAt(0);
    show(0, true);
  }
}

export const gameDefinition: GameDefinition = {
  title: 'Rug Rodeo',
  tagline: 'Your rug. His hands. Thirty seconds.',
  briefing: 'A butler wants his rug back, and you are sitting on it. Lean left and right to stay on, hop when he yanks, and grab paper moons for points.',
  theme: { accent: '#ffd23f', ink: '#fff4d6', surface: '#2a0f2b' },
  actions: { jump: 'Hop' },
  setup,
};
