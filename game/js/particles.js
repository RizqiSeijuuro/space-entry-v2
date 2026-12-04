// particles.js — one job: a small pool of fading dots used for the ship's thrust trail and
// the burst when a scan completes. Pure simulation + draw; nothing else touches ship/fuel state.

export class ParticleSystem {
  constructor() {
    this.items = [];
  }

  spawn(x, y, vx, vy, color, life, size = 2.2) {
    this.items.push({ x, y, vx, vy, color, life, maxLife: life, size });
  }

  burst(x, y, color, count = 18) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 60 + Math.random() * 90;
      this.spawn(x, y, Math.cos(a) * speed, Math.sin(a) * speed, color, 0.6 + Math.random() * 0.4, 2 + Math.random() * 2);
    }
  }

  update(dt) {
    for (const p of this.items) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.life -= dt;
    }
    this.items = this.items.filter((p) => p.life > 0);
  }

  draw(ctx, camera) {
    for (const p of this.items) {
      const s = camera.worldToScreen(p.x, p.y);
      const t = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, p.size * t + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
