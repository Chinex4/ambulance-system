import { pool, io } from "../index.js";
import { mwoa } from "./mwoa.js";

const haversine = (lat1, lng1, lat2, lng2) => {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // metres
};

export async function assignAmbulance(emergencyId) {
  const {
    rows: [emergency],
  } = await pool.query(`SELECT * FROM emergencies WHERE id=$1`, [emergencyId]);
  const { rows } = await pool.query(
    `SELECT * FROM ambulances WHERE status='available'`
  );
  if (!rows.length) return null;

  const nearest = mwoa({ lat: emergency.lat, lng: emergency.lng }, rows);
  let minDist = haversine(
    emergency.lat,
    emergency.lng,
    nearest.lat,
    nearest.lng
  );

  for (const amb of rows) {
    const d = haversine(emergency.lat, emergency.lng, amb.lat, amb.lng);
    if (d < minDist) {
      nearest = amb;
      minDist = d;
    }
  }

  await pool.query(`UPDATE ambulances SET status='dispatched' WHERE id=$1`, [
    nearest.id,
  ]);
  await pool.query(
    `UPDATE emergencies SET ambulance_id=$1, status='dispatched' WHERE id=$2`,
    [nearest.id, emergencyId]
  );

  io.emit("ambulance_assigned", { emergencyId, ambulance: nearest });
  return nearest;
}

export function watchEmergencies() {
  // naive poll every 5s for pending emergencies
  setInterval(async () => {
    const { rows } = await pool.query(
      `SELECT id FROM emergencies WHERE status='pending'`
    );
    rows.forEach((r) => assignAmbulance(r.id));
  }, 5000);
}
