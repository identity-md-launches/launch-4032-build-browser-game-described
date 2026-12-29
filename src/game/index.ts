// Rug Rodeo: ride a living room rug down a ballroom while a butler tries to pull it out from under you.
//
// rules.ts and course.ts say what a round is, ride.ts plays it, and this file shows it: it moves the
// people and the cloth to match the ride, points the camera, and ends the round through the kit.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { candleColour } from './candles';
import { lyingAcross, type Moon } from './course';
import { GIANT_HEIGHT, GOLD_HEIGHT, MOON_HEIGHT } from './moons';
import { Overlay, type Spot } from './overlay';
import { Ride, type RideEvent } from './ride';
import { ACTS, GIANT_MOON_TIME, ROUND, SLOT, clamp, distanceAt, ease, mix, rankFor, rankIndex, smooth } from './rules';
import { RUG_FRONT } from './rug';
import { createSound } from './sound';
import { GIANT, buildStage } from './stage';

type Scene = 'title' | 'riding' | 'thrown' | 'lasted';

/** Where across the hall the rug is for the menu view. */
const PARKED = -1.5;
const PULLER_AT = RUG_FRONT - 0.85;
/** How long the fall, or the cheering, is watched before the end screen. */
const THROWN_SECONDS = 2.1;
const LASTED_SECONDS = 2.2;
/** How long the giant takes to come down through the ceiling. */
const GIANT_DROP = 0.42;

const GRUMBLES = ['MINE!', 'LET GO!', 'THIS IS DRY CLEAN ONLY!', 'OFF MY RUG!', 'SHOES! SHOES!', 'IT WAS A GIFT!', 'GIMME!', 'I JUST VACUUMED!'];
const HEAVES = ['HEAVE!', 'HO!', 'PULL, NIGEL!', 'WHO PINCHED ME?', 'MY BACK!', 'IS THIS PAID?', 'HEAVE-HO!', 'I SKIPPED LUNCH!'];
const BOOMS = ['RUG. MINE.', 'TINY COWBOY.', 'GIVE. RUG.'];
const HOPS = ['BOING!', 'HUP!', 'WHEE!', 'BOING!', 'YIPPEE!'];
const CAUGHT = ['MINE! MINE! MINE!', 'FINALLY!', 'AND STAY OFF!', 'TO THE DRY CLEANER!'];
const AMAZED = ['HOW?!', 'EXCUSE ME?', 'UNHAND IT!', 'NO FAIR!'];
const PAPER = [new THREE.Color(0xfff1cf), new THREE.Color(0xffffff), new THREE.Color(0xffd98a)];
const GILT = [new THREE.Color(0xffb51f), new THREE.Color(0xffe27a), new THREE.Color(0xffffff)];
const DUST = [new THREE.Color(0xd9b58a), new THREE.Color(0xb98f78)];
const GO = new THREE.Color(0x7dffb0);
const OUCH = new THREE.Color(0xff5a3c);
const SUN = new THREE.Color(0xffd23f);
const MOONLIGHT = new THREE.Color(0xffe9b8);
const PARTY = [new THREE.Color(0x1fd65f), new THREE.Color(0xff2f3d), new THREE.Color(0xffd23f), new THREE.Color(0x47c8ff), new THREE.Color(0xffffff)];

