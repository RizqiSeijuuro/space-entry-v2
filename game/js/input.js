// input.js — one job: translate raw keyboard/mouse DOM events into a plain state object
// (which thrust directions are held, where the mouse last clicked) that main.js polls each
// frame. No game rules or rendering live here.

const THRUST_KEYS = {
  up: ['ArrowUp', 'KeyW'],
  down: ['ArrowDown', 'KeyS'],
  left: ['ArrowLeft', 'KeyA'],
  right: ['ArrowRight', 'KeyD'],
};

export class InputState {
  constructor(canvas) {
    this.held = new Set();
    this.pendingClick = null; // { x, y } in canvas-pixel space, consumed once by scan.js
    this.scanKeyPressed = false;
    this.startRequested = false;

    window.addEventListener('keydown', (e) => {
      this.held.add(e.code);
      if (e.code === 'KeyE' || e.code === 'Space') this.scanKeyPressed = true;
      if (e.code === 'Space' || e.code === 'Enter') this.startRequested = true;
    });
    window.addEventListener('keyup', (e) => {
      this.held.delete(e.code);
    });
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.pendingClick = {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      };
      this.startRequested = true;
    });
    // A click on the title/end overlay (which sits on top of the canvas and intercepts the
    // event) still counts as "start/restart" even though it never reaches the canvas listener.
    document.addEventListener('click', () => {
      this.startRequested = true;
    });
  }

  thrustVector() {
    let dx = 0;
    let dy = 0;
    if (THRUST_KEYS.up.some((k) => this.held.has(k))) dy -= 1;
    if (THRUST_KEYS.down.some((k) => this.held.has(k))) dy += 1;
    if (THRUST_KEYS.left.some((k) => this.held.has(k))) dx -= 1;
    if (THRUST_KEYS.right.some((k) => this.held.has(k))) dx += 1;
    if (dx !== 0 && dy !== 0) {
      const inv = 1 / Math.sqrt(2);
      dx *= inv;
      dy *= inv;
    }
    return { dx, dy, active: dx !== 0 || dy !== 0 };
  }

  /** Pulls and clears the click queued this frame, or null. */
  takeClick() {
    const c = this.pendingClick;
    this.pendingClick = null;
    return c;
  }

  takeScanKey() {
    const v = this.scanKeyPressed;
    this.scanKeyPressed = false;
    return v;
  }

  takeStartRequest() {
    const v = this.startRequested;
    this.startRequested = false;
    return v;
  }
}
