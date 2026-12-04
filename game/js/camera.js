// camera.js — one job: track the ship with a smoothed follow and convert between
// world coordinates and screen coordinates for every other drawing module.

import { lerp } from './util.js';
import { CAMERA } from './constants.js';

export class Camera {
  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
  }

  follow(targetX, targetY, dt) {
    const t = 1 - Math.exp(-CAMERA.smoothing * dt);
    this.x = lerp(this.x, targetX, t);
    this.y = lerp(this.y, targetY, t);
  }

  worldToScreen(x, y) {
    return { x: x - this.x + this.width / 2, y: y - this.y + this.height / 2 };
  }

  screenToWorld(x, y) {
    return { x: x + this.x - this.width / 2, y: y + this.y - this.height / 2 };
  }
}