function setup(kit: Kit): Game {
  const stage = buildStage(kit);
  const { scene, camera, rug, rider, puller, crowd, giant, rings, scraps, dizzy } = stage;
  const sound = createSound(kit);
  const overlay = new Overlay(kit);

  let ride = new Ride(1);
  // Behind the menu the moons hang along the far side only, or they would swing past in front of the rider. There is always another.
  const menuMoons: Moon[] = [];
  for (let i = 0; i < 12; i += 1) menuMoons.push({ at: i * 6, x: i % 3 === 0 ? -2.9 : -2.1, gold: i % 3 === 0, giant: false, state: 'hanging' });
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
  let tumbled = 9; // seconds since they all went over backwards
  let entered = 0; // seconds since this step of the round began
  let landed = true; // the giant's feet are on the floor
  let kick = 0; // widens the view for a moment
  let tilt = 0; // and rolls it
  let rankSeen = 0;
  let warned = false; // the giant moon has been called
  let fraying = false; // little grip left, and it has been said
  let hops = 0;
  let laughed = false;
  let splatAt = -1; // when the floor was met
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

  /** Light where it happened, in the colour of what happened. */
  const zap = (colour: THREE.Color, x: number, y: number, z: number, strength: number) => {
    // A weaker one must not carry a stronger one's light to where it is: next to the rider that burns the view out.
    if (kit.reducedMotion || strength < stage.flash.intensity) return;
    stage.flash.color.copy(colour);
    stage.flash.position.set(x, y, z);
    stage.flash.intensity = strength;
  };
  const punch = (amount: number) => { if (!kit.reducedMotion) kick = Math.max(kick, amount); };

  const react = (event: RideEvent) => {
    const act = ACTS[ride.act];
    switch (event.kind) {
      case 'act':
        entered = 0;
        overlay.yell(act.caption, '#ffd23f', 1.5, 2);
        kit.hud.objective(act.goal);
        sound.play('act', event.act);
        zap(SUN, 0, 3, -5, 60);
        punch(4);
        landed = !act.giant;
        for (const side of [-1, 1]) scraps.burst(side * 4.5, 4, -6, { count: 22, speed: 5, up: 4, size: 0.2, life: 1.6, fall: 5, colours: PARTY });
        break;
      case 'grab': {
        const y = event.giant ? GIANT_HEIGHT : event.gold ? GOLD_HEIGHT : MOON_HEIGHT;
        scraps.burst(event.x, y, -0.2, { count: event.gold ? 26 : 12, speed: 4, up: 2.5, size: 0.17, life: 0.9, fall: 5, colours: event.gold ? GILT : PAPER });
        overlay.points(event.combo >= 3 && !event.giant ? `+${event.points}  x${ride.multiplier}` : `+${event.points}`, onScreen(event.x, y, 0), event.gold);
        sound.play(event.gold ? 'gold' : 'grab', event.combo);
        zap(event.gold ? SUN : MOONLIGHT, event.x, y + 0.5, -1.2, event.gold ? 20 : 9);
        if (event.giant) {
          overlay.yell('MOON GRABBED! +500', '#ffd23f', 1.2, 2);
          for (const x of [-2.4, 0, 2.4]) scraps.burst(x, y, -0.4, { count: 44, speed: 7, up: 4, size: 0.26, life: 1.6, fall: 5, colours: GILT });
          zap(SUN, 0, 4.4, -1, 45);
          punch(8);
          jolt(0.2);
        } else if (event.gold) { overlay.yell('GOLD MOON!', '#ffd23f'); punch(2); }
        break;
      }
      case 'windup':
        sound.play('windup');
        if (ride.time < 7) overlay.yell('HOP!', '#ffd23f', 0.8);
        if (act.giant) overlay.say(BOOMS[grumble % BOOMS.length]);
        else if (ride.act > 0) overlay.say(HEAVES[grumble % HEAVES.length]);
        else if (grumble % 2 === 0) overlay.say(GRUMBLES[(grumble / 2) % GRUMBLES.length]);
        grumble += 1;
        break;
      case 'yank':
        strike = 1;
        strikeSide = event.side;
        hump = 0.55 + ride.act * 0.16;
        punch(2 + ride.act);
        humpAt = RUG_FRONT;
        if (event.dodged) {
          shock = 1;
          cheer = 1;
          tumbled = 0;
          sound.play('trick', ride.act);
          overlay.yell(`${act.hopped} +${event.points}`, '#7dffb0');
          zap(GO, ride.x, 3.8, -2.6, 15);
          rings.spread(ride.x, -3.6, 7 + ride.act * 2, GO, 0.5);
          for (let i = 0; i <= ride.act; i += 1) scraps.burst(ride.x, 0.4, PULLER_AT - i * 2.4, { count: 8, speed: 5, up: 2.5, size: 0.18, life: 0.7, fall: 5, colours: DUST });
          overlay.say(AMAZED[ride.tricks % AMAZED.length], 0.9);
        } else {
          sound.play('yank', ride.act);
          overlay.yell(act.yank, '#ff7a5c', 0.6);
          zap(OUCH, ride.x - event.side, 2, -2, 26 + ride.act * 6);
          rings.spread(ride.x, 0, 5 + ride.act, OUCH, 0.35);
          tilt = -event.side * (0.03 + ride.act * 0.012);
          jolt(0.16 + event.power * 0.05);
          rider.squeeze(5 + ride.act);
          if (event.power > 2.8) rider.pop(3.5);
        }
        break;
      case 'hop':
        sound.play('hop');
        rider.pop(5);
        rider.squeeze(-9);
        overlay.word(HOPS[hops % HOPS.length], onScreen(ride.x + 1.1, 1.2, 0.4));
        hops += 1;
        rings.spread(ride.x, 0.3, 3, MOONLIGHT, 0.3);
        scraps.burst(ride.x, 0.3, 0.4, { count: 6, speed: 2.5, up: 1.2, size: 0.13, life: 0.5, fall: 3, colours: DUST });
        break;
      case 'land':
        sound.play('land');
        rider.squeeze(10);
        if (hops % 2 === 1) overlay.word('FLUMP!', onScreen(ride.x - 1.2, 0.5, 0.4));
        hump = Math.max(hump, 0.25);
        humpAt = 0.4;
        rings.spread(ride.x, 0.3, 4.6, MOONLIGHT, 0.35);
        punch(1);
        scraps.burst(ride.x, 0.2, 0.4, { count: 10, speed: 4, up: 1, size: 0.14, life: 0.5, fall: 3, colours: DUST });
        break;
      case 'crack':
        sound.play('crack');
        overlay.yell(event.both ? 'DOUBLE TIMBER!' : 'TIMBER!', '#ffd23f', 0.8);
        break;
      case 'slam': {
        sound.play('slam');
        jolt(0.34);
        const z = ride.distance - event.slot * SLOT;
        overlay.word('WHUMP!', onScreen(event.both ? 0 : event.side * 2.6, 1.7, z), '#ffd23f');
        for (const side of event.both ? [-1, 1] : [event.side]) {
          const colour = candleColour(event.slot, side);
          for (const x of [side * 3.6, side * 1.6, -side * 0.1]) scraps.burst(x, 0.5, z, { count: 10, speed: 5, up: 4.5, size: 0.2, life: 0.9, fall: 13, colours: [colour] });
          rings.spread(side * 2, z, 9, colour, 0.6);
          zap(colour, side * 1.5, 2, z, 90);
        }
        break;
      }
      case 'bonk':
        sound.play('bonk');
        overlay.yell('BONK!', '#ff7a5c', 0.7);
        zap(OUCH, ride.x, 1.6, 1, 60);
        punch(6);
        jolt(0.4);
        rider.pop(6);
        rider.squeeze(14);
        lookBack = 0.7;
        break;
      case 'cleared':
        overlay.yell('HURDLED! +50', '#7dffb0', 0.8);
        zap(GO, ride.x, 1.4, 0.4, 30);
        break;
      case 'slip':
        sound.play('slip');
        overlay.word('WHOA!', onScreen(ride.x + ride.lean * 0.9, 1.9, 0.2), '#ff7a5c');
        lookBack = 1.1;
        break;
      case 'saved':
        sound.play('saved');
        overlay.word('PHEW!', onScreen(ride.x, 2.2, 0.2), '#7dffb0');
        break;
      case 'thrown':
        mode = 'thrown';
        since = 0;
        sound.play('thrown');
        overlay.yell('YEEEEET!', '#ff7a5c', 1.2, 2);
        body.set(ride.x + ride.lean * 0.7, 0.9, 0.2);
        flying.set(event.side * 2.2, 7.4, -1.5);
        bounced = 0;
        turn = 0;
        laughed = false;
        rider.squeeze(-12);
        scraps.burst(body.x, body.y + 0.4, 0.4, { count: Math.min(40, ride.moons * 3), speed: 5, up: 6, size: 0.2, life: 1.2, fall: 8, colours: GILT });
        rider.pop(9);
        jolt(0.3);
        break;
      case 'lasted':
        mode = 'lasted';
        since = 0;
        sound.play('win');
        overlay.yell('YEEEEHAW! +500', '#ffd23f', 2, 2);
        punch(8);
        jolt(0.3);
        rings.spread(ride.x, -4, 14, SUN, 0.8);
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
        { label: 'Seconds on the rug', value: ride.time.toFixed(1) },
        { label: 'Paper moons', value: String(ride.moons) },
        { label: 'Yanks hopped', value: String(ride.tricks) },
        // The one line that sends a player straight back in.
        ...(rank.next ? [{ label: `To ${rank.next}`, value: `+${rank.missing}` }] : []),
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

    tumbled += dt;
    entered += dt;
    const buck = demo ? 0.24 : mode === 'riding' ? mix(0.18, 0.62, ride.progress) : 0.04;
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
    const pullerZ = PULLER_AT + rugZ + spent * 1.3;
    puller.group.position.set(mix(across + cloth.drag * 0.45, across, spent), hopAt(pullerZ) * (1 - spent), pullerZ);
    const speed = mode === 'thrown' ? 12 : pace;
    const gloat = mode === 'thrown' ? smooth(0.3, 0.7, since) : 0;
    puller.update({
      time: clock, side: pullSide, charge, strike, shock: Math.min(1, shock * 1.4), down: spent,
      gloat, speed, hold: { x: front - puller.group.position.x, y: rug.heightAt(0, RUG_FRONT) + 0.05 - puller.group.position.y, z: 0.85, spread: 0.92 },
    });

    // His friends, and the giant on the end of the line.
    const act = ACTS[demo ? 0 : ride.act];
    crowd.update(dt, { time: clock, count: act.helpers, x: puller.group.position.x, z: pullerZ - 0.9, fan: camera.aspect < 0.85 ? 0.45 : 0.72, side: pullSide, charge, strike, tumbled, down: spent, gloat, speed, hopAt });
    giant.group.visible = act.giant;
    if (act.giant) {
      // Off to one side, on the end of the left line, so he hides neither the moons nor the candles.
      const z = crowd.tail.z - 2.1;
      const x = Math.max(-3.7, crowd.tail.x - 0.2);
      const drop = clamp(entered / GIANT_DROP, 0, 1);
      if (drop >= 1 && !landed) {
        landed = true;
        sound.play('giant');
        jolt(0.5);
        punch(7);
        rings.spread(x, z, 18, SUN, 0.7);
        for (const side of [-1, 0, 1]) scraps.burst(x + side * 2, 0.4, z + 1, { count: 18, speed: 8, up: 4, size: 0.3, life: 1, fall: 7, colours: DUST });
      }
      // He goes flat on landing, and folds up to let the giant moon by.
      let flat = Math.exp(-Math.max(0, entered - GIANT_DROP) * 7) * (drop >= 1 ? 0.35 : 0);
      for (const moon of ride.course.moons) if (moon.giant) flat = Math.max(flat, 0.62 * smooth(4.5, 1.5, Math.abs(roll - moon.at - z)));
      giant.group.scale.set(GIANT * (1 + flat * 0.5), GIANT * (1 - flat), GIANT);
      giant.group.position.set(x, 11 * (1 - drop * drop) + hopAt(z) * 1.4 * (1 - spent), z);
      giant.update({
        time: clock * 0.8, side: pullSide, charge, strike, shock: tumbled < 1.2 ? 1 : 0, down: spent, gloat, speed: speed * 0.7,
        hold: { x: crowd.tail.x - x, y: 1.9 - giant.group.position.y * 0.5, z: 1.5, spread: 0.6 },
      });
    }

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
        if (bounced === 0) { splatAt = clock; rider.squeeze(17); punch(9); sound.play('splat'); overlay.yell('SPLAT!', '#ff7a5c', 0.8, 2); zap(OUCH, body.x, 1.5, body.z + 1, 40); rings.spread(body.x, body.z, 6, MOONLIGHT); jolt(0.4); scraps.burst(body.x, 0.2, body.z, { count: 26, speed: 5, up: 2.5, size: 0.17, life: 0.9, fall: 4, colours: DUST }); }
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
    rider.wear(mode === 'riding' || mode === 'lasted' ? ride.moons : 0);
    rider.update(dt, {
      lean, panic,
      lookBack: mode === 'lasted' ? smooth(0.5, 0.9, since) : clamp(lookBack * 2, 0, 1),
      cheer: Math.max(cheer, mode === 'lasted' ? 1 : 0, ride.flying && mode === 'riding' ? 0.9 : 0),
      flail: mode === 'thrown' ? (bounced > 0 ? 0.22 * Math.exp(-since * 0.3) : 1) : 0,
      time: clock,
    });
  };

  let rollAtEnd = 0;

  /** Everybody on foot jumps the fallen candles, one after another as the wax comes by. */
  const hopAt = (z: number): number => {
    if (mode === 'title') return 0;
    let high = 0;
    for (const fall of ride.course.falls) {
      if (fall.state === 'standing') continue;
      const off = (roll - fall.at - z) / 2.6;
      if (Math.abs(off) < 1) high = Math.max(high, 1.9 * (1 - off * off));
    }
    return high;
  };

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

  let big = 0;
  const look = (dt: number, snap: boolean) => {
    const tall = camera.aspect < 0.85;
    const across = mode === 'title' ? 0 : ride.x;
    // An upright phone sees little to the sides, so there the camera keeps closer to the rug.
    const follow = tall ? 0.85 : 0.65;
    // The faster it goes the wider it looks, and every hit widens it for a moment.
    const rush = kit.reducedMotion ? 0 : ride.progress * 5;
    let fov = (tall ? 66 : 52) + rush + kick;
    kick *= Math.exp(-6 * dt);
    tilt *= Math.exp(-4 * dt);
    // The last steps of the round are tall: look up a little to take the giant in.
    big += ((mode === 'riding' && ACTS[ride.act].giant ? 1 : 0) - big) * ease(3, dt);
    if (mode === 'title') {
      fov = beside(tall);
    } else if (mode === 'riding') {
      // From over the rider's shoulder and a little to one side, so the hat never hides the butler.
      eyeWanted.set(across * follow + (tall ? 1 : 1.7), (tall ? 5.4 : 5.7) + big * 0.5, (tall ? 8.2 : 7.3) + big * 0.9);
      targetWanted.set(across * (follow + 0.1), (tall ? 1.6 : 1.25) + big * 1.4, -3);
    } else if (mode === 'thrown') {
      const near = smooth(0.35, 1.2, since);
      eyeWanted.set(mix(across * follow, body.x + (tall ? 0 : 0.2), near), mix(5.4, tall ? 4.6 : 2.9, near), mix(7, body.z + (tall ? 6.5 : 5), near));
      // On an upright phone the fall is watched in the middle of the view, clear of the meters, and drops below the panel once that is up.
      targetWanted.set(mix(across * (follow + 0.1), body.x - (tall || !ended ? 0 : 1.7), near), mix(1.25, tall ? (ended ? 4.6 : 1.7) : 0.9, near), mix(-3, body.z - (tall ? 0 : 1), near));
    } else {
      // Over the rider's shoulder, to the right of the panel or under it: everybody who pulled is on his back.
      fov = tall ? 66 : 52;
      if (tall) { eyeWanted.set(PARKED + 0.7, 6.4, 8.6); targetWanted.set(PARKED, 5.6, -4); }
      else { eyeWanted.set(PARKED - 1.3, 4.7, 7.2); targetWanted.set(PARKED - 3.1, 1.9, -4); }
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
    if (mode === 'riding' && !kit.reducedMotion) camera.rotateZ(tilt - ride.lean * mix(0.02, 0.07, ride.progress));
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
    rings.update(dt, pace);
    stage.banners.update(roll, clock, mode === 'riding' && ACTS[ride.act].giant);
    stage.hall.update(roll, clock);
    const falls = mode === 'title' ? [] : ride.course.falls;
    stage.candles.update(roll, ride.time, clock, falls);
    if (mode === 'title') for (const moon of menuMoons) while (moon.at < roll - 3) moon.at += menuMoons.length * 6;
    stage.moons.update(roll, clock, mode === 'title' ? menuMoons : ride.course.moons);
    dizzy.update(mode === 'thrown' && splatAt >= 0 ? clock - splatAt : -1, clock, rider.headAt(spot));
    look(dt, snap);
    sound.update(mode === 'riding' ? ride.progress : 0, mode === 'riding', ride.act, mode === 'title' ? 0.12 : clamp(pace / 17, 0, 1), ride.grip);
  };

  const hud = (dt: number) => {
    kit.hud.meter('grip', 'Grip', ride.grip);
    const rank = rankFor(ride.score, false);
    kit.hud.meter('rank', 'Next rank', rank.toNext);
    const at = rankIndex(ride.score);
    if (at > rankSeen) {
      rankSeen = at;
      if (mode === 'riding') { kit.hud.say(`${rank.title}!`, 1.6); sound.play('rank'); scraps.burst(ride.x, 2.2, 0.4, { count: 14, speed: 3.5, up: 4, size: 0.16, life: 0.9, fall: 6, colours: GILT }); }
    }
    if (mode === 'riding' && !fraying && ride.grip < 0.4) {
      fraying = true;
      sound.play('fray');
      overlay.yell('HANG ON!', '#ff7a5c', 0.8);
      scraps.burst(ride.x, 0.5, -0.6, { count: 16, speed: 4, up: 3, size: 0.12, life: 0.8, fall: 5, colours: [OUCH, PAPER[0]] });
    } else if (fraying && ride.grip > 0.6) fraying = false;
    kit.hud.counter('moons', 'Moons', String(ride.moons));
    kit.hud.counter('time', 'Time', String(Math.ceil(ROUND - ride.time)));
    kit.hud.counter('score', 'Score', String(ride.score));
    const big = ACTS[ride.act].giant;
    const face = big ? giant.grab : puller.grab;
    const cheek = onScreen(face.x + (big ? 1.2 : 0.55), face.y, face.z).x;
    overlay.draw(dt, {
      riding: mode === 'riding', time: ride.time, lean: ride.lean, charge: ride.pullCharge, pullSide: ride.pullSide, height: ride.height, device,
      puller: onScreen(face.x, face.y + (big ? 1.6 : 1), face.z),
      headWidth: cheek - onScreen(face.x, face.y, face.z).x,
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
      tumbled = 9;
      entered = 0;
      landed = true;
      kick = 0;
      tilt = 0;
      rankSeen = 0;
      warned = false;
      fraying = false;
      hops = 0;
      splatAt = -1;
      crowd.reset(0);
      rings.clear();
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
      overlay.yell(ACTS[0].caption, '#ffd23f', 1, 2);
      kit.hud.objective(ACTS[0].goal);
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
        if (!warned && ride.time > GIANT_MOON_TIME - 1.3) { warned = true; overlay.yell('GIANT MOON! HOP!', '#ffd23f', 1.15, 2); }
      }
      if (mode === 'thrown' && !laughed && since > 1) { laughed = true; sound.play('laugh'); overlay.say(CAUGHT[grumble % CAUGHT.length], 1.4); }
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
          butlers: mode === 'title' ? 1 : 1 + ACTS[ride.act].helpers + (ACTS[ride.act].giant ? 1 : 0),
        },
      };
    },
  };

  function toTitle(): void {
    mode = 'title';
    ride = new Ride(1);
    roll = distanceAt(0);
    menuMoons.forEach((moon, i) => { moon.at = i * 6; });
    show(0, true);
  }
}

export const gameDefinition: GameDefinition = {
  title: 'Rug Rodeo',
  tagline: 'Your rug. His hands. Thirty seconds.',
  briefing: 'A butler wants his rug back, and you are sitting on it. Lean left and right to stay on. Hop his yanks and the falling candles, and grab paper moons for points.',
  theme: { accent: '#ffd23f', ink: '#fff4d6', surface: '#2a0f2b' },
  actions: { jump: 'Hop' },
  setup,
};
