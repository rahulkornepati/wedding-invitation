// Background music controller shared by the envelope (which starts it) and the
// nav button (which mutes / unmutes it).
//
// Browsers only allow sound after the visitor interacts with the page, and
// iPhones require it to begin inside that tap itself. So startMusic() is
// called directly from the envelope's click handler (or the first tap on the
// page for visitors who arrive on a section link).
//
// A visitor's choice to mute is remembered on their device, so the music does
// not start again on their next visit.

import { AmbientSynth } from './ambientSynth.js';
import { MUSIC_FILE } from '../data/wedding.js';

const STORAGE_KEY = 'wedding-music-muted';
const listeners = new Set();
let engine = null;

const readMuted = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

let state = {
  available: Boolean(MUSIC_FILE) || AmbientSynth.isSupported(),
  started: false, // music has been started at least once
  playing: false, // currently audible
  muted: readMuted(),
};

const set = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn(state));
};

export const getMusicState = () => state;
export function subscribeMusic(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function getEngine() {
  if (engine) return engine;
  if (MUSIC_FILE) {
    const audio = new Audio(`${import.meta.env.BASE_URL}${MUSIC_FILE}`);
    audio.loop = true;
    audio.volume = 0.55;
    engine = { kind: 'file', audio };
  } else {
    engine = { kind: 'synth', synth: new AmbientSynth() };
  }
  return engine;
}

function play() {
  const e = getEngine();
  const done = () => set({ started: true, playing: true });
  if (e.kind === 'file') {
    return e.audio.play().then(done, () => {
      // Missing or blocked file: fall back to the built-in score once.
      if (!AmbientSynth.isSupported()) return set({ available: false });
      engine = { kind: 'synth', synth: new AmbientSynth() };
      return engine.synth.play().then(done);
    });
  }
  return e.synth.play().then(done, () => set({ available: false }));
}

function stop() {
  const e = engine;
  if (!e) return;
  if (e.kind === 'file') e.audio.pause();
  else e.synth.pause();
  set({ playing: false });
}

/** Start the music as the visitor enters, unless they muted it before. Call inside a tap/click. */
export function startMusic() {
  if (!state.available || state.started || state.muted) return;
  set({ started: true });
  play();
}

/** Mute / unmute, remembering the choice. Called from the nav button (a click). */
export function toggleMusic() {
  if (!state.available) return;
  const muted = state.playing; // audible -> mute; silent -> play
  try {
    localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
  } catch {
    /* private mode: just don't remember */
  }
  set({ muted });
  if (muted) stop();
  else play();
}
