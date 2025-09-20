import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getISSLocation } from "./redux/issSlice";

import MapView from "./components/MapView";
import DetailsPage from "./components/DetailsPage";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Fetch immediately on mount
    dispatch(getISSLocation());

    // Poll every 5 seconds
    const interval = setInterval(() => {
      dispatch(getISSLocation());
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <Router>
      <div className="min-h-screen w-full flex flex-col items-center bg-gray-100">
        <h1 className="text-2xl font-bold my-4">🚀 ISS Tracker</h1>
        <Routes>
          <Route path="/" element={<MapView />} />
          <Route path="/details" element={<DetailsPage />} />
        </Routes>
      </div>
    </Router>
  );
}
