// render.js — one job: draw one frame — starfield, sites (with scan rings and labels),
// the ship, particles, the target line, and the corner minimap. Reads state, mutates nothing.

import { SCAN, PALETTE, WORLD } from './constants.js';

export function drawSites(ctx, camera, sites, scanManager, now) {
  for (const site of sites) {
    const s = camera.worldToScreen(site.x, site.y);
    if (s.x < -120 || s.x > camera.width + 120 || s.y < -120 || s.y > camera.height + 120) continue;

    if (site.ring) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, site.radius * 1.7, site.radius * 0.55, 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const grad = ctx.createRadialGradient(s.x - site.radius * 0.3, s.y - site.radius * 0.3, site.radius * 0.1, s.x, s.y, site.radius);
    grad.addColorStop(0, site.palette[0]);
    grad.addColorStop(0.6, site.palette[1]);
    grad.addColorStop(1, site.palette[2]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(s.x, s.y, site.radius, 0, Math.PI * 2);
    ctx.fill();

    if (site.scanned) {
      ctx.strokeStyle = 'rgba(94,230,168,0.9)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(s.x, s.y, site.radius + 6, 0, Math.PI * 2);
      ctx.stroke();
    } else if (scanManager.scanningId === site.id) {
      ctx.strokeStyle = PALETTE.scanRing;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(s.x, s.y, site.radius + 10, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * scanManager.progress);
      ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(108,242,255,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, SCAN.range, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (scanManager.selectedId === site.id) {
      ctx.strokeStyle = PALETTE.reticle;
      ctx.lineWidth = 2;
      const pulse = 4 + Math.sin(now * 4) * 2;
      ctx.strokeRect(s.x - site.radius - pulse, s.y - site.radius - pulse, (site.radius + pulse) * 2, (site.radius + pulse) * 2);
    }

    ctx.fillStyle = PALETTE.textPrimary;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(site.name, s.x, s.y + site.radius + 18);
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '11px monospace';
    ctx.fillText(site.scanned ? 'charted' : site.kind, s.x, s.y + site.radius + 32);
  }
}

export function drawTargetLine(ctx, camera, ship, scanManager, sites) {
  const site = scanManager.selectedSite(sites);
  if (!site || site.scanned) return;
  const a = camera.worldToScreen(ship.x, ship.y);
  const b = camera.worldToScreen(site.x, site.y);
  ctx.save();
  ctx.setLineDash([6, 8]);
  ctx.strokeStyle = PALETTE.reticleDim;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.restore();
}

export function drawMinimap(ctx, canvasW, canvasH, ship, sites, scanManager) {
  const size = 150;
  const margin = 14;
  const ox = canvasW - size - margin;
  const oy = canvasH - size - margin;
  const worldW = WORLD.maxX - WORLD.minX;
  const worldH = WORLD.maxY - WORLD.minY;
  const toMap = (x, y) => ({
    x: ox + ((x - WORLD.minX) / worldW) * size,
    y: oy + ((y - WORLD.minY) / worldH) * size,
  });

  ctx.save();
  ctx.fillStyle = 'rgba(8,12,24,0.78)';
  ctx.strokeStyle = 'rgba(108,242,255,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(ox, oy, size, size, 8);
  ctx.fill();
  ctx.stroke();

  for (const site of sites) {
    const p = toMap(site.x, site.y);
    ctx.fillStyle = site.scanned ? '#5ee6a8' : scanManager.selectedId === site.id ? PALETTE.reticle : '#8aa0d8';
    ctx.beginPath();
    ctx.arc(p.x, p.y, site.scanned ? 3 : 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  const sp = toMap(ship.x, ship.y);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
