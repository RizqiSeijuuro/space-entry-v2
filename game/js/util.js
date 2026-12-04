// util.js — one job: small math/formatting helpers shared by every other module
// (seeded RNG, clamping, lerp, distance). No game state lives here.

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function distance(ax, ay, bx, by) {
  return Math.hypot(bx - ax, by - ay);
}

/** A tiny deterministic PRNG (mulberry32) so the starfield looks the same every run. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatFuel(v) {
  return Math.max(0, Math.round(v));
}

export function easeOutCubic(t) {
  const p = 1 - t;
  return 1 - p * p * p;
}
