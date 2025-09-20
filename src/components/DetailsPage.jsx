import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearHistory } from "../redux/issSlice";

export default function DetailsPage() {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.iss.history);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛰 ISS Location History</h2>

      {history.length === 0 ? (
        <p>No history available yet. Go back to the map and refresh a few times.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr style={{ background: "#f2f2f2" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>#</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Latitude</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Longitude</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {history.map((pos, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {index + 1}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {pos.lat.toFixed(2)}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {pos.lng.toFixed(2)}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {new Date(pos.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <Link to="/">
          <button
            style={{
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "8px 16px",
              cursor: "pointer",
            }}
          >
            ⬅ Back to Map
          </button>
        </Link>

        <button
          onClick={() => dispatch(clearHistory())}
          style={{
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          🗑 Clear History
        </button>
      </div>
    </div>
  );
}
