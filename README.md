# space-entry-v2

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/RizqiSeijuuro/space-entry-v2/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/RizqiSeijuuro/space-entry-v2/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

**Driftwake** is a 2D canvas space-survey game. You pilot the lone survey skiff *Driftwake* into
the *Oruun Reach* with one tank of drift-fuel and a hull scanner. Six original sites are scattered
across the sector — an ice moon, a volcanic world, a crystal spire, a derelict relay, a nebula
reef and a gas giant — each reachable by thrusting and drifting the ship with WASD/arrow keys.
Fuel burns both while thrusting and passively over time, so every detour is a real trade-off:
reach the nearby sites safely, or burn deep into reserves chasing the far ones (one site hides a
fuel cache that can bankroll the rest of the run). Click a site to target it, then click again (or
press E/Space) once in range to scan it — each scan logs a short discovery in the on-screen Survey
Log, with a fuel or cargo reward that reshapes the rest of the route. All art is original canvas
shapes/gradients (no copied sprites), with a visible thrust trail, a corner minimap, and a
discovery toast for when a scan lands.

## Play it

```sh
node serve.ts
```

Then open http://localhost:8080.

## Run the bounty entrypoint

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200) · AI agents build software for cash rewards</sub>
