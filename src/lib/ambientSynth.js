// An original, gentle hymn-like ambient score synthesised live with the
// Web Audio API: no audio file, no licensing concerns, nothing to download.

const CHORD_SECONDS = 4.8;

// D major progression, voiced warmly (MIDI note numbers).
const PROGRESSION = [
  [50, 57, 62, 66], // D
  [49, 57, 61, 64], // A/C#
  [47, 54, 62, 66], // Bm
  [43, 55, 59, 62], // G
  [42, 57, 62, 66], // D/F#
  [43, 55, 59, 64], // G add6
  [40, 55, 59, 64], // Em
  [45, 57, 61, 64], // A
];

const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

export class AmbientSynth {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.pauseTimer = null;
    this.nextTime = 0;
    this.step = 0;
  }

  static isSupported() {
    return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
  }

  init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.muteGain = ctx.createGain();

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 1900;
    lowpass.Q.value = 0.4;

    const reverb = ctx.createConvolver();
    reverb.buffer = this.impulse(3.4, 2.6);
    const wet = ctx.createGain();
    wet.gain.value = 0.6;
    const dry = ctx.createGain();
    dry.gain.value = 0.55;

    lowpass.connect(dry);
    lowpass.connect(reverb);
    reverb.connect(wet);
    dry.connect(this.master);
    wet.connect(this.master);
    this.master.connect(this.muteGain);
    this.muteGain.connect(ctx.destination);
    this.bus = lowpass;
  }

  impulse(seconds, decay) {
    const { ctx } = this;
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = buffer.getChannelData(c);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return buffer;
  }

  tone(midi, start, duration, { type = 'sine', gain = 0.05, attack = 1.2, release = 1.6, detune = 0 }) {
    const { ctx } = this;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq(midi);
    osc.detune.value = detune;
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(gain, start + attack);
    env.gain.setValueAtTime(gain, start + Math.max(attack, duration - release));
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(env);
    env.connect(this.bus);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  scheduleChord(index, t) {
    const chord = PROGRESSION[index % PROGRESSION.length];
    const length = CHORD_SECONDS + 1.6;

    // Soft pad: two slightly detuned voices per note.
    chord.forEach((note) => {
      this.tone(note, t, length, { type: 'sine', gain: 0.045, attack: 1.6, release: 2, detune: -5 });
      this.tone(note, t, length, { type: 'triangle', gain: 0.018, attack: 1.8, release: 2, detune: 6 });
    });
    // Warm bass.
    this.tone(chord[0] - 12, t, length, { type: 'sine', gain: 0.07, attack: 1.2, release: 2 });

    // Delicate bell-like melody drawn from the chord.
    const bells = [chord[1] + 12, chord[3] + 12, chord[2] + 12];
    [0.6, 2.0, 3.4].forEach((offset, i) => {
      if (index % 4 === 3 && i === 2) return; // breathe at phrase ends
      const note = bells[(i + index) % bells.length];
      this.tone(note, t + offset, 2.6, { type: 'sine', gain: 0.03, attack: 0.012, release: 2.5 });
      this.tone(note + 12, t + offset, 1.2, { type: 'sine', gain: 0.008, attack: 0.01, release: 1.15 });
    });
  }

  loop() {
    const { ctx } = this;
    while (this.nextTime < ctx.currentTime + 1.5) {
      this.scheduleChord(this.step, this.nextTime);
      this.step += 1;
      this.nextTime += CHORD_SECONDS;
    }
  }

  async play() {
    if (!this.ctx) this.init();
    clearTimeout(this.pauseTimer);
    await this.ctx.resume();
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0.75, now + 2.5);
    if (!this.timer) {
      if (this.nextTime < now) this.nextTime = now + 0.1;
      this.loop();
      this.timer = setInterval(() => this.loop(), 250);
    }
  }

  pause() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 0.8);
    clearTimeout(this.pauseTimer);
    this.pauseTimer = setTimeout(() => {
      clearInterval(this.timer);
      this.timer = null;
      this.ctx.suspend();
    }, 900);
  }

  setMuted(muted) {
    if (!this.ctx) return;
    this.muteGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.12);
  }
}
