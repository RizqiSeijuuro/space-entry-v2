// starfield.js — one job: generate and draw the parallax star background and a few soft
// nebula clouds, all original procedural canvas shapes (gradients/arcs) — no copied art.

import { mulberry32 } from './util.js';
import { STARFIELD, WORLD } from './constants.js';

export function buildStarfield(seed = 1337) {
  const rand = mulberry32(seed);
  const spanX = (WORLD.maxX - WORLD.minX) * 1.4;
  const spanY = (WORLD.maxY - WORLD.minY) * 1.4;
  const layers = STARFIELD.layers.map((def) => {
    const stars = [];
    for (let i = 0; i < def.count; i++) {
      stars.push({
        x: (rand() - 0.5) * spanX,
        y: (rand() - 0.5) * spanY,
        r: def.size[0] + rand() * (def.size[1] - def.size[0]),
      });
    }
    return { ...def, stars };
  });
  const nebulae = [
    { x: -900, y: -600, r: 520, c1: 'rgba(108,70,200,0.18)', c2: 'rgba(108,70,200,0)' },
    { x: 1200, y: 300, r: 620, c1: 'rgba(30,140,160,0.16)', c2: 'rgba(30,140,160,0)' },
    { x: -200, y: 850, r: 480, c1: 'rgba(190,70,120,0.14)', c2: 'rgba(190,70,120,0)' },
  ];
  return { layers, nebulae };
}

export function drawStarfield(ctx, camera, field) {
  ctx.save();
  for (const neb of field.nebulae) {
    const s = camera.worldToScreen(neb.x, neb.y);
    const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, neb.r);
    g.addColorStop(0, neb.c1);
    g.addColorStop(1, neb.c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(s.x, s.y, neb.r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const layer of field.layers) {
    ctx.fillStyle = layer.color;
    for (const star of layer.stars) {
      // Parallax: far layers move less with the camera than near ones.
      const sx = (star.x - camera.x * layer.speed) + camera.width / 2;
      const sy = (star.y - camera.y * layer.speed) + camera.height / 2;
      const wx = ((sx % camera.width) + camera.width) % camera.width;
      const wy = ((sy % camera.height) + camera.height) % camera.height;
      ctx.beginPath();
      ctx.arc(wx, wy, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
