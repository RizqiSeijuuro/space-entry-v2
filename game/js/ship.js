// ship.js — one job: the player's craft, the Driftwake — its position/velocity physics,
// fuel accounting while thrusting, and drawing its own silhouette + engine glow. Thrust
// particles are spawned here but simulated by particles.js.

import { clamp } from './util.js';
import { SHIP, FUEL, PALETTE } from './constants.js';

export class Ship {
  constructor() {
    this.x = SHIP.startX;
    this.y = SHIP.startY;
    this.vx = 0;
    this.vy = 0;
    this.angle = -Math.PI / 2; // facing "up" at rest
    this.fuel = FUEL.max;
    this.cargo = 0;
    this.thrusting = false;
    this.stranded = false;
  }

  /** Advances physics by dt seconds given a thrust vector {dx,dy,active} from input.js. */
  update(dt, thrust, particles) {
    this.thrusting = thrust.active && this.fuel > 0;

    if (this.thrusting) {
      this.vx += thrust.dx * SHIP.thrustAccel * dt;
      this.vy += thrust.dy * SHIP.thrustAccel * dt;
      this.fuel = clamp(this.fuel - FUEL.drainPerSecThrust * dt, 0, FUEL.max);
      this.angle = Math.atan2(thrust.dy, thrust.dx);
      this.spawnThrustParticles(particles, thrust);
    } else {
      this.fuel = clamp(this.fuel - FUEL.drainPerSecIdle * dt, 0, FUEL.max);
    }

    // Drag: the "drift" — velocity bleeds off smoothly instead of stopping dead.
    const dragFactor = Math.exp(-SHIP.drag * dt);
    this.vx *= dragFactor;
    this.vy *= dragFactor;

    const speed = Math.hypot(this.vx, this.vy);
    if (speed > SHIP.maxSpeed) {
      const s = SHIP.maxSpeed / speed;
      this.vx *= s;
      this.vy *= s;
    }
    if (speed > 8) this.angle = Math.atan2(this.vy, this.vx);

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    this.stranded = this.fuel <= 0 && speed < 4;
  }

  speed() {
    return Math.hypot(this.vx, this.vy);
  }

  spawnThrustParticles(particles, thrust) {
    const back = this.angle + Math.PI;
    const px = this.x + Math.cos(back) * (SHIP.hullRadius * 0.9);
    const py = this.y + Math.sin(back) * (SHIP.hullRadius * 0.9);
    for (let i = 0; i < 2; i++) {
      const spread = (Math.random() - 0.5) * 0.6;
      const speed = 70 + Math.random() * 60;
      particles.spawn(
        px,
        py,
        Math.cos(back + spread) * speed + this.vx * 0.2,
        Math.sin(back + spread) * speed + this.vy * 0.2,
        Math.random() < 0.5 ? PALETTE.thrustCore : PALETTE.thrustOuter,
        0.35 + Math.random() * 0.25,
        2 + Math.random() * 1.6,
      );
    }
  }

  draw(ctx, camera) {
    const s = camera.worldToScreen(this.x, this.y);
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(this.angle);

    // Engine glow (drawn first, behind the hull), brighter while thrusting.
    if (this.thrusting) {
      const g = ctx.createRadialGradient(-SHIP.hullRadius, 0, 0, -SHIP.hullRadius, 0, 26);
      g.addColorStop(0, PALETTE.engineGlow);
      g.addColorStop(1, 'rgba(255,178,89,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(-SHIP.hullRadius, 0, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hull: a small angular courier silhouette — original shape, canvas path only.
    const r = SHIP.hullRadius;
    ctx.beginPath();
    ctx.moveTo(r * 1.3, 0);
    ctx.lineTo(-r * 0.7, r * 0.85);
    ctx.lineTo(-r * 0.3, 0);
    ctx.lineTo(-r * 0.7, -r * 0.85);
    ctx.closePath();
    const hullGrad = ctx.createLinearGradient(-r, 0, r * 1.3, 0);
    hullGrad.addColorStop(0, PALETTE.hullShade);
    hullGrad.addColorStop(1, PALETTE.hull);
    ctx.fillStyle = hullGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(10,14,26,0.8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Cockpit dot.
    ctx.fillStyle = PALETTE.reticle;
    ctx.beginPath();
    ctx.arc(r * 0.35, 0, 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
