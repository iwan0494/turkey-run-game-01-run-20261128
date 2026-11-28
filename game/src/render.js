// render.js — Turkey Run: Thanksgiving Escape
// One job: everything the eye sees — the farm, barn and kitchen, the turkey and the
// farmer, the HUD, and the title / end screens. All art is drawn in code (canvas
// vector shapes), original to this game, in one autumn palette.

function drawBackground(ctx, camX, stageIdx, time) {
  const st = STAGES[stageIdx];
  const g = ctx.createLinearGradient(0, 0, 0, CFG.GROUND_Y);
  g.addColorStop(0, st.sky[0]);
  g.addColorStop(0.6, st.sky[1]);
  g.addColorStop(1, st.sky[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CFG.VIEW_W, CFG.GROUND_Y);

  // Sun + slow clouds (parallax).
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath();
  ctx.arc(820 - camX * 0.05, 84, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 243, 214, 0.85)';
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 340 - camX * 0.12) % 1200 + 1200) % 1200 - 120;
    const cy = 60 + i * 34;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52, 15, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 34, cy + 5, 36, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (stageIdx === 0) {
    // Farmyard: a red barn on the horizon and rolling hills.
    ctx.fillStyle = PALETTE.leafDark;
    ctx.beginPath();
    ctx.moveTo(0, CFG.GROUND_Y);
    ctx.quadraticCurveTo(300, CFG.GROUND_Y - 70, 640, CFG.GROUND_Y);
    ctx.quadraticCurveTo(820, CFG.GROUND_Y - 50, 960, CFG.GROUND_Y);
    ctx.fill();
    ctx.fillStyle = PALETTE.barnRed;
    ctx.fillRect(120 - camX * 0.2, CFG.GROUND_Y - 120, 150, 120);
    ctx.beginPath();
    ctx.moveTo(105 - camX * 0.2, CFG.GROUND_Y - 120);
    ctx.lineTo(195 - camX * 0.2, CFG.GROUND_Y - 168);
    ctx.lineTo(285 - camX * 0.2, CFG.GROUND_Y - 120);
    ctx.fill();
    ctx.fillStyle = PALETTE.barnDark;
    ctx.fillRect(175 - camX * 0.2, CFG.GROUND_Y - 62, 42, 62);
  } else if (stageIdx === 1) {
    // Barn: wooden planks and a hanging lantern.
    ctx.fillStyle = '#4a2c14';
    ctx.fillRect(0, 0, CFG.VIEW_W, CFG.GROUND_Y);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    for (let y = 24; y < CFG.GROUND_Y; y += 46) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CFG.VIEW_W, y);
      ctx.stroke();
    }
    const lx = 480 - ((camX * 0.3) % 960);
    ctx.strokeStyle = '#2b1a0c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, 56);
    ctx.stroke();
    ctx.fillStyle = '#ffca3a';
    ctx.beginPath();
    ctx.arc(lx, 74, 16 + Math.sin(time * 3) * 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 202, 58, 0.18)';
    ctx.beginPath();
    ctx.arc(lx, 74, 52, 0, Math.PI * 2);
    ctx.fill();
    // A round barn window with moonlight, and hay bales stacked in the dark.
    const wx = 760 - ((camX * 0.15) % 960);
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(wx, 120, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2b1a0c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(wx - 34, 120);
    ctx.lineTo(wx + 34, 120);
    ctx.moveTo(wx, 86);
    ctx.lineTo(wx, 154);
    ctx.stroke();
    ctx.fillStyle = '#3a2410';
    for (let i = 0; i < 3; i++) {
      const bx = 120 + i * 260 - ((camX * 0.2) % 960);
      ctx.beginPath();
      ctx.arc(bx, CFG.GROUND_Y, 46, Math.PI, 0);
      ctx.fill();
    }
  } else {
    // Kitchen: checkered tile wall, a window, hanging pans.
    ctx.fillStyle = '#e8d5b0';
    ctx.fillRect(0, 0, CFG.VIEW_W, CFG.GROUND_Y);
    ctx.fillStyle = '#c96f3b';
    for (let y = 0; y < CFG.GROUND_Y; y += 52) {
      for (let x = (y / 52) % 2 === 0 ? 0 : 26; x < CFG.VIEW_W; x += 52) {
        ctx.fillRect(x, y, 26, 26);
      }
    }
    ctx.fillStyle = '#bfe3f0';
    ctx.fillRect(660 - camX * 0.08, 60, 150, 120);
    ctx.strokeStyle = '#7a4e24';
    ctx.lineWidth = 6;
    ctx.strokeRect(660 - camX * 0.08, 60, 150, 120);
    ctx.beginPath();
    ctx.moveTo(735 - camX * 0.08, 60);
    ctx.lineTo(735 - camX * 0.08, 180);
    ctx.moveTo(660 - camX * 0.08, 120);
    ctx.lineTo(810 - camX * 0.08, 120);
    ctx.stroke();
    ctx.fillStyle = '#5d3a1a';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(150 + i * 70 - camX * 0.06, 90, 24, 0, Math.PI);
      ctx.fill();
    }
  }

  // Ground band.
  const groundTop = stageIdx === 0 ? PALETTE.groundFarmTop : stageIdx === 1 ? PALETTE.groundBarnTop : PALETTE.groundKitchenTop;
  const ground = stageIdx === 0 ? PALETTE.groundFarm : stageIdx === 1 ? PALETTE.groundBarn : PALETTE.groundKitchen;
  ctx.fillStyle = groundTop;
  ctx.fillRect(0, CFG.GROUND_Y, CFG.VIEW_W, 10);
  ctx.fillStyle = ground;
  ctx.fillRect(0, CFG.GROUND_Y + 10, CFG.VIEW_W, CFG.VIEW_H - CFG.GROUND_Y - 10);
}

