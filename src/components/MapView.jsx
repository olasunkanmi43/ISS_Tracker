import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Link } from "react-router-dom";
import { getISSLocation } from "../redux/issSlice";

// Custom blue marker icon
const issIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function MapView() {
  const dispatch = useDispatch();
  const iss = useSelector((state) => state.iss); 
  const [loading, setLoading] = useState(false);

  // Fetch ISS from Redux thunk
  const fetchISS = async () => {
    try {
      setLoading(true);
      await dispatch(getISSLocation());
    } catch (err) {
      console.error("Error fetching ISS:", err);
    } finally {
      setLoading(false);
    }
  };

  // Auto update every 5s
  useEffect(() => {
    fetchISS();
    const interval = setInterval(fetchISS, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!iss.current) {
    return <p style={{ textAlign: "center" }}>Loading ISS data...</p>;
  }

  return (
    <div style={{ height: "80vh", width: "100%", position: "relative" }}>
      <MapContainer
        center={[iss.current.lat, iss.current.lng]}
        zoom={3}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        {/* OpenStreetMap Tiles */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        />

        {/* ISS Marker */}
        <Marker position={[iss.current.lat, iss.current.lng]} icon={issIcon}>
          <Popup>
            <div style={{ textAlign: "center" }}>
              <h4>🛰 ISS Location</h4>
              <p>
                📍 Lat: {iss.current.lat.toFixed(2)} <br />
                📍 Lng: {iss.current.lng.toFixed(2)}
              </p>
              <p>⏱ {iss.current.timestamp.toLocaleString()}</p>
              <Link to="/details">
                <button
                  style={{
                    background: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 12px",
                    cursor: "pointer",
                  }}
                >
                  View History
                </button>
              </Link>
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      {/* Floating Refresh Button */}
      <button
        onClick={fetchISS}
        disabled={loading}
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          background: loading ? "gray" : "#007bff",
          color: "white",
          borderRadius: "50%",
          border: "none",
          width: "50px",
          height: "50px",
          fontSize: "20px",
          cursor: loading ? "not-allowed" : "pointer",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
        }}
      >
        {loading ? "⏳" : "🔄"}
      </button>
    </div>
  );
}
