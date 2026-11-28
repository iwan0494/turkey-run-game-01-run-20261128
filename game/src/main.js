// main.js — Turkey Run: Thanksgiving Escape
// One job: the game loop and the state machine — title, run, caught, escaped, pause —
// plus the camera, stage changes, and the ?shot= hooks that stage the screenshots.
// Every other file owns one piece; this file wires them together.

const game = {
  state: 'title', // title | play | paused | caught | escaped
  turkey: createTurkey(),
  farmer: createFarmer(),
  world: buildWorld(),
  camX: 0,
  time: 0,
  stage: 0,
  bannerTimer: 0,
  nearHay: false,
  best: 0,
  shotMode: null,
  frozen: false, // screenshot mode: staging is done, the world holds still

  startRun() {
    this.turkey = createTurkey();
    this.farmer = createFarmer();
    this.world = buildWorld();
    particles = createParticles();
    this.camX = 0;
    this.stage = 0;
    this.bannerTimer = 2.4;
    this.state = 'play';
    this.nearHay = false;
    this.frozen = false; // a real run unfreezes (screenshot staging may have frozen it)
    Sound.ensure();
    Sound.startMusic();
    Sound.gobble();
  },

  endRun(escaped) {
    this.state = escaped ? 'escaped' : 'caught';
    this.bannerTimer = 0; // the stage banner must not bleed through the end screen
    Sound.stopMusic();
    const s = totalScore(this.turkey, this.world);
    if (s > this.best) {
      this.best = s;
      try {
        window.localStorage.setItem('turkey-run-best', String(s));
      } catch (e) {
        /* private mode: best score just lives for the session */
      }
    }
    if (escaped) Sound.escaped();
    else Sound.caught();
  },

  update(dt) {
    if (this.frozen) return; // screenshot staging is done: hold the frame still
    this.time += dt;
    if (this.state === 'title') return;
    if (this.state === 'paused') return;
    if (this.state === 'caught' || this.state === 'escaped') {
      updateParticles(dt);
      return;
    }
    // --- play ---
    updateTurkey(this.turkey, dt, this.world);
    updateFarmer(this.farmer, this.turkey, dt, this.world);
    updateHazards(this.world, this.turkey, dt, this.time);
    checkHazards(this.world, this.turkey);
    checkPickups(this.world, this.turkey);
    updateParticles(dt);

    this.nearHay = !!nearestHay(this.turkey, this.world) && !this.turkey.hidden;

    // Stage changes: the run gets harder as the turkey crosses the farm.
    const s = stageIndexAt(this.turkey.x);
    if (s !== this.stage) {
      this.stage = s;
      this.bannerTimer = 2.6;
      Sound.stageClear();
    }
    if (this.bannerTimer > 0) this.bannerTimer -= dt;

    // Camera follows the turkey, clamped to the world.
    const targetCam = clamp(this.turkey.x - CFG.VIEW_W * 0.42, 0, CFG.WORLD_W - CFG.VIEW_W);
    this.camX = lerp(this.camX, targetCam, Math.min(1, dt * 6));

    // Caught: no lives left.
    if (this.turkey.lives <= 0) {
      this.endRun(false);
      return;
    }
    // Escaped: through the kitchen back door.
    if (this.turkey.x >= CFG.EXIT_X - 10) {
      const bonus = this.turkey.lives * CFG.ESCAPE_LIFE_BONUS;
      this.turkey._escapeBonus = bonus;
      this.endRun(true);
    }
  },

  render(ctx) {
    ctx.clearRect(0, 0, CFG.VIEW_W, CFG.VIEW_H);
    if (this.state === 'title') {
      drawTitle(ctx, this, this.time);
      return;
    }
    drawBackground(ctx, this.camX, this.stage, this.time);
    ctx.save();
    ctx.translate(-Math.round(this.camX), 0);
    drawWorld(ctx, this.world, this.camX, this.time);
    drawTurkey(ctx, this.turkey, this.time);
    drawFarmer(ctx, this.farmer, this.time);
    drawParticles(ctx);
    ctx.restore();
    drawHUD(ctx, this);
    if (this.state === 'paused') drawPause(ctx);
    else if (this.state === 'caught') drawEnd(ctx, this, false);
    else if (this.state === 'escaped') drawEnd(ctx, this, true);
  },
};

function frame(now) {
  const dt = Math.min(0.033, (now - frame.last) / 1000 || 0.016);
  frame.last = now;

  if (game.state === 'play') {
    if (Input.hit('p')) game.state = 'paused';
    else if (Input.hit('m')) Sound.toggleMute();
  } else if (game.state === 'paused') {
    if (Input.hit('p')) game.state = 'play';
  } else if (game.state === 'title') {
    if (Input.hit('m')) Sound.toggleMute();
  } else if (game.state === 'caught' || game.state === 'escaped') {
    if (Input.hit('r', 'enter', ' ')) game.startRun();
  }

  game.update(dt);
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  game.render(ctx);
  Input.endFrame();
  requestAnimationFrame(frame);
}
frame.last = 0;

// Screenshot hooks: ?shot=title | play | caught | escaped stages a deterministic
// frame of the real game, so the screenshots are honest renders of the code.
function applyShotMode() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return;
  game.shotMode = shot;
  if (shot === 'title') {
    game.state = 'title';
  } else if (shot === 'play') {
    game.startRun();
    // Fast-forward 3.5 seconds of a scripted run in the bright farmyard: hold
    // right + sprint, hop the fence at ~620 and the snare at ~1020.
    const rng = makeRng(7);
    void rng;
    for (let i = 0; i < 210; i++) {
      Input.keys['arrowright'] = true;
      Input.keys['shift'] = i > 30 && i < 200;
      if (i === 80 || i === 160) Input.pressed[' '] = true;
      game.update(1 / 60);
      Input.endFrame();
    }
    Input.keys = {};
    // Put the farmer right on the turkey's tail for the chase shot.
    game.farmer.x = game.turkey.x - 150;
    game.farmer.state = 'chase';
    game.farmer.alertBubble = 1.1;
    game.camX = clamp(game.turkey.x - CFG.VIEW_W * 0.42, 0, CFG.WORLD_W - CFG.VIEW_W);
  } else if (shot === 'caught') {
    game.startRun();
    for (let i = 0; i < 120; i++) {
      Input.keys['arrowright'] = true;
      game.update(1 / 60);
      Input.endFrame();
    }
    Input.keys = {};
    game.turkey.lives = 0;
    game.turkey.maxX = 820;
    game.turkey.corn = 4;
    game.endRun(false);
  } else if (shot === 'escaped') {
    game.startRun();
    game.turkey.x = CFG.EXIT_X - 12;
    game.turkey.maxX = CFG.EXIT_X - 12;
    game.turkey.corn = 11;
    game.stage = 2;
    game.endRun(true);
  }
  // Staging is done: freeze the world so the live loop cannot catch the turkey
  // (or drift anything) between staging and the screenshot.
  game.frozen = true;
  window.__shotReady = true;
}

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game');
  canvas.width = CFG.VIEW_W;
  canvas.height = CFG.VIEW_H;
  Input.init(canvas);
  try {
    game.best = parseInt(window.localStorage.getItem('turkey-run-best') || '0', 10) || 0;
  } catch (e) {
    game.best = 0;
  }
  applyShotMode();
  if (!game.shotMode) window.__shotReady = true;
  requestAnimationFrame(frame);
});
