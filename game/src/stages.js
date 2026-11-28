// stages.js — Turkey Run: Thanksgiving Escape
// One job: the world itself — where every fence, trap, haystack, corn cob, oven and
// knife stands, and how the three stages (farmyard, barn, kitchen) grow harder.
// The run is one long farm: farmyard, then barn, then kitchen, then the back door.

const STAGES = [
  {
    name: 'STAGE 1 — THE FARMYARD',
    sub: 'Outrun the farmer across the yard',
    sky: ['#f7b267', '#f4845f', '#e76f51'],
  },
  {
    name: 'STAGE 2 — THE BARN',
    sub: 'Dark, cramped, and full of snares',
    sky: ['#d99a5b', '#a85f33', '#6e3a1e'],
  },
  {
    name: 'STAGE 3 — THE KITCHEN',
    sub: 'Past the oven and the carving knife — freedom is the back door!',
    sky: ['#e8a04c', '#c96f3b', '#96482a'],
  },
];

function stageIndexAt(x) {
  if (x < CFG.STAGE_W) return 0;
  if (x < CFG.STAGE_W * 2) return 1;
  return 2;
}

function buildWorld() {
  const world = {
    fences: [],
    traps: [],
    mud: [],
    hay: [],
    corn: [],
    feathers: [],
    pies: [],
    ovens: [],
    knives: [],
    decor: [], // pumpkins, trees, crates: scenery only, no collision
  };

  const fence = (x) => world.fences.push({ x, w: 26, h: 66 });
  const trap = (x) => world.traps.push({ x, sprung: false });
  const mud = (x, w) => world.mud.push({ x, w: w || 130 });
  const hay = (x) => world.hay.push({ x, w: 78 });
  const corn = (x, y, golden) => world.corn.push({ x, y: y || CFG.GROUND_Y - 46, golden: !!golden, taken: false });
  const feather = (x) => world.feathers.push({ x, y: CFG.GROUND_Y - 60, taken: false });
  const pie = (x) => world.pies.push({ x, y: CFG.GROUND_Y - 46, taken: false });
  const pumpkin = (x, s) => world.decor.push({ kind: 'pumpkin', x, s: s || 1 });
  const tree = (x, s) => world.decor.push({ kind: 'tree', x, s: s || 1 });
  const crate = (x) => world.decor.push({ kind: 'crate', x });

  // ---- Stage 1: farmyard (x 0-1600). Gentle: one fence, one trap, open running.
  tree(240, 1.1);
  tree(520, 0.9);
  pumpkin(380, 1);
  pumpkin(760, 0.8);
  corn(300);
  corn(340);
  corn(430, CFG.GROUND_Y - 120); // a hop for a cob
  fence(620);
  corn(700);
  hay(880);
  trap(1020);
  corn(1080);
  corn(1120);
  mud(1250, 150);
  corn(1330);
  pumpkin(1420, 1.1);
  corn(1500, CFG.GROUND_Y - 120, true); // golden cob at the stage line

  // ---- Stage 2: barn (x 1600-3200). Denser: two fences, three traps, hay to hide in.
  crate(1700);
  crate(1740);
  hay(1850);
  fence(1980);
  trap(2120);
  corn(2200);
  trap(2350);
  mud(2480, 140);
  hay(2620);
  corn(2700);
  fence(2830);
  trap(2960);
  feather(2900);
  corn(3050);
  corn(3090);
  pumpkin(3150, 0.9);

  // ---- Stage 3: kitchen (x 3200-4800). The oven and the carving knife guard the door.
  world.ovens.push({ x: 3450, y: CFG.GROUND_Y, w: 150, h: 130, smokeTimer: 0 });
  corn(3600);
  corn(3640);
  world.knives.push({ cx: 3850, x: 3850, y: CFG.GROUND_Y, range: 120, phase: 0, speed: 1.7 });
  hay(3980);
  trap(4100);
  corn(4180);
  world.ovens.push({ x: 4300, y: CFG.GROUND_Y, w: 150, h: 130, smokeTimer: 0.2 });
  corn(4450, CFG.GROUND_Y - 120, true);
  world.knives.push({ cx: 4520, x: 4520, y: CFG.GROUND_Y, range: 90, phase: 1.4, speed: 2.2 });
  pie(4600);
  corn(4640);

  return world;
}
