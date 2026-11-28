// farmer.js — Turkey Run: Thanksgiving Escape
// One job: the farmer AI — patrol, chase, search, and the "spotted" moment.
// He is the chase: when he sees the turkey he runs it down; when he loses it he
// searches the last place he saw it, then goes back to patrolling the farm.

function createFarmer() {
  return {
    x: 30, // starts BEHIND the turkey: the chase opens on the turkey's tail
    y: CFG.GROUND_Y,
    vx: 0,
    dir: -1,
    state: 'patrol', // patrol | alert | chase | search | taunt
    patrolMin: 30,
    patrolMax: 300,
    alertTimer: 0,
    lastSeenX: 0,
    searchTimer: 0,
    tauntTimer: 0,
    stateTimer: 0,
    alertBubble: 0, // seconds the "!" stays up after spotting the turkey
    questionBubble: 0, // seconds the "?" stays up while searching
    walkPhase: 0,
  };
}

function stageOf(x) {
  if (x < CFG.STAGE_W) return 0;
  if (x < CFG.STAGE_W * 2) return 1;
  return 2;
}

function farmerSpeed(f) {
  const s = stageOf(f.x);
  if (f.state === 'chase') return CFG.FARMER_CHASE[s];
  if (f.state === 'search') return CFG.FARMER_SEARCH;
  return CFG.FARMER_PATROL;
}

function canSeeFarmer(f, t) {
  if (t.hidden) return false; // tucked in the hay: invisible
  if (t.invuln > 0 && t.lives < CFG.START_LIVES) {
    // Freshly hurt and blinking: the farmer briefly loses the trail.
    return false;
  }
  const dx = Math.abs(t.x - f.x);
  if (dx > CFG.FARMER_SIGHT) return false;
  if (Math.abs(t.y - CFG.GROUND_Y) > 90) return false; // high in a jump, out of sight
  return true;
}

function updateFarmer(f, t, dt, world) {
  f.stateTimer += dt;
  if (f.alertBubble > 0) f.alertBubble -= dt;
  if (f.questionBubble > 0) f.questionBubble -= dt;

  const sees = canSeeFarmer(f, t);

  if (f.state === 'taunt') {
    // He just grabbed the turkey and is gloating. Then back to the hunt.
    f.vx = 0;
    f.tauntTimer -= dt;
    if (f.tauntTimer <= 0) {
      f.state = sees ? 'chase' : 'search';
      f.stateTimer = 0;
    }
    return;
  }

  if (f.state === 'alert') {
    // He has spotted the turkey and is winding up ("!") — the player gets a
    // beat to run before the chase starts. Never an instant grab.
    f.vx = 0;
    f.alertTimer -= dt;
    if (f.alertTimer <= 0) {
      f.state = canSeeFarmer(f, t) ? 'chase' : 'search';
      f.stateTimer = 0;
    }
    return;
  }

  if (sees) {
    f.lastSeenX = t.x;
    if (f.state !== 'chase') {
      f.state = 'alert';
      f.alertTimer = 0.8;
      f.stateTimer = 0;
      f.alertBubble = 0.9;
      Sound.alert();
    }
  } else if (f.state === 'chase') {
    // Lost the trail: go search where the turkey was last seen.
    f.state = 'search';
    f.stateTimer = 0;
    f.questionBubble = 2.2;
    f.searchTimer = 2.6;
  }

  let target = 0;
  if (f.state === 'chase') {
    // Cut the turkey off: aim slightly ahead of it, toward the exit.
    target = t.x + 46 * (t.x >= f.x ? 1 : -1);
  } else if (f.state === 'search') {
    target = f.lastSeenX;
    f.searchTimer -= dt;
    if (Math.abs(f.x - f.lastSeenX) < 24 || f.searchTimer <= 0) {
      // Searched the spot and found nothing: back to patrol, wider beat.
      f.state = 'patrol';
      f.stateTimer = 0;
      f.patrolMin = clamp(f.lastSeenX - 260, 40, CFG.WORLD_W - 300);
      f.patrolMax = clamp(f.lastSeenX + 260, 300, CFG.WORLD_W - 40);
    }
  } else {
    // Patrol: walk the beat, turn at the ends.
    target = f.dir > 0 ? f.patrolMax : f.patrolMin;
    if (Math.abs(f.x - target) < 12) f.dir = -f.dir;
  }

  const speed = farmerSpeed(f);
  const dx = target - f.x;
  if (Math.abs(dx) > 6) {
    f.dir = dx > 0 ? 1 : -1;
    f.vx = clamp(dx * 6, -speed, speed);
  } else {
    f.vx = 0;
  }
  f.x += f.vx * dt;
  f.x = clamp(f.x, 30, CFG.WORLD_W - 30);

  // Hop the fences like the turkey does, just slower and angrier.
  for (const fence of world.fences) {
    if (Math.abs(f.x - fence.x) < fence.w / 2 + 14) {
      f.x += f.dir * (fence.w / 2 + 16);
    }
  }

  if (Math.abs(f.vx) > 10) f.walkPhase += dt * Math.abs(f.vx) * 0.045;

  // The catch: close enough, turkey visible and not blinking.
  if (t.lives > 0 && !t.hidden && t.invuln <= 0 && Math.abs(t.x - f.x) < CFG.FARMER_CATCH && Math.abs(t.y - CFG.GROUND_Y) < 70) {
    if (hurtTurkey(t, f.x, 'caught')) {
      f.state = 'taunt';
      f.tauntTimer = 1.2;
      f.vx = 0;
    }
  }
}
