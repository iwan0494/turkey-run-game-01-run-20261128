// config.js — Turkey Run: Thanksgiving Escape
// One job: every tunable constant, the autumn palette, and tiny math helpers.
// Nothing here reads the network or touches the DOM.

const CFG = {
  // Canvas and world.
  VIEW_W: 960,
  VIEW_H: 540,
  GROUND_Y: 470,
  WORLD_W: 4800,
  STAGE_W: 1600, // farmyard 0-1600, barn 1600-3200, kitchen 3200-4800
  EXIT_X: 4680, // the kitchen back door: reach it and the turkey is free
  GRAVITY: 1900,
  // Turkey.
  TURKEY_RUN: 235,
  TURKEY_SPRINT: 335,
  TURKEY_JUMP: -640,
  TURKEY_ACCEL: 2600,
  STAMINA_MAX: 100,
  STAMINA_DRAIN: 34, // per second while sprinting
  STAMINA_REGEN: 20, // per second while not sprinting
  HIDE_RADIUS: 62, // how close to a haystack the turkey must be to hide
  START_LIVES: 3,
  INVULN_TIME: 2.0,
  // Farmer (speed grows per stage: the chase gets harder).
  FARMER_PATROL: 78,
  FARMER_CHASE: [170, 210, 250],
  FARMER_SEARCH: 120,
  FARMER_SIGHT: 430,
  FARMER_CATCH: 36,
  // Scoring.
  CORN_SCORE: 100,
  GOLD_CORN_SCORE: 300,
  ESCAPE_LIFE_BONUS: 500,
  METER_PX: 50, // pixels of progress per displayed metre
};

// Autumn palette: orange, brown, gold, dark green. One coherent Thanksgiving look.
const PALETTE = {
  skyTop: '#f7b267',
  skyMid: '#f4845f',
  skyLow: '#e76f51',
  sun: '#ffd97a',
  groundFarm: '#8a5a2b',
  groundFarmTop: '#a4713a',
  groundBarn: '#5d3a1a',
  groundBarnTop: '#7a4e24',
  groundKitchen: '#b08968',
  groundKitchenTop: '#c9a06c',
  barnRed: '#a63d2f',
  barnDark: '#7c2d22',
  hay: '#e9c46a',
  hayDark: '#c9a227',
  leafGreen: '#588157',
  leafDark: '#3a5a40',
  turkeyBody: '#7a4a21',
  turkeyDark: '#5d3517',
  turkeyWing: '#8d5a2b',
  featherRed: '#c1440e',
  featherGold: '#e9c46a',
  featherBrown: '#7a4a21',
  farmerShirt: '#c0392b',
  farmerOveralls: '#2e5fa3',
  farmerSkin: '#f2c09a',
  farmerHat: '#e9c46a',
  ovenBody: '#3d3d3d',
  ovenGlow: '#ff6b35',
  knifeBlade: '#dfe6ea',
  hudBg: 'rgba(40, 20, 8, 0.72)',
  hudText: '#ffe8b3',
  cream: '#fff3d6',
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Small deterministic RNG (mulberry32) so the screenshot fast-forward is repeatable.
function makeRng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
