// audio.js — Turkey Run: Thanksgiving Escape
// One job: every sound, synthesized live with WebAudio. No audio files, no network.
// All sounds are original bleeps written for this game; the game runs fine muted
// (or before any user gesture, when the browser has not unlocked audio yet).

const Sound = {
  ctx: null,
  master: null,
  muted: false,
  musicTimer: null,
  musicStep: 0,

  // Lazily created on the first user gesture; safe to call any time.
  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
      return true;
    } catch (e) {
      return false;
    }
  },

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
    return this.muted;
  },

  // One short oscillator note with a pitch slide and an exponential fade.
  tone(freqA, freqB, dur, type, vol, when) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + (when || 0);
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freqA, t0);
    if (freqB && freqB !== freqA) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqB), t0 + dur);
    g.gain.setValueAtTime(vol || 0.16, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  },

  // A burst of filtered noise (thuds, snaps, footsteps).
  noise(dur, vol, freq, when) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + (when || 0);
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = freq || 800;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol || 0.2, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t0);
  },

  gobble() {
    // The turkey's own call: two quick descending clucks.
    this.tone(520, 300, 0.09, 'square', 0.14, 0);
    this.tone(480, 260, 0.09, 'square', 0.14, 0.11);
    this.tone(560, 320, 0.07, 'square', 0.1, 0.22);
  },

  alert() {
    // Spotted! A rising sting that says "run".
    this.tone(220, 660, 0.22, 'sawtooth', 0.16, 0);
    this.tone(330, 880, 0.18, 'sawtooth', 0.12, 0.08);
  },

  pickup(golden) {
    this.tone(golden ? 660 : 520, golden ? 990 : 780, 0.1, 'sine', 0.18, 0);
    this.tone(golden ? 880 : 660, golden ? 1320 : 990, 0.12, 'sine', 0.16, 0.09);
  },

  jump() {
    this.tone(280, 560, 0.14, 'sine', 0.12, 0);
  },

  step() {
    this.noise(0.05, 0.05, 500, 0);
  },

  hurt() {
    this.noise(0.18, 0.28, 400, 0);
    this.tone(180, 60, 0.3, 'sawtooth', 0.2, 0);
  },

  snap() {
    // A trap springing shut.
    this.noise(0.08, 0.3, 2400, 0);
    this.tone(1400, 300, 0.12, 'square', 0.14, 0);
  },

  hide() {
    this.tone(400, 700, 0.12, 'sine', 0.1, 0);
    this.tone(500, 800, 0.1, 'sine', 0.08, 0.1);
  },

  caught() {
    // Down the minor scale: dinner is served.
    const notes = [392, 370, 349, 311];
    for (let i = 0; i < notes.length; i++) this.tone(notes[i], notes[i] * 0.94, 0.28, 'triangle', 0.2, i * 0.22);
    this.noise(0.3, 0.2, 300, 0.8);
  },

  escaped() {
    // Up the major scale: freedom tastes like pie.
    const notes = [523, 659, 784, 1047];
    for (let i = 0; i < notes.length; i++) this.tone(notes[i], notes[i], 0.22, 'triangle', 0.18, i * 0.14);
    this.tone(1319, 1319, 0.4, 'triangle', 0.16, 0.6);
  },

  stageClear() {
    this.tone(523, 523, 0.12, 'triangle', 0.16, 0);
    this.tone(784, 784, 0.2, 'triangle', 0.16, 0.12);
  },

  // A tiny looping autumn jig, scheduled a bar at a time. Original melody.
  startMusic() {
    if (!this.ctx || this.musicTimer) return;
    const melody = [392, 440, 523, 440, 392, 330, 392, 0, 392, 440, 523, 587, 523, 440, 392, 0];
    this.musicStep = 0;
    this.musicTimer = setInterval(() => {
      if (this.muted || !this.ctx) return;
      const n = melody[this.musicStep % melody.length];
      if (n) this.tone(n, n, 0.22, 'triangle', 0.05, 0);
      if (this.musicStep % 4 === 0) this.tone(131, 131, 0.3, 'sine', 0.06, 0);
      this.musicStep++;
    }, 230);
  },

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  },
};