function drawDecor(ctx, d) {
  if (d.kind === 'pumpkin') {
    ctx.fillStyle = '#e76f11';
    ctx.beginPath();
    ctx.ellipse(d.x, CFG.GROUND_Y - 12 * d.s, 20 * d.s, 15 * d.s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(d.x, CFG.GROUND_Y - 26 * d.s);
    ctx.lineTo(d.x, CFG.GROUND_Y - 2 * d.s);
    ctx.stroke();
    ctx.fillStyle = '#3a5a40';
    ctx.fillRect(d.x - 2, CFG.GROUND_Y - 32 * d.s, 5, 8);
  } else if (d.kind === 'tree') {
    ctx.fillStyle = '#6b4423';
    ctx.fillRect(d.x - 6, CFG.GROUND_Y - 90 * d.s, 12, 90 * d.s);
    ctx.fillStyle = '#c1440e';
    ctx.beginPath();
    ctx.arc(d.x, CFG.GROUND_Y - 110 * d.s, 42 * d.s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e9c46a';
    ctx.beginPath();
    ctx.arc(d.x - 22 * d.s, CFG.GROUND_Y - 92 * d.s, 26 * d.s, 0, Math.PI * 2);
    ctx.arc(d.x + 22 * d.s, CFG.GROUND_Y - 92 * d.s, 26 * d.s, 0, Math.PI * 2);
    ctx.fill();
  } else if (d.kind === 'crate') {
    ctx.fillStyle = '#a4713a';
    ctx.fillRect(d.x - 20, CFG.GROUND_Y - 40, 40, 40);
    ctx.strokeStyle = '#7a4e24';
    ctx.lineWidth = 3;
    ctx.strokeRect(d.x - 20, CFG.GROUND_Y - 40, 40, 40);
    ctx.beginPath();
    ctx.moveTo(d.x - 20, CFG.GROUND_Y - 40);
    ctx.lineTo(d.x + 20, CFG.GROUND_Y);
    ctx.moveTo(d.x + 20, CFG.GROUND_Y - 40);
    ctx.lineTo(d.x - 20, CFG.GROUND_Y);
    ctx.stroke();
  }
}

function drawWorld(ctx, world, camX, time) {
  // Mud puddles.
  for (const m of world.mud) {
    ctx.fillStyle = '#6b4a2f';
    ctx.beginPath();
    ctx.ellipse(m.x, CFG.GROUND_Y + 4, m.w / 2, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.ellipse(m.x - m.w / 5, CFG.GROUND_Y + 2, m.w / 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Haystacks (hide spots) — golden mounds with a little flag.
  for (const h of world.hay) {
    ctx.fillStyle = PALETTE.hayDark;
    ctx.beginPath();
    ctx.arc(h.x, CFG.GROUND_Y, 40, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = PALETTE.hay;
    ctx.beginPath();
    ctx.arc(h.x, CFG.GROUND_Y, 34, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = PALETTE.hayDark;
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(h.x + i * 12, CFG.GROUND_Y - 8);
      ctx.lineTo(h.x + i * 14, CFG.GROUND_Y - 30);
      ctx.stroke();
    }
  }
  for (const d of world.decor) drawDecor(ctx, d);
  // Fences.
  for (const f of world.fences) {
    ctx.fillStyle = '#7a4e24';
    ctx.fillRect(f.x - f.w / 2 - 4, CFG.GROUND_Y - f.h, 8, f.h);
    ctx.fillRect(f.x + f.w / 2 - 4, CFG.GROUND_Y - f.h, 8, f.h);
    ctx.fillStyle = '#a4713a';
    ctx.fillRect(f.x - f.w / 2 - 10, CFG.GROUND_Y - f.h + 8, f.w + 20, 9);
    ctx.fillRect(f.x - f.w / 2 - 10, CFG.GROUND_Y - f.h + 32, f.w + 20, 9);
  }
  // Snare traps.
  for (const tr of world.traps) {
    if (tr.sprung) {
      ctx.strokeStyle = '#555';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tr.x, CFG.GROUND_Y + 2, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(tr.x - 16, CFG.GROUND_Y + 2);
      ctx.lineTo(tr.x + 16, CFG.GROUND_Y + 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#3d3d3d';
      ctx.beginPath();
      ctx.ellipse(tr.x, CFG.GROUND_Y + 3, 20, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#999';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tr.x, CFG.GROUND_Y + 2, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#c9a227';
      ctx.beginPath();
      ctx.arc(tr.x, CFG.GROUND_Y - 2, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Corn pickups (bobbing).
  for (const c of world.corn) {
    if (c.taken) continue;
    const bob = Math.sin(time * 3 + c.x) * 4;
    ctx.save();
    ctx.translate(c.x, c.y + bob);
    ctx.rotate(-0.5);
    ctx.fillStyle = c.golden ? '#ffd700' : '#f4d35e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#588157';
    ctx.beginPath();
    ctx.ellipse(0, 14, 10, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Feather (extra life) and pie (stamina).
  for (const f of world.feathers) {
    if (f.taken) continue;
    const bob = Math.sin(time * 2.5 + f.x) * 4;
    ctx.save();
    ctx.translate(f.x, f.y + bob);
    ctx.rotate(0.6);
    ctx.fillStyle = '#e9c46a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c1440e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(0, 16);
    ctx.stroke();
    ctx.restore();
  }
  for (const p of world.pies) {
    if (p.taken) continue;
    const bob = Math.sin(time * 3 + p.x) * 3;
    ctx.save();
    ctx.translate(p.x, p.y + bob);
    ctx.fillStyle = '#d9a05b';
    ctx.beginPath();
    ctx.ellipse(0, 4, 18, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c1440e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Ovens (kitchen): black box, glowing mouth, chimney smoke is particles.
  for (const o of world.ovens) {
    ctx.fillStyle = PALETTE.ovenBody;
    ctx.fillRect(o.x - o.w / 2, o.y - o.h, o.w, o.h);
    ctx.fillStyle = '#222';
    ctx.fillRect(o.x - o.w / 2 + 12, o.y - o.h + 14, o.w - 24, 52);
    const glow = 0.55 + Math.sin(time * 5 + o.x) * 0.25;
    ctx.fillStyle = `rgba(255, 107, 53, ${glow})`;
    ctx.fillRect(o.x - o.w / 2 + 18, o.y - o.h + 20, o.w - 36, 40);
    ctx.fillStyle = '#666';
    ctx.fillRect(o.x - o.w / 2 + 12, o.y - 46, o.w - 24, 10);
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HOT!', o.x, o.y - o.h - 12);
  }
  // Carving knives on rails.
  for (const k of world.knives) {
    ctx.strokeStyle = '#7a4e24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(k.cx - k.range - 20, k.y - 58);
    ctx.lineTo(k.cx + k.range + 20, k.y - 58);
    ctx.stroke();
    ctx.save();
    ctx.translate(k.x, k.y - 30);
    ctx.rotate(Math.sin(k.phase * 2) * 0.18);
    ctx.fillStyle = '#5d3a1a';
    ctx.fillRect(-4, -28, 8, 14);
    ctx.fillStyle = PALETTE.knifeBlade;
    ctx.beginPath();
    ctx.moveTo(-12, -14);
    ctx.lineTo(12, -14);
    ctx.lineTo(8, 26);
    ctx.lineTo(-8, 26);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillRect(-8, -12, 3, 34);
    ctx.restore();
  }
  // The back door: freedom. Golden light spills out of it.
  ctx.fillStyle = 'rgba(255, 217, 122, 0.35)';
  ctx.beginPath();
  ctx.moveTo(CFG.EXIT_X - 60, CFG.GROUND_Y);
  ctx.lineTo(CFG.EXIT_X + 60, CFG.GROUND_Y);
  ctx.lineTo(CFG.EXIT_X + 30, CFG.GROUND_Y - 170);
  ctx.lineTo(CFG.EXIT_X - 30, CFG.GROUND_Y - 170);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(CFG.EXIT_X - 42, CFG.GROUND_Y - 150, 84, 150);
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(CFG.EXIT_X - 32, CFG.GROUND_Y - 140, 64, 130);
  ctx.fillStyle = '#8d5a2b';
  ctx.beginPath();
  ctx.arc(CFG.EXIT_X + 24, CFG.GROUND_Y - 75, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FREEDOM →', CFG.EXIT_X, CFG.GROUND_Y - 162);
  void camX;
}

function drawTurkey(ctx, t, time) {
  if (t.hidden) {
    // Tucked in the hay: only tail feathers poke out, plus a HIDDEN tag.
    const h = t.hideTarget;
    if (h) {
      ctx.save();
      ctx.translate(h.x, CFG.GROUND_Y - 26);
      for (let i = -1; i <= 1; i++) {
        ctx.fillStyle = ['#c1440e', '#e9c46a', '#7a4a21'][i + 1];
        ctx.save();
        ctx.rotate(i * 0.35);
        ctx.beginPath();
        ctx.ellipse(0, -12, 5, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.fillStyle = PALETTE.hudBg;
      ctx.fillRect(h.x - 34, CFG.GROUND_Y - 92, 68, 22);
      ctx.fillStyle = PALETTE.hudText;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HIDDEN', h.x, CFG.GROUND_Y - 77);
    }
    return;
  }
  const blink = t.invuln > 0 && Math.floor(time * 12) % 2 === 0;
  if (blink) ctx.globalAlpha = 0.35;
  ctx.save();
  ctx.translate(t.x, t.y);
  ctx.scale(t.dir, 1);
  const run = Math.abs(t.vx) > 20 && t.onGround;
  const legSwing = run ? Math.sin(t.runPhase) * 10 : 0;
  // Tail fan.
  for (let i = -2; i <= 2; i++) {
    ctx.fillStyle = ['#7a4a21', '#c1440e', '#e9c46a', '#c1440e', '#7a4a21'][i + 2];
    ctx.save();
    ctx.translate(-20, -30);
    ctx.rotate(i * 0.42 - 0.15);
    ctx.beginPath();
    ctx.ellipse(-8, -14, 7, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Legs.
  ctx.strokeStyle = '#e8a04c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-6, -12);
  ctx.lineTo(-6 + legSwing, 0);
  ctx.moveTo(6, -12);
  ctx.lineTo(6 - legSwing, 0);
  ctx.stroke();
  // Body.
  ctx.fillStyle = PALETTE.turkeyBody;
  ctx.beginPath();
  ctx.ellipse(0, -26, 24, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing.
  ctx.fillStyle = PALETTE.turkeyWing;
  ctx.beginPath();
  ctx.ellipse(-4, -24, 13, 9, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // Head + beak + wattle.
  ctx.fillStyle = PALETTE.turkeyBody;
  ctx.beginPath();
  ctx.arc(20, -46, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4a259';
  ctx.beginPath();
  ctx.moveTo(28, -48);
  ctx.lineTo(40, -44);
  ctx.lineTo(28, -41);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d62828';
  ctx.beginPath();
  ctx.ellipse(27, -37, 3, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(23, -49, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(24, -49, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawFarmer(ctx, f, time) {
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.scale(f.dir, 1);
  const walk = Math.abs(f.vx) > 10 ? Math.sin(f.walkPhase) * 8 : 0;
  const lean = f.state === 'chase' ? 0.12 : 0;
  ctx.rotate(lean);
  // Legs (overalls).
  ctx.strokeStyle = PALETTE.farmerOveralls;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-5, -34);
  ctx.lineTo(-5 + walk, 0);
  ctx.moveTo(5, -34);
  ctx.lineTo(5 - walk, 0);
  ctx.stroke();
  // Torso (red shirt) + overalls bib.
  ctx.fillStyle = PALETTE.farmerShirt;
  ctx.fillRect(-13, -62, 26, 30);
  ctx.fillStyle = PALETTE.farmerOveralls;
  ctx.fillRect(-10, -62, 20, 16);
  // Arms: one holds the pitchfork.
  ctx.strokeStyle = PALETTE.farmerShirt;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(10, -56);
  ctx.lineTo(22, -30);
  ctx.stroke();
  ctx.strokeStyle = '#8d6e3f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(22, -78);
  ctx.lineTo(22, -6);
  ctx.stroke();
  ctx.strokeStyle = '#c0c0c0';
  ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(22 + i * 6, -78);
    ctx.lineTo(22 + i * 6, -92);
    ctx.stroke();
  }
  // Head, beard, straw hat.
  ctx.fillStyle = PALETTE.farmerSkin;
  ctx.beginPath();
  ctx.arc(2, -72, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e0cc';
  ctx.beginPath();
  ctx.arc(2, -64, 9, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = PALETTE.farmerHat;
  ctx.beginPath();
  ctx.ellipse(2, -80, 17, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2, -82, 9, Math.PI, 0);
  ctx.fill();
  // Eyes: angry when chasing.
  ctx.fillStyle = '#222';
  if (f.state === 'chase') {
    ctx.fillRect(6, -76, 4, 2);
    ctx.fillRect(11, -76, 4, 2);
  } else {
    ctx.beginPath();
    ctx.arc(8, -74, 1.6, 0, Math.PI * 2);
    ctx.arc(13, -74, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Speech bubbles: "!" spotted, "?" searching.
  if (f.alertBubble > 0) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(f.x, f.y - 118, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d62828';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', f.x, f.y - 111);
  } else if (f.questionBubble > 0) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(f.x, f.y - 118, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e5fa3';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', f.x, f.y - 112);
  }
  void time;
}

function drawParticles(ctx) {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = clamp(p.life, 0, 1);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.kind === 'feather') {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 4, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = p.color;
      ctx.fillRect(-3, -3, 6, 6);
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, 10 + (1.6 - p.life) * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawHeart(ctx, x, y, s, filled) {
  ctx.fillStyle = filled ? '#e63946' : 'rgba(255,255,255,0.25)';
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.2, y, x - s * 0.5, y - s * 0.9, x, y - s * 0.2);
  ctx.bezierCurveTo(x + s * 0.5, y - s * 0.9, x + s * 1.2, y, x, y + s * 0.9);
  ctx.fill();
}

function drawHUD(ctx, game) {
  const t = game.turkey;
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, 0, CFG.VIEW_W, 46);
  // Lives.
  for (let i = 0; i < Math.max(3, t.lives); i++) drawHeart(ctx, 26 + i * 30, 24, 11, i < t.lives);
  // Score + corn.
  ctx.fillStyle = PALETTE.hudText;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCORE ' + totalScore(t, game.world), 150, 29);
  ctx.font = '15px sans-serif';
  ctx.fillText('🌽 ' + t.corn, 300, 28);
  // Progress to freedom.
  const prog = clamp(t.maxX / CFG.EXIT_X, 0, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(400, 16, 220, 14);
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(400, 16, 220 * prog, 14);
  ctx.fillStyle = PALETTE.hudText;
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = 'rgba(40, 20, 8, 0.9)';
  ctx.lineWidth = 3;
  ctx.strokeText(Math.floor(t.maxX / CFG.METER_PX) + 'm / ' + Math.floor(CFG.EXIT_X / CFG.METER_PX) + 'm to freedom', 510, 27);
  ctx.fillText(Math.floor(t.maxX / CFG.METER_PX) + 'm / ' + Math.floor(CFG.EXIT_X / CFG.METER_PX) + 'm to freedom', 510, 27);
  ctx.textAlign = 'right';
  ctx.fillText(STAGES[game.stage].name, 940, 20);
  ctx.font = '12px sans-serif';
  ctx.fillText(Sound.muted ? 'M: sound OFF' : 'M: sound on', 940, 37);
  // Stamina bar.
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(16, CFG.VIEW_H - 22, 160, 10);
  ctx.fillStyle = t.stamina > 30 ? '#80ed99' : '#ff9e7a';
  ctx.fillRect(16, CFG.VIEW_H - 22, 160 * (t.stamina / CFG.STAMINA_MAX), 10);
  ctx.fillStyle = PALETTE.hudText;
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SPRINT (Shift)', 182, CFG.VIEW_H - 13);
  // Hide hint when near hay.
  if (game.nearHay && !t.hidden) {
    ctx.fillStyle = PALETTE.hudBg;
    ctx.fillRect(CFG.VIEW_W / 2 - 110, CFG.VIEW_H - 64, 220, 26);
    ctx.fillStyle = PALETTE.hudText;
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Press S to HIDE in the hay!', CFG.VIEW_W / 2, CFG.VIEW_H - 46);
  }
  // Stage banner.
  if (game.bannerTimer > 0) {
    ctx.globalAlpha = clamp(game.bannerTimer, 0, 1);
    ctx.fillStyle = 'rgba(40, 20, 8, 0.8)';
    ctx.fillRect(CFG.VIEW_W / 2 - 260, 90, 520, 74);
    ctx.fillStyle = '#ffd97a';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(STAGES[game.stage].name, CFG.VIEW_W / 2, 122);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '15px sans-serif';
    ctx.fillText(STAGES[game.stage].sub, CFG.VIEW_W / 2, 148);
    ctx.globalAlpha = 1;
  }
}

function button(ctx, x, y, w, h, label) {
  const hover = Input.mouseX >= x && Input.mouseX <= x + w && Input.mouseY >= y && Input.mouseY <= y + h;
  ctx.fillStyle = hover ? '#e76f11' : '#c1440e';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#fff3d6';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + 7);
  return Input.clickIn(x, y, w, h);
}

function drawTitle(ctx, game, time) {
  drawBackground(ctx, 200 + Math.sin(time * 0.1) * 40, 0, time);
  // The turkey and the farmer, posed on the title lawn.
  const demoTurkey = { x: 330, y: CFG.GROUND_Y, vx: 0, dir: 1, invuln: 0, hidden: false, runPhase: time * 2, onGround: true };
  const demoFarmer = { x: 620, y: CFG.GROUND_Y, vx: 0, dir: -1, state: 'patrol', alertBubble: 0, questionBubble: 0, walkPhase: time * 2 };
  drawTurkey(ctx, demoTurkey, time);
  drawFarmer(ctx, demoFarmer, time);
  ctx.fillStyle = 'rgba(40, 20, 8, 0.45)';
  ctx.fillRect(0, 0, CFG.VIEW_W, CFG.VIEW_H);
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TURKEY RUN', CFG.VIEW_W / 2, 128);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('— Thanksgiving Escape —', CFG.VIEW_W / 2, 166);
  ctx.font = '17px sans-serif';
  ctx.fillText('The farmer wants you for dinner. Run the farm, cross the barn,', CFG.VIEW_W / 2, 210);
  ctx.fillText('dodge the oven and the carving knife — and slip out the back door!', CFG.VIEW_W / 2, 234);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '15px sans-serif';
  ctx.fillText('Arrows / WASD move  •  Space jump  •  Shift sprint  •  S hide in hay', CFG.VIEW_W / 2, 268);
  ctx.fillText('Grab corn for points, feathers for extra lives, pie for stamina.', CFG.VIEW_W / 2, 290);
  const clicked = button(ctx, CFG.VIEW_W / 2 - 110, 320, 220, 52, '▶  START RUN');
  if (clicked || Input.hit('enter', ' ')) game.startRun();
  if (game.best > 0) {
    ctx.fillStyle = PALETTE.hudText;
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Best score: ' + game.best, CFG.VIEW_W / 2, 410);
  }
  ctx.fillStyle = 'rgba(255, 243, 214, 0.75)';
  ctx.font = '13px sans-serif';
  ctx.fillText('An original game: art, sounds and story drawn and written for this bounty.', CFG.VIEW_W / 2, 510);
}

function drawEnd(ctx, game, escaped) {
  ctx.fillStyle = escaped ? 'rgba(20, 60, 20, 0.72)' : 'rgba(40, 10, 10, 0.78)';
  ctx.fillRect(0, 0, CFG.VIEW_W, CFG.VIEW_H);
  ctx.fillStyle = escaped ? '#b7e4c7' : '#ffb4a2';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(escaped ? 'ESCAPED!' : 'CAUGHT!', CFG.VIEW_W / 2, 150);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px sans-serif';
  ctx.fillText(
    escaped
      ? 'You slipped out the back door — no turkey dinner tonight!'
      : 'The farmer got you... Thanksgiving dinner is served. Run again!',
    CFG.VIEW_W / 2,
    196
  );
  const t = game.turkey;
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText('Score: ' + totalScore(t, game.world) + '    Distance: ' + Math.floor(t.maxX / CFG.METER_PX) + 'm', CFG.VIEW_W / 2, 250);
  ctx.fillText('Corn: ' + t.corn + '    Best: ' + Math.max(game.best, totalScore(t, game.world)), CFG.VIEW_W / 2, 282);
  const clicked = button(ctx, CFG.VIEW_W / 2 - 110, 320, 220, 52, '↻  RUN AGAIN');
  if (clicked || Input.hit('r', 'enter', ' ')) game.startRun();
  ctx.fillStyle = 'rgba(255, 243, 214, 0.75)';
  ctx.font = '14px sans-serif';
  ctx.fillText('Press R or click the button to run again.', CFG.VIEW_W / 2, 420);
}

function drawPause(ctx) {
  ctx.fillStyle = 'rgba(20, 20, 20, 0.6)';
  ctx.fillRect(0, 0, CFG.VIEW_W, CFG.VIEW_H);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PAUSED', CFG.VIEW_W / 2, 250);
  ctx.font = '16px sans-serif';
  ctx.fillText('Press P to keep running.', CFG.VIEW_W / 2, 286);
}
