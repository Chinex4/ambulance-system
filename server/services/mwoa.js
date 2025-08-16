// Simplified Whale Optimization Algorithm
export function mwoa(prey, whales, maxIter = 50) {
  // prey = {lat, lng} emergency
  // whales = [{lat, lng, id, status}] ambulances
  const available = whales.filter((w) => w.status === "available");
  if (!available.length) return null;

  let best = available[0];
  let bestDist = distance(prey, best);

  for (let iter = 0; iter < maxIter; iter++) {
    const a = 2 - (iter / maxIter) * 2;
    for (const w of available) {
      const r1 = Math.random();
      const r2 = Math.random();
      const A = 2 * a * r1 - a;
      const C = 2 * r2;
      const D = Math.abs(C * distance(best, w) - distance(prey, w));
      const newDist = distance(best, w) - A * D;
      if (newDist < bestDist) {
        best = w;
        bestDist = newDist;
      }
    }
  }
  return best;
}

function distance(a, b) {
  // same haversine
  const R = 6371e3;
  const φ1 = (a.lat * Math.PI) / 180;
  const φ2 = (b.lat * Math.PI) / 180;
  const Δφ = ((b.lat - a.lat) * Math.PI) / 180;
  const Δλ = ((b.lng - a.lng) * Math.PI) / 180;
  const aa =
    Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
  return R * c;
}
