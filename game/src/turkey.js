// turkey.js — Turkey Run: Thanksgiving Escape
// One job: the player turkey — its state, movement, jump, sprint, hiding, and hurt.
// The turkey runs right toward freedom; it can also step left to dodge or reposition.

function createTurkey() {
  return {
    x: 120, // feet position, world coordinates (the farmer starts behind, at x=30)
    y: CFG.GROUND_Y,
    vx: 0,
    vy: 0,
    w: 46,
    h: 52,
    dir: 1, // 1 facing right, -1 facing left
    onGround: true,
    sprinting: false,
    stamina: CFG.STAMINA_MAX,
    hidden: false,
    hideTarget: null, // the haystack the turkey is tucked into
    lives: CFG.START_LIVES,
    invuln: 0, // seconds of post-hit blinking
    stun: 0, // seconds the turkey cannot move (trap)
    runPhase: 0, // leg animation clock
    stepTimer: 0,
    maxX: 120, // furthest point reached: drives the distance score
    corn: 0,
    gobbleTimer: 4, // idle gobbles so the bird feels alive
  };
}

function nearestHay(turkey, world) {
  let best = null;
  let bestD = Infinity;
  for (const hay of world.hay) {
    const d = Math.abs(turkey.x - hay.x);
    if (d < bestD) {
      bestD = d;
      best = hay;
    }
  }
  return bestD <= CFG.HIDE_RADIUS ? best : null;
}

function updateTurkey(t, dt, world) {
  if (t.stun > 0) t.stun -= dt;
  if (t.invuln > 0) t.invuln -= dt;
  t.gobbleTimer -= dt;
  if (t.gobbleTimer <= 0) {
    t.gobbleTimer = 3 + Math.random() * 4;
    if (Math.random() < 0.5) Sound.gobble();
  }

  const canMove = t.stun <= 0;
  let move = 0;
  if (canMove && !t.hidden) {
    if (Input.down('arrowleft', 'a')) move -= 1;
    if (Input.down('arrowright', 'd')) move += 1;
  }

  // Hiding: press S / Down near a haystack to tuck in; any move key or S again pops out.
  const hay = nearestHay(t, world);
  if (canMove && Input.hit('s', 'arrowdown') && hay && !t.hidden) {
    t.hidden = true;
    t.hideTarget = hay;
    t.x = hay.x;
    t.vx = 0;
    Sound.hide();
  } else if (t.hidden && (Input.hit('s', 'arrowdown') || move !== 0 || Input.hit(' ', 'arrowup', 'w'))) {
    t.hidden = false;
    t.hideTarget = null;
  }
  if (t.hidden) {
    t.vx = 0;
    return; // tucked in the hay: still, safe, and invisible to the farmer
  }

  // Sprint costs stamina; walking regains it. Sprinting is the outrun choice.
  const wantSprint = Input.down('shift') && t.stamina > 1 && move !== 0;
  t.sprinting = wantSprint;
  if (wantSprint) {
    t.stamina = Math.max(0, t.stamina - CFG.STAMINA_DRAIN * dt);
  } else {
    t.stamina = Math.min(CFG.STAMINA_MAX, t.stamina + CFG.STAMINA_REGEN * dt);
  }

  // Mud slows the turkey to half speed: a real reason to jump the puddles.
  let speed = wantSprint ? CFG.TURKEY_SPRINT : CFG.TURKEY_RUN;
  if (onMud(t, world)) speed *= 0.5;

  const target = move * speed;
  const accel = t.onGround ? CFG.TURKEY_ACCEL : CFG.TURKEY_ACCEL * 0.6;
  if (t.vx < target) t.vx = Math.min(target, t.vx + accel * dt);
  else if (t.vx > target) t.vx = Math.max(target, t.vx - accel * dt);
  if (move !== 0) t.dir = move;

  // Jump: Space / Up / W. A short hop clears fences and traps.
  if (canMove && t.onGround && Input.hit(' ', 'arrowup', 'w')) {
    t.vy = CFG.TURKEY_JUMP;
    t.onGround = false;
    Sound.jump();
  }

  t.vy += CFG.GRAVITY * dt;
  t.x += t.vx * dt;
  t.y += t.vy * dt;
  if (t.y >= CFG.GROUND_Y) {
    t.y = CFG.GROUND_Y;
    t.vy = 0;
    t.onGround = true;
  }
  t.x = clamp(t.x, 24, CFG.WORLD_W - 24);

  // Fences are solid while the turkey is on the ground: hop them or go no further.
  for (const f of world.fences) {
    if (t.onGround && t.x + 18 > f.x - f.w / 2 && t.x - 18 < f.x + f.w / 2) {
      if (t.vx > 0) t.x = f.x - f.w / 2 - 18;
      else if (t.vx < 0) t.x = f.x + f.w / 2 + 18;
      t.vx = 0;
    }
  }

  if (t.x > t.maxX) t.maxX = t.x;

  // Run-cycle animation + footstep ticks.
  if (t.onGround && Math.abs(t.vx) > 20) {
    t.runPhase += dt * Math.abs(t.vx) * 0.055;
    t.stepTimer -= dt;
    if (t.stepTimer <= 0) {
      t.stepTimer = 0.24;
      Sound.step();
    }
  }
}

function onMud(t, world) {
  if (!t.onGround) return false;
  for (const m of world.mud) {
    if (t.x > m.x - m.w / 2 && t.x < m.x + m.w / 2) return true;
  }
  return false;
}

// The turkey is hurt: lose a life, get knocked away, blink invulnerable.
function hurtTurkey(t, fromX, cause) {
  if (t.invuln > 0 || t.lives <= 0) return false;
  t.lives -= 1;
  t.invuln = CFG.INVULN_TIME;
  t.hidden = false;
  t.hideTarget = null;
  t.vx = (t.x < fromX ? -1 : 1) * 320;
  t.vy = -260;
  t.onGround = false;
  if (cause === 'trap') {
    t.stun = 0.8;
    Sound.snap();
  } else {
    Sound.hurt();
  }
  spawnFeathers(t.x, t.y - 30);
  return true;
}
