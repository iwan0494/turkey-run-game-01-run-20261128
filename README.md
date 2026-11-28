# Turkey Run — Thanksgiving Escape

[![make.fun](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/c/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/iwan0494/turkey-run-game-01-run-20261128/rank.svg)](https://make.fun/c/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/iwan0494/turkey-run-game-01-run-20261128/reward.svg)](https://make.fun/c/turkey-run-game-01)

An original HTML5 canvas game for the [make.fun turkey escape game bounty](https://make.fun/c/turkey-run-game-01): you are a turkey on Thanksgiving morning, and the farmer wants you for dinner. Run the farmyard, cross the barn, dodge the oven and the carving knife in the kitchen — and slip out the back door to freedom.

## How to play

Open `game/index.html` in a desktop browser (Chrome). No network, no build step, no install.

| Key | Action |
| --- | --- |
| Arrows / WASD | Run left and right |
| Space | Jump (hop fences and snare traps) |
| Shift | Sprint (drains stamina) |
| S / Down | Hide in a haystack (the farmer loses your trail) |
| P | Pause |
| M | Mute |
| R | Restart after being caught or escaping |

## The game

- **Three stages, one long farm:** the farmyard, the barn, then the kitchen. The farmer gets faster and the traps get denser as you go.
- **A farmer who hunts:** he patrols his beat, chases when he spots you (`!`), searches where he last saw you (`?`) when you slip away, and cuts you off near the exits.
- **Real choices:** outrun him with a sprint, hop the fences, hide in the hay, or risk the mud and the snares for the corn.
- **Hazards:** fences, snare traps, mud puddles, a glowing hot oven, and a carving knife sliding on its rail.
- **Pickups:** corn for points, golden corn for big points, feathers for extra lives, pie for full stamina.
- **HUD:** lives, score, distance to freedom, stage name, stamina bar. Title screen, end screens for **caught** and **escaped**, restart with R or a click.
- **Sound:** every effect is synthesized live with WebAudio (gobbles, the spotted sting, pickups, the caught dirge, the escape fanfare, a small autumn jig). No audio files.

## Layout

```
game/
  index.html        the page: canvas + script tags, nothing else
  src/
    config.js       constants, autumn palette, math helpers
    audio.js        WebAudio synth: every sound effect + music
    input.js        keyboard + mouse state
    turkey.js       the player: run, jump, sprint, hide, hurt
    farmer.js       the farmer AI: patrol / chase / search / taunt
    hazards.js      fences, traps, oven, knife, pickups, particles
    stages.js       the world layout: farmyard, barn, kitchen
    render.js       all canvas art: farm, turkey, farmer, HUD, screens
    main.js         game loop, state machine, camera, screenshot hooks
screenshots/        real renders of the game (title, run, caught, escaped)
vendor/
  makefun-game.ts   the kit's dossier library, copied unchanged
main.ts             the entry program: copies game/ + screenshots/ to
                    /output and writes /output/dossier.json
```

## Entry

Built for make.fun competition `turkey-run-game-01`. `main.ts` (Node 22, standard library only) hands the game in: it copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

License: MIT. All art, sounds, music and names are original to this game.
