import { useEffect, useState } from "react";
import io from "socket.io-client";
import MapView from "./components/MapView";
import EmergencyForm from "./components/EmergencyForm";
import "./App.css";

const socket = io("http://localhost:5000");

function App() {
  const [emergency, setEmergency] = useState(null);

  useEffect(() => {
    socket.on("ambulance_assigned", (data) => {
      if (data.emergencyId === emergency?.id) {
        setEmergency((e) => ({ ...e, ambulance: data.ambulance }));
      }
    });
    return () => socket.off("ambulance_assigned");
  }, [emergency]);

  return (
    <div className="App">
      <h1>🚑 Campus Ambulance</h1>
      <EmergencyForm onCreate={setEmergency} />
      {emergency && <MapView emergency={emergency} />}
    </div>
  );
}

export default App;
