// scan.js — one job: the scan state machine — picking a target from a mouse click, starting
// a scan when the ship is in range, ticking its progress, and handing back a finished
// discovery for main.js to apply (fuel/cargo reward) and journal.js to log.

import { SCAN } from './constants.js';
import { nearestSiteToPoint, nearestUnscannedInRange } from './sites.js';

export class ScanManager {
  constructor() {
    this.selectedId = null;
    this.scanningId = null;
    this.progress = 0;
  }

  /**
   * Call once per frame with this frame's click (world-space {x,y}, or null) and whether the
   * scan key (E/Space) was pressed. Returns a finished site object the instant a scan
   * completes, else null.
   */
  update(dt, ship, sites, clickWorld, scanKey) {
    if (clickWorld) {
      const picked = nearestSiteToPoint(sites, clickWorld.x, clickWorld.y, 90);
      if (picked) this.selectedId = picked.id;
    }

    // Already mid-scan: keep ticking it (walking away cancels it).
    if (this.scanningId) {
      const site = sites.find((s) => s.id === this.scanningId);
      const stillInRange = site && !site.scanned && Math.hypot(site.x - ship.x, site.y - ship.y) <= SCAN.range;
      if (!stillInRange) {
        this.scanningId = null;
        this.progress = 0;
      } else {
        this.progress += dt / SCAN.duration;
        if (this.progress >= 1) {
          site.scanned = true;
          this.scanningId = null;
          this.progress = 0;
          return site;
        }
      }
      return null;
    }

    // Not scanning yet: a click on an in-range selected site, or the E/Space key near the
    // nearest unscanned site, both start one.
    const selected = sites.find((s) => s.id === this.selectedId);
    const selectedInRange = selected && !selected.scanned && Math.hypot(selected.x - ship.x, selected.y - ship.y) <= SCAN.range;
    if (clickWorld && selectedInRange) {
      this.scanningId = selected.id;
      this.progress = 0;
      return null;
    }
    if (scanKey) {
      const nearby = nearestUnscannedInRange(ship, sites, SCAN.range);
      if (nearby) {
        this.scanningId = nearby.id;
        this.progress = 0;
      }
    }
    return null;
  }

  selectedSite(sites) {
    return sites.find((s) => s.id === this.selectedId) ?? null;
  }
}
