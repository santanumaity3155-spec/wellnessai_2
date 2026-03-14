"use client";
import { useState } from "react";

const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(2);
};

/* Dummy fallback pharmacies */
const dummyPharmacies = [
  {
    _id: 1,
    name: "Apollo Pharmacy",
    location: { coordinates: [88.4322, 22.5645] },
  },
  {
    _id: 2,
    name: "Metro Pharma",
    location: { coordinates: [88.4239, 22.5731] },
  },
];

export default function NearbyPharmacyPage() {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [pharmacies, setPharmacies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* Detect user location */
  const detectLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
  };

  /* Fetch nearby pharmacies from OpenStreetMap */
  const findNearbyPharmacies = async () => {
  if (!location) {
    setError("Please detect your location first.");
    return;
  }

  setLoading(true);
  setError(null);

  try {
    const lat = location.latitude;
    const lng = location.longitude;

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=pharmacy&limit=10&viewbox=${lng-0.05},${lat+0.05},${lng+0.05},${lat-0.05}`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "carebot-health-app",
      },
    });

    const data = await response.json();

    if (!data || data.length === 0) {
      throw new Error("No pharmacies found");
    }

    const formatted = data.map((p: any) => ({
      _id: p.place_id,
      name: p.display_name.split(",")[0],
      location: { coordinates: [parseFloat(p.lon), parseFloat(p.lat)] },
      distance: calculateDistance(
        lat,
        lng,
        parseFloat(p.lat),
        parseFloat(p.lon)
      ),
    }));

    setPharmacies(formatted);

  } catch (err) {
    console.error(err);
    setError("Unable to fetch pharmacies.");

    // fallback dummy data
    setPharmacies([]);
  }

  setLoading(false);
};

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Nearby Pharmacies
      </h1>

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        <button
          onClick={detectLocation}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg mb-4"
        >
          {loading ? "Detecting Location..." : "Detect My Location"}
        </button>

        {error && (
          <p className="text-red-500 text-center mb-4">
            Error: {error}
          </p>
        )}

        {location && (
          <div className="text-center mb-6">
            <p className="text-gray-700 mb-2">
              Location Detected: Latitude {location.latitude.toFixed(4)}, Longitude{" "}
              {location.longitude.toFixed(4)}
            </p>

            <button
              onClick={findNearbyPharmacies}
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg"
            >
              {loading ? "Finding Pharmacies..." : "Find Nearby Pharmacies"}
            </button>
          </div>
        )}

        {pharmacies.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Pharmacies Found
            </h2>

            {pharmacies.map((pharmacy) => (
              <div
                key={pharmacy._id}
                className="bg-gray-50 p-4 rounded mb-3 shadow-sm"
              >
                <h3 className="text-lg font-bold text-blue-700">
                  {pharmacy.name}
                </h3>

                <p className="text-gray-600">
                  Distance: {pharmacy.distance} km
                </p>

                <button
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/search/?api=1&query=${pharmacy.location.coordinates[1]},${pharmacy.location.coordinates[0]}`,
                      "_blank"
                    )
                  }
                  className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                >
                  View on Map
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}