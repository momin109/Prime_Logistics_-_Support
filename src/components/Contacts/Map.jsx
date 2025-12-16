// src/components/VisitUs.jsx
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const VisitUs = () => {
  // Example: multiple office locations
  const offices = [
    { name: "Dhaka Office", position: [23.8103, 90.4125] },
    { name: "Chattagram Office", position: [22.3569, 91.7832] },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto p-6">
      {/* Text Section */}
      <div className=" mb-6">
        <h2 className="text-xl font-semibold text-green-500">Visit Us</h2>
        <p className="text-gray-900 mt-2 font-bold text-2xl md:text-5xl">
          Find our offices across Dhaka and Chattagram
        </p>
      </div>

      {/* Map Section */}
      <MapContainer
        center={[23.8103, 90.4125]}
        zoom={6}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
        />

        {offices.map((office, idx) => (
          <Marker key={idx} position={office.position}>
            <Popup>{office.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </section>
  );
};

export default VisitUs;
