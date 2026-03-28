"use client";
import { useState } from "react";

/* ✅ Distance function (correct) */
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
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // return number (not string)
};

export default function NearbyPharmacyPage() {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [pharmacies, setPharmacies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ✅ Detect user location */
  const detectLocation = () => {
    setLoading(true);
    setError(null);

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

  /* ✅ Fetch nearby pharmacies (FIXED) */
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

      // ✅ Better query (bounded + country)
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=pharmacy+near+${lat},${lng}&limit=15&countrycodes=in`;

      const response = await fetch(url, {
        headers: {
          "User-Agent": "carebot-health-app",
        },
      });

      const data = await response.json();

      if (!data || data.length === 0) {
        throw new Error("No pharmacies found");
      }

      /* ✅ Format + correct distance */
      const formatted = data.map((p: any) => {
        const pharmacyLat = parseFloat(p.lat);
        const pharmacyLng = parseFloat(p.lon);

        const distance = calculateDistance(
          lat,
          lng,
          pharmacyLat,
          pharmacyLng
        );

        return {
          _id: p.place_id,
          name: p.display_name.split(",")[0],
          lat: pharmacyLat,
          lng: pharmacyLng,
          distance,
        };
      });

      /* ✅ SORT by nearest */
      const sorted = formatted
        .sort((a: any, b: any) => a.distance - b.distance)
        .slice(0, 8); // top 8 closest

      setPharmacies(sorted);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch pharmacies.");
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

        {/* Detect Location */}
        <button
          onClick={detectLocation}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg mb-4"
        >
          {loading ? "Detecting Location..." : "Detect My Location"}
        </button>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center mb-4">
            Error: {error}
          </p>
        )}

        {/* Location + Search */}
        {location && (
          <div className="text-center mb-6">
            <p className="text-gray-700 mb-2">
              Location: {location.latitude.toFixed(4)},{" "}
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

        {/* Results */}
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
                  Distance: {pharmacy.distance.toFixed(2)} km
                </p>

                <button
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/search/?api=1&query=${pharmacy.lat},${pharmacy.lng}`,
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