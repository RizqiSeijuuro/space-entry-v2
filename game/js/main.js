// main.js — one job: the orchestrator. Owns the game loop and the title/playing/ended state
// machine, wires input → ship/scan, scan results → fuel/cargo/journal/toast, and calls render
// each frame. Every other module does one job; this one just connects them in order.

import { Ship } from './ship.js';
import { Camera } from './camera.js';
import { InputState } from './input.js';
import { ParticleSystem } from './particles.js';
import { ScanManager } from './scan.js';
import { Journal } from './journal.js';
import { Hud } from './hud.js';
import { buildStarfield, drawStarfield } from './starfield.js';
import { drawSites, drawTargetLine, drawMinimap } from './render.js';
import { SITES, allScanned } from './sites.js';
import { PALETTE } from './constants.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  camera.resize(canvas.width, canvas.height);
}

const sites = SITES;
const ship = new Ship();
const camera = new Camera(window.innerWidth, window.innerHeight);
const input = new InputState(canvas);
const particles = new ParticleSystem();
const scanManager = new ScanManager();
const starfield = buildStarfield(1337);

const journal = new Journal(document.getElementById('journalList'), document.getElementById('journalEmpty'));
const hud = new Hud({
  fuelFill: document.getElementById('fuelFill'),
  fuelValue: document.getElementById('fuelValue'),
  cargoValue: document.getElementById('cargoValue'),
  discoveryValue: document.getElementById('discoveryValue'),
  discoveryTotal: document.getElementById('discoveryTotal'),
  targetLine: document.getElementById('targetLine'),
  toast: document.getElementById('toast'),
});

window.addEventListener('resize', resize);
resize();

let state = 'title'; // 'title' | 'playing' | 'ended'
let endReason = '';
let lastTime = performance.now();
let elapsed = 0;

const titleScreen = document.getElementById('titleScreen');
const endScreen = document.getElementById('endScreen');
const endTitle = document.getElementById('endTitle');
const endBody = document.getElementById('endBody');
document.getElementById('restartBtn').addEventListener('click', () => location.reload());

// Debug/telemetry hook: read-only window.__game for the screenshot/automation tooling.
// Harmless to ship — the game itself never reads this back.
window.__game = {
  get state() { return state; },
  ship,
  sites,
  camera,
  scanManager,
  canvas,
};

function tryStart() {
  if (state !== 'title') return;
  state = 'playing';
  titleScreen.classList.add('hidden');
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (input.takeStartRequest()) tryStart();

  if (state === 'playing') {
    elapsed += dt;
    const thrust = ship.fuel > 0 ? input.thrustVector() : { dx: 0, dy: 0, active: false };
    ship.update(dt, thrust, particles);
    camera.follow(ship.x, ship.y, dt);
    particles.update(dt);

    const clickScreen = input.takeClick();
    const clickWorld = clickScreen ? camera.screenToWorld(clickScreen.x, clickScreen.y) : null;
    const scanKey = input.takeScanKey();
    const finished = scanManager.update(dt, ship, sites, clickWorld, scanKey);
    if (finished) {
      ship.fuel = Math.min(100, ship.fuel + (finished.reward.fuel ?? 0));
      ship.cargo += finished.reward.cargo ?? 0;
      journal.addEntry(finished);
      hud.showDiscoveryToast(finished);
      const sc = camera.worldToScreen(finished.x, finished.y);
      particles.burst(finished.x, finished.y, PALETTE.scanRing, 22);
      void sc;
    }

    hud.update(dt, ship, sites, scanManager);

    if (allScanned(sites)) {
      endGame('Reach fully charted', `Every site in the Oruun Reach is logged in the Survey Log. The Driftwake carries ${ship.cargo} cargo home with ${Math.round(ship.fuel)} fuel to spare.`);
    } else if (ship.stranded) {
      endGame('Adrift', `The Driftwake is out of fuel, ${sites.filter((s) => s.scanned).length} of ${sites.length} sites charted. The log stands as the expedition's record.`);
    }
  } else {
    input.takeClick();
    input.takeScanKey();
  }

  ctx.fillStyle = PALETTE.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawStarfield(ctx, camera, starfield);
  drawTargetLine(ctx, camera, ship, scanManager, sites);
  drawSites(ctx, camera, sites, scanManager, elapsed);
  particles.draw(ctx, camera);
  ship.draw(ctx, camera);
  drawMinimap(ctx, canvas.width, canvas.height, ship, sites, scanManager);

  requestAnimationFrame(frame);
}

function endGame(title, body) {
  if (state === 'ended') return;
  state = 'ended';
  endTitle.textContent = title;
  endBody.textContent = body;
  endScreen.classList.remove('hidden');
}

requestAnimationFrame(frame);
