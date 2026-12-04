// sites.js — one job: the chartable sites of the Oruun Reach — their position, look and the
// discovery text/reward a scan reveals. No rendering or physics here, just the data and the
// small pure helpers other modules use to query it.

export const SITES = [
  {
    id: 'pallid-shoal',
    name: 'Pallid Shoal',
    kind: 'ice moon',
    x: 450,
    y: -260,
    radius: 46,
    palette: ['#dff3ff', '#9fc7e8', '#4c6f94'],
    ring: false,
    discovery: 'Ice shelf cracked open over a methane pocket.',
    reward: { fuel: 0, cargo: 2 },
    rewardLabel: '+2 cargo (ice cores)',
  },
  {
    id: 'cinder-vale',
    name: 'Cinder Vale',
    kind: 'volcanic world',
    x: -600,
    y: 380,
    radius: 52,
    palette: ['#ffb37a', '#d85c2c', '#5a1f12'],
    ring: false,
    discovery: 'Thermal vents pulse in an odd, steady rhythm.',
    reward: { fuel: 0, cargo: 1 },
    rewardLabel: 'Anomaly logged: rhythmic resonance',
  },
  {
    id: 'glass-needle',
    name: 'Glass Needle',
    kind: 'crystal spire',
    x: 950,
    y: 520,
    radius: 34,
    palette: ['#eafcff', '#9df0e0', '#5a86a8'],
    ring: false,
    discovery: 'Spires refract starlight straight into the hull sensors.',
    reward: { fuel: 35, cargo: 0 },
    rewardLabel: '+35 fuel (drift-fuel cache)',
  },
  {
    id: 'hollow-vantern',
    name: 'Hollow Vantern',
    kind: 'derelict relay',
    x: -1400,
    y: -300,
    radius: 38,
    palette: ['#c9c9d4', '#8c8c9c', '#3a3a46'],
    ring: true,
    discovery: 'A dead relay still blinks. Coordinates of a lost survey convoy, logged.',
    reward: { fuel: 0, cargo: 2 },
    rewardLabel: '+2 cargo (salvage)',
  },
  {
    id: 'hush-reef',
    name: 'The Hush Reef',
    kind: 'nebula reef',
    x: 1700,
    y: -850,
    radius: 58,
    palette: ['#bdfff0', '#5fd0c8', '#c25fd8'],
    ring: true,
    discovery: 'Bioluminescent spore clouds drift through the hull lights.',
    reward: { fuel: 0, cargo: 3 },
    rewardLabel: '+3 cargo (spore samples)',
  },
  {
    id: 'ember-drift',
    name: 'Ember Drift',
    kind: 'gas giant',
    x: -1850,
    y: 950,
    radius: 70,
    palette: ['#ffdca0', '#d89248', '#8a4b1e'],
    ring: true,
    discovery: 'Storm bands hide one stable eye. Clean scan, no anomalies.',
    reward: { fuel: 0, cargo: 1 },
    rewardLabel: '+1 cargo (survey marker)',
  },
].map((s) => ({ ...s, scanned: false }));

export function nearestSiteToPoint(sites, x, y, maxDist = Infinity) {
  let best = null;
  let bestDist = maxDist;
  for (const s of sites) {
    const d = Math.hypot(s.x - x, s.y - y);
    if (d <= bestDist) {
      best = s;
      bestDist = d;
    }
  }
  return best;
}

export function nearestUnscannedInRange(ship, sites, range) {
  let best = null;
  let bestDist = range;
  for (const s of sites) {
    if (s.scanned) continue;
    const d = Math.hypot(s.x - ship.x, s.y - ship.y);
    if (d <= bestDist) {
      best = s;
      bestDist = d;
    }
  }
  return best;
}

export function allScanned(sites) {
  return sites.every((s) => s.scanned);
}
