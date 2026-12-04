// hud.js — one job: push live numbers (fuel gauge, cargo, discovery count, nearest-target
// readout) into the HUD's DOM elements, and drive the discovery toast banner's fade. No game
// rules live here, only display.

import { FUEL } from './constants.js';

export class Hud {
  constructor(els) {
    this.els = els; // { fuelFill, fuelValue, cargoValue, discoveryValue, discoveryTotal, targetLine, toast }
    this.toastTimer = 0;
  }

  update(dt, ship, sites, scanManager) {
    const pct = Math.max(0, Math.min(100, (ship.fuel / FUEL.max) * 100));
    this.els.fuelFill.style.width = `${pct}%`;
    this.els.fuelFill.classList.toggle('fuel-low', ship.fuel <= FUEL.low);
    this.els.fuelValue.textContent = Math.round(ship.fuel);
    this.els.cargoValue.textContent = ship.cargo;
    const found = sites.filter((s) => s.scanned).length;
    this.els.discoveryValue.textContent = found;
    this.els.discoveryTotal.textContent = sites.length;

    const selected = scanManager.selectedSite(sites);
    if (selected) {
      const d = Math.hypot(selected.x - ship.x, selected.y - ship.y);
      const inRange = d <= 150;
      this.els.targetLine.textContent = selected.scanned
        ? `${selected.name} — already charted`
        : `Target: ${selected.name} — ${Math.round(d)}px away${inRange ? ' — in scan range' : ''}`;
    } else {
      this.els.targetLine.textContent = 'Click a site to set it as target.';
    }

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      this.els.toast.style.opacity = Math.min(1, this.toastTimer / 0.4);
      if (this.toastTimer <= 0) this.els.toast.classList.remove('show');
    }
  }

  showDiscoveryToast(site) {
    this.els.toast.textContent = `DISCOVERY — ${site.name}: ${site.discovery}`;
    this.els.toast.classList.add('show');
    this.els.toast.style.opacity = 1;
    this.toastTimer = 3.2;
  }
}
