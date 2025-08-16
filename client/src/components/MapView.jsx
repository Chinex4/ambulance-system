import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapView({ emergency }) {
  const { lat, lng, ambulance } = emergency;
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={16}
      style={{ height: 400, width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[lat, lng]}>
        <Popup>Student Location</Popup>
      </Marker>
      {ambulance && (
        <Marker position={[ambulance.lat, ambulance.lng]}>
          <Popup>{ambulance.plate} en-route</Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
