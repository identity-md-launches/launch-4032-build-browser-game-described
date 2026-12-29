// Every sound, made from oscillators and noise: a hoedown that speeds up with the round, and a noise for
// everything that happens. All of it goes to the kit's output, which looks after volume, mute and pause.
import type { Kit } from '../platform/kit/types';

export type Noise = 'grab' | 'gold' | 'windup' | 'yank' | 'trick' | 'hop' | 'land' | 'crack' | 'slam' | 'bonk' | 'slip' | 'saved' | 'thrown' | 'splat' | 'laugh' | 'fray' | 'win' | 'go' | 'act' | 'giant' | 'rank';

export interface Sound {
  play(noise: Noise, amount?: number): void;
  /**
   * Keeps the band playing. energy 0 is the menu, 1 the last second of a round. act is which step of it, and each
   * step moves the whole band up in pitch. rush is how fast the hall goes by, 0 to 1, and grip how much of it is left.
   */
  update(energy: number, playing: boolean, act: number, rush: number, grip: number): void;
}

const note = (steps: number): number => 196 * Math.pow(2, steps / 12);
// Two bars of eighth notes each, as steps above G. Our own tune: up the major pentatonic, and a tumble back down it.
const TUNE: Array<number | null> = [
  0, 4, 7, 4, 9, 7, 4, 2, 0, 4, 7, 12, 9, null, 7, null,
  5, 9, 12, 9, 14, 12, 9, 5, 7, 4, 2, 4, 0, null, 0, null,
];
const BASS = [0, 7, 0, 7, 0, 7, 0, 4, 5, 0, 5, 0, 7, 2, 0, 7];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const mix = ctx.createDynamicsCompressor();
  mix.threshold.value = -16;
  mix.ratio.value = 5;
  // Loud, and never over: pushed up, then held under the top.
  const push = ctx.createGain();
  push.gain.value = 1.5;
  const lid = ctx.createDynamicsCompressor();
  lid.threshold.value = -8;
  lid.knee.value = 4;
  lid.ratio.value = 20;
  lid.attack.value = 0.001;
  lid.release.value = 0.12;
  mix.connect(push).connect(lid).connect(out);
  const band = ctx.createGain();
  band.gain.value = 0.62;
  band.connect(mix);
  const effects = ctx.createGain();
  effects.gain.value = 0.9;
  effects.connect(mix);

  const hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const samples = hiss.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  // Under the band all the time: wool over floorboards, and the draught of the hall. Louder and higher with speed.
  const loop = (kind: BiquadFilterType, q: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(mix);
    source.start();
    return { filter, gain };
  };
  const wool = loop('lowpass', 0.8);
  const draught = loop('bandpass', 3);

  const shape = (at: number, attack: number, length: number, loud: number, to: AudioNode): GainNode => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, loud), at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    gain.connect(to);
    return gain;
  };
  /** A tone that slides from one pitch to another. */
  const tone = (type: OscillatorType, from: number, to: number, at: number, length: number, loud: number, target: AudioNode = effects) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    osc.connect(shape(at, 0.008, length, loud, target));
    osc.start(at);
    osc.stop(at + length + 0.02);
  };
  const rush = (kind: BiquadFilterType, from: number, to: number, at: number, length: number, loud: number, target: AudioNode = effects) => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + length);
    source.connect(filter).connect(shape(at, 0.006, length, loud, target));
    source.start(at, Math.random() * 0.5);
    source.stop(at + length + 0.02);
  };
  /** A cartoon voice: a buzz through two mouth shapes, sliding through a list of pitches. */
  const voice = (pitches: number[], at: number, length: number, loud: number, vowel: [number, number]) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    pitches.forEach((pitch, i) => {
      const when = at + (length * i) / Math.max(1, pitches.length - 1);
      if (i === 0) osc.frequency.setValueAtTime(pitch, when); else osc.frequency.exponentialRampToValueAtTime(pitch, when);
    });
    const envelope = shape(at, 0.03, length, loud, effects);
    for (const centre of vowel) {
      const mouth = ctx.createBiquadFilter();
      mouth.type = 'bandpass';
      mouth.frequency.setValueAtTime(centre * 0.7, at);
      mouth.frequency.linearRampToValueAtTime(centre, at + length * 0.4);
      mouth.Q.value = 5;
      osc.connect(mouth).connect(envelope);
    }
    osc.start(at);
    osc.stop(at + length + 0.02);
  };

  const pluck = (pitch: number, at: number, loud: number) => {
    tone('triangle', pitch * 1.01, pitch, at, 0.22, loud, band);
    tone('square', pitch * 2, pitch * 2, at, 0.07, loud * 0.3, band);
  };

  let step = 0;
  let lift = 0;
  const sung = (steps: number): number => note(steps + lift);
  let nextAt = 0;
  const strike = (at: number, beat: number, energy: number, playing: boolean, grip: number) => {
    const eighth = step % 32;
    // The rug gallops: two coconut halves, clip then clop.
    if (playing) {
      const clop = (when: number, high: boolean, loud: number) => { tone('sine', high ? 1240 : 860, high ? 700 : 480, when, 0.06, loud, band); tone('triangle', high ? 2300 : 1600, high ? 1300 : 900, when, 0.03, loud * 0.4, band); };
      clop(at, true, 0.3);
      if (eighth % 2 === 0) clop(at + beat * 0.62, false, 0.24);
      // Threads going, faster than the band, for as long as there is little left to hold on with.
      if (grip < 0.4) for (const half of [0, 0.5]) tone('square', 1500, 2100, at + beat * half, 0.045, 0.09, band);
    }
    if (eighth % 2 === 0) {
      const root = BASS[(eighth / 2) % 16];
      tone('triangle', sung(root - 24) * 1.03, sung(root - 24), at, beat * 0.8, 0.5, band);
      rush('lowpass', 160, 60, at, 0.09, playing ? 0.7 : 0.25, band);
    } else {
      rush('bandpass', 2400, 1700, at, 0.05, playing ? 0.32 : 0.1, band);
      for (const chord of [4, 7, 12]) tone('sawtooth', sung(chord), sung(chord), at, 0.06, 0.05, band);
      // From the conga on there is a cowbell, and with the giant his boots.
      if (playing && lift >= 2) tone('square', eighth % 4 === 1 ? 845 : 640, eighth % 4 === 1 ? 840 : 635, at, 0.08, 0.07, band);
    }
    if (playing && lift >= 4 && eighth % 4 === 0) tone('sine', 95, 34, at, 0.24, 0.8, band);
    const pitch = TUNE[eighth];
    if (pitch !== null) pluck(sung(pitch + 12), at, playing ? 0.24 : 0.12);
    // The tune doubles up an octave higher once the ride gets silly.
    if (playing && energy > 0.5 && pitch !== null) pluck(sung(pitch + 24), at + beat * 0.25, 0.1);
    if (playing && energy > 0.75 && eighth % 4 === 3) rush('highpass', 5000, 7000, at + beat * 0.25, 0.04, 0.2, band);
  };

  let streak = 0;
  return {
    update(energy, playing, act, rush, grip) {
      lift = playing ? act : 0;
      const now = ctx.currentTime;
      const wobble = 0.75 + 0.25 * Math.sin(now * 9);
      wool.filter.frequency.setTargetAtTime(170 + rush * 520, now, 0.12);
      wool.gain.gain.setTargetAtTime((0.05 + rush * 0.3) * wobble, now, 0.08);
      draught.filter.frequency.setTargetAtTime(500 + rush * 1100 + Math.sin(now * 1.3) * 160, now, 0.2);
      draught.gain.gain.setTargetAtTime(0.02 + rush * 0.1, now, 0.2);
      if (nextAt < now) nextAt = now + 0.05;
      const beat = 60 / (playing ? 132 + energy * 68 : 104) / 2;
      while (nextAt < now + 0.14) { strike(nextAt, beat, energy, playing, grip); nextAt += beat; step += 1; }
    },
    play(noise, amount = 0) {
      const now = ctx.currentTime + 0.005;
      switch (noise) {
        case 'go':
          streak = 0;
          step = 0;
          voice([330, 300, 620, 560], now, 0.55, 0.9, [700, 1900]);
          break;
        case 'act':
          // A fanfare, one step higher each time.
          [0, 0, 7, 12].forEach((s, i) => { for (const part of [0, 4]) tone('sawtooth', sung(s + part), sung(s + part), now + [0, 0.09, 0.18, 0.3][i], i === 3 ? 0.4 : 0.1, 0.16); });
          voice([260, 420, 380], now + 0.1, 0.5, 0.7, [600, 1300]);
          rush('highpass', 4000, 8000, now + 0.3, 0.35, 0.25);
          break;
        case 'giant':
          tone('sine', 90, 24, now, 0.8, 1);
          rush('lowpass', 900, 60, now, 0.6, 1);
          voice([70, 95, 80, 60], now + 0.15, 1, 1, [300, 700]);
          break;
        case 'rank':
          [12, 16, 19, 24].forEach((s, i) => tone('triangle', sung(s), sung(s), now + i * 0.06, 0.2, 0.22));
          break;
        case 'grab':
        case 'gold': {
          streak = Math.min(14, amount);
          const base = note(12 + [0, 2, 4, 7, 9][streak % 5] + 12 * Math.floor(streak / 5));
          const chime = noise === 'gold' ? [1, 1.25, 1.5, 2, 2.5] : [1, 1.5];
          chime.forEach((ratio, i) => tone('triangle', base * ratio, base * ratio, now + i * 0.05, 0.28, 0.32));
          rush('highpass', 3000, 6000, now, 0.12, 0.25);
          break;
        }
        case 'windup':
          voice([110, 125, 170, 240], now, 0.78, 0.55, [420, 1100]);
          tone('sine', 90, 260, now, 0.78, 0.16);
          break;
        case 'yank':
          // More hands, more grunt.
          for (let i = 0; i < amount; i += 1) voice([300 - i * 45, 480 - i * 60, 240 - i * 30], now + 0.03 + i * 0.035, 0.3, 0.26, [500 + i * 90, 1200]);
          rush('bandpass', 500, 3600, now, 0.2, 0.9);
          tone('square', 320, 70, now, 0.2, 0.3);
          voice([420, 700, 360], now + 0.04, 0.34, 0.5, [800, 1500]);
          break;
        case 'trick':
          rush('bandpass', 900, 5200, now, 0.18, 0.7);
          [0, 4, 7, 12, 16].forEach((s, i) => tone('square', note(s + 12 + amount), note(s + 12 + amount), now + 0.06 + i * 0.055, 0.14, 0.14));
          // And down they go, one after another.
          for (let i = 0; i < amount * 2; i += 1) tone('sine', 210 - i * 12, 70, now + 0.24 + i * 0.055, 0.1, 0.4);
          break;
        case 'hop':
          tone('sine', 210, 620, now, 0.24, 0.4);
          voice([360, 520, 480], now, 0.3, 0.6, [650, 2000]);
          break;
        case 'land':
          tone('sine', 170, 60, now, 0.14, 0.6);
          rush('lowpass', 900, 200, now, 0.12, 0.4);
          break;
        case 'crack':
          rush('highpass', 1500, 4000, now, 0.07, 0.8);
          rush('highpass', 1200, 3000, now + 0.11, 0.06, 0.6);
          tone('sawtooth', 700, 120, now + 0.12, 0.65, 0.16);
          break;
        case 'slam':
          tone('sine', 120, 32, now, 0.5, 1);
          rush('lowpass', 1400, 90, now, 0.4, 0.9);
          break;
        case 'bonk':
          tone('square', 520, 180, now, 0.16, 0.4);
          tone('sine', 260, 60, now, 0.3, 0.8);
          voice([500, 380], now + 0.06, 0.26, 0.6, [500, 900]);
          break;
        case 'slip':
          voice([620, 760, 640, 780, 600], now, 0.62, 0.5, [900, 2300]);
          break;
        case 'saved':
          tone('triangle', 500, 900, now, 0.14, 0.22);
          voice([430, 330, 210], now + 0.04, 0.42, 0.45, [650, 1500]);
          break;
        case 'thrown':
          tone('sine', 1500, 170, now, 0.95, 0.4);
          voice([700, 900, 520, 260], now, 0.95, 0.7, [850, 1700]);
          break;
        case 'splat':
          rush('lowpass', 1800, 120, now, 0.3, 1);
          tone('sine', 150, 38, now, 0.35, 1);
          // Little birds, though they are moons.
          for (let i = 0; i < 7; i += 1) tone('sine', 2100 + (i % 3) * 260, 2900 + (i % 2) * 300, now + 0.4 + i * 0.17, 0.08, 0.13);
          [0, -1, -2, -3].forEach((s, i) => tone('sawtooth', note(s - 5), note(s - 5) * (i === 3 ? 0.9 : 1), now + 0.32 + i * 0.24, i === 3 ? 0.7 : 0.22, 0.2));
          break;
        case 'fray':
          for (let i = 0; i < 4; i += 1) rush('highpass', 1800, 5200, now + i * 0.07, 0.05, 0.5);
          voice([700, 880, 760, 940], now, 0.4, 0.5, [900, 2400]);
          break;
        case 'laugh':
          for (let i = 0; i < 6; i += 1) voice([300 - i * 16, 210 - i * 10], now + i * 0.14, 0.12, 0.6, [700, 1200]);
          break;
        case 'win':
          [0, 4, 7, 12, 7, 12, 16].forEach((s, i) => { tone('square', note(s + 12), note(s + 12), now + i * 0.1, i === 6 ? 0.7 : 0.16, 0.18); tone('triangle', note(s), note(s), now + i * 0.1, 0.3, 0.3); });
          voice([330, 300, 700, 640, 660], now + 0.2, 1, 0.9, [700, 1900]);
          break;
      }
    },
  };
}
