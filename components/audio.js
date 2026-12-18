'use client';

let ctx = null;
let master = null;
let loopTimer = null;
let playing = false;

const N = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};

// Jingle Bells: [note, beats]
const MELODY = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
];
const BASS = ['C4', 'C4', 'F4', 'C4', 'G4', 'G4', 'C4', 'C4'];

function ensure() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
}

function tone(freq, start, dur, type = 'triangle', vol = 0.5) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(vol, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, start + dur);
  o.connect(g).connect(master);
  o.start(start);
  o.stop(start + dur + 0.05);
}

function bellAt(freq, start, vol = 0.35) {
  tone(freq, start, 1.2, 'sine', vol);
  tone(freq * 2.76, start, 0.6, 'sine', vol * 0.35);
  tone(freq * 5.4, start, 0.3, 'sine', vol * 0.15);
}

function scheduleSong() {
  const beat = 0.26;
  let t = ctx.currentTime + 0.05;
  let total = 0;
  for (const [n, b] of MELODY) {
    bellAt(N[n], t + total * beat, 0.3);
    total += b;
  }
  const bars = Math.ceil(total / 4);
  for (let i = 0; i < bars; i++) {
    tone(N[BASS[i % BASS.length]] / 2, t + i * 4 * beat, 4 * beat * 0.9, 'triangle', 0.25);
  }
  return total * beat * 1000;
}

export function startMusic() {
  ensure();
  if (playing) return;
  playing = true;
  const run = () => {
    if (!playing) return;
    const ms = scheduleSong();
    loopTimer = setTimeout(run, ms + 600);
  };
  run();
}

export function stopMusic() {
  playing = false;
  clearTimeout(loopTimer);
  if (master && ctx) {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(0, ctx.currentTime);
    const m = master;
    setTimeout(() => {
      m.disconnect();
    }, 50);
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
  }
}

export function ding() {
  try {
    ensure();
    const notes = [N.C5, N.E5, N.G5, N.A4, N.D5];
    bellAt(notes[(Math.random() * notes.length) | 0] * 2, ctx.currentTime, 0.18);
  } catch {}
}

export function hoHoHo() {
  try {
    ensure();
    const t = ctx.currentTime;
    [0, 0.28, 0.56].forEach((d) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(140, t + d);
      o.frequency.exponentialRampToValueAtTime(95, t + d + 0.22);
      g.gain.setValueAtTime(0, t + d);
      g.gain.linearRampToValueAtTime(0.25, t + d + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.25);
      o.connect(g).connect(master);
      o.start(t + d);
      o.stop(t + d + 0.3);
    });
  } catch {}
}
