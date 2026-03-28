"use client";

import { useState } from "react";

export default function NearbyHospitalPage() {
  const [location, setLocation] = useState<{
    lat: number;
    lon: number;
  } | null>(null);

  const [hospitals, setHospitals] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 📍 Detect User Location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
        setError("");
      },
      () => {
        setError("Location permission denied");
      }
    );
  };

  // 🏥 Fetch Hospitals (FIXED API)
  const fetchHospitals = async () => {
    if (!location) {
      setError("Please detect location first");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
          method: "POST",
          body: `
            [out:json];
            node["amenity"="hospital"](around:5000,${location.lat},${location.lon});
            out;
          `,
        }
      );

      const data = await res.json();

      if (!data.elements) {
        setError("No hospitals found");
        setHospitals([]);
      } else {
        setHospitals(data.elements);
        setError("");
      }
    } catch (err) {
      setError("Unable to fetch hospitals.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-center">
      
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">
        Nearby Hospitals
      </h1>

      {/* Controls */}
      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        
        <button
          onClick={detectLocation}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Detect My Location
        </button>

        {location && (
          <p className="text-sm text-gray-600">
            Location: {location.lat.toFixed(4)},{" "}
            {location.lon.toFixed(4)}
          </p>
        )}

        <button
          onClick={fetchHospitals}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          {loading ? "Loading..." : "Find Nearby Hospitals"}
        </button>

        {error && <p className="text-red-500">{error}</p>}
      </div>

      {/* Results */}
      <div className="mt-6 space-y-4 text-left">
        {hospitals.map((h, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl shadow"
          >
            <h2 className="font-bold text-lg">
              {h.tags?.name || "Unnamed Hospital"}
            </h2>

            <p className="text-sm text-gray-500">
              Latitude: {h.lat}
            </p>
            <p className="text-sm text-gray-500">
              Longitude: {h.lon}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}