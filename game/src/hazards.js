// hazards.js — Turkey Run: Thanksgiving Escape
// One job: the dangers that are not the farmer — fences, snare traps, mud, the oven
// and the swinging carving knife — plus the pickups (corn, feather, pie) and the
// particles that sell every hit. Update + collision live here; drawing lives in render.js.

function createParticles() {
  return [];
}

let particles = createParticles();

function spawnFeathers(x, y) {
  for (let i = 0; i < 10; i++) {
    particles.push({
      kind: 'feather',
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 160,
      vy: -40 - Math.random() * 120,
      life: 0.9 + Math.random() * 0.4,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 9,
      color: ['#c1440e', '#e9c46a', '#7a4a21'][i % 3],
    });
  }
}

function spawnSparkle(x, y, color) {
  for (let i = 0; i < 6; i++) {
    particles.push({
      kind: 'spark',
      x,
      y,
      vx: (Math.random() - 0.5) * 120,
      vy: (Math.random() - 0.5) * 120,
      life: 0.4,
      rot: 0,
      vr: 0,
      color: color || '#ffd97a',
    });
  }
}

function spawnSmoke(x, y) {
  particles.push({
    kind: 'smoke',
    x: x + (Math.random() - 0.5) * 60,
    y,
    vx: (Math.random() - 0.5) * 12,
    vy: -26 - Math.random() * 20,
    life: 1.6,
    rot: 0,
    vr: 0,
    color: '#8d8d8d',
  });
}

function updateParticles(dt) {
  for (const p of particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    if (p.kind === 'feather') p.vy += 260 * dt;
    if (p.kind === 'smoke') {
      p.vx *= 0.99;
      p.vy *= 0.995;
    }
  }
  particles = particles.filter((p) => p.life > 0);
  if (particles.length > 220) particles.splice(0, particles.length - 220);
}

// Traps, oven and knife: arm, swing, and hurt the turkey on contact.
function updateHazards(world, t, dt, time) {
  // The carving knife slides along its rail in the kitchen, back and forth.
  for (const k of world.knives) {
    k.phase += dt * k.speed;
    k.x = k.cx + Math.sin(k.phase) * k.range;
  }
  // The oven breathes smoke.
  for (const o of world.ovens) {
    o.smokeTimer -= dt;
    if (o.smokeTimer <= 0) {
      o.smokeTimer = 0.28;
      spawnSmoke(o.x, o.y - o.h - 6);
    }
  }
  void time;
}

function checkHazards(world, t) {
  if (t.lives <= 0 || t.invuln > 0) return;
  // Snare traps: step on one and it springs.
  for (const trap of world.traps) {
    if (!trap.sprung && t.onGround && Math.abs(t.x - trap.x) < 22 && Math.abs(t.y - CFG.GROUND_Y) < 30) {
      trap.sprung = true;
      hurtTurkey(t, trap.x, 'trap');
      return;
    }
  }
  // The oven: its mouth is hot. Touching it burns.
  for (const o of world.ovens) {
    if (t.x > o.x - o.w / 2 - 6 && t.x < o.x + o.w / 2 + 6 && t.y > o.y - o.h && t.y <= CFG.GROUND_Y + 4) {
      hurtTurkey(t, o.x, 'oven');
      return;
    }
  }
  // The carving knife: it sweeps the kitchen floor.
  for (const k of world.knives) {
    if (Math.abs(t.x - k.x) < 34 && t.y > k.y - 46 && t.y <= CFG.GROUND_Y + 4) {
      hurtTurkey(t, k.x, 'knife');
      return;
    }
  }
}

// Pickups: corn for score, a feather for an extra life, pie for full stamina.
function checkPickups(world, t) {
  for (const c of world.corn) {
    if (!c.taken && Math.abs(t.x - c.x) < 34 && Math.abs(t.y - 26 - c.y) < 44) {
      c.taken = true;
      t.corn += 1;
      spawnSparkle(c.x, c.y, c.golden ? '#ffd700' : '#ffd97a');
      Sound.pickup(c.golden);
    }
  }
  for (const f of world.feathers) {
    if (!f.taken && Math.abs(t.x - f.x) < 32 && Math.abs(t.y - 26 - f.y) < 44) {
      f.taken = true;
      t.lives = Math.min(5, t.lives + 1);
      spawnSparkle(f.x, f.y, '#e9c46a');
      Sound.pickup(true);
    }
  }
  for (const p of world.pies) {
    if (!p.taken && Math.abs(t.x - p.x) < 34 && Math.abs(t.y - 26 - p.y) < 44) {
      p.taken = true;
      t.stamina = CFG.STAMINA_MAX;
      spawnSparkle(p.x, p.y, '#ff9e7a');
      Sound.pickup(false);
    }
  }
}

function cornScore(t, world) {
  let s = 0;
  for (const c of world.corn) if (c.taken) s += c.golden ? CFG.GOLD_CORN_SCORE : CFG.CORN_SCORE;
  return s;
}

function totalScore(t, world) {
  return Math.floor(t.maxX / CFG.METER_PX) * 10 + cornScore(t, world);
}
