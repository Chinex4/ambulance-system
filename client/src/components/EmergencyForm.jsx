import { useState } from "react";
import axios from "axios";

export default function EmergencyForm({ onCreate }) {
  const [type, setType] = useState("");

  const handle = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;
      const res = await axios.post("http://localhost:5000/api/emergency", {
        matNo: "FOS/21/22/278581", // hard-coded for now
        type,
        lat,
        lng,
        address: "",
      });
      onCreate(res.data);
    });
  };

  return (
    <div>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Pick emergency</option>
        <option>Seizure</option>
        <option>Asthma</option>
        <option>Accident</option>
      </select>
      <button onClick={handle} disabled={!type}>
        SEND EMERGENCY
      </button>
    </div>
  );
}
