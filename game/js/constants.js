// constants.js — one job: hold every tunable number and color for the game in one place,
// so physics, fuel economy and palette can be tuned without hunting through other files.

export const WORLD = {
  minX: -2200,
  maxX: 2200,
  minY: -1300,
  maxY: 1300,
};

export const SHIP = {
  startX: 0,
  startY: 0,
  thrustAccel: 430, // px/s^2 applied while a thrust key is held
  drag: 0.55, // fraction of velocity shed per second while coasting (the "drift")
  maxSpeed: 380, // px/s hard clamp so drag+thrust never runs away
  hullRadius: 16, // collision/visual radius used for the ship silhouette
};

export const FUEL = {
  max: 100,
  drainPerSecThrust: 8, // burned per second while any thrust key is held
  drainPerSecIdle: 0.4, // burned per second regardless (the clock that makes dawdling cost you)
  low: 25, // below this the HUD gauge turns red
};

export const SCAN = {
  range: 150, // world px within which a site can be scanned
  duration: 1.6, // seconds a scan takes once started
};

export const CAMERA = {
  smoothing: 6, // higher = camera catches up to the ship faster
};

export const PALETTE = {
  bg: '#060812',
  hull: '#d8e3ff',
  hullShade: '#6c7cb0',
  engineGlow: '#ffb259',
  thrustCore: '#ffe3b0',
  thrustOuter: '#ff7a3d',
  reticle: '#6cf2ff',
  reticleDim: 'rgba(108, 242, 255, 0.35)',
  scanRing: '#6cf2ff',
  textPrimary: '#eaf2ff',
  textDim: '#9fb0d8',
  fuelOk: '#5ee6a8',
  fuelLow: '#ff5d5d',
  cargo: '#ffd166',
};

export const STARFIELD = {
  layers: [
    { count: 140, speed: 0.15, size: [0.6, 1.3], color: 'rgba(170,185,230,0.55)' },
    { count: 90, speed: 0.35, size: [0.9, 1.9], color: 'rgba(210,220,255,0.75)' },
    { count: 45, speed: 0.65, size: [1.4, 2.6], color: 'rgba(255,255,255,0.9)' },
  ],
};
