"use client";
import { useState } from "react";

/* ✅ Distance function (fixed) */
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
  return R * c; // return number
};

export default function NearbyHospitalPage() {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ✅ Detect location */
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

  /* ✅ FIXED hospital fetch */
  const findNearbyHospitals = async () => {
    if (!location) {
      setError("Please detect location first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const lat = location.latitude;
      const lng = location.longitude;

      const query = `
        [out:json];
        node
          ["amenity"="hospital"]
          (around:5000,${lat},${lng});
        out;
      `;

      const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
          method: "POST",
          body: query,
        }
      );

      const data = await response.json();

      if (!data.elements || data.elements.length === 0) {
        throw new Error("No hospitals found");
      }

      const formatted = data.elements.map((h: any) => {
        const distance = calculateDistance(
          lat,
          lng,
          h.lat,
          h.lon
        );

        return {
          _id: h.id,
          name: h.tags?.name || "Hospital",
          lat: h.lat,
          lng: h.lon,
          address: {
            street: h.tags?.["addr:street"] || "Unknown Street",
            city: h.tags?.["addr:city"] || "Unknown City",
          },
          contactNumber: h.tags?.phone || "Not available",
          distance,
        };
      });

      /* ✅ Sort nearest */
      const sorted = formatted
        .sort((a: any, b: any) => a.distance - b.distance)
        .slice(0, 10);

      setHospitals(sorted);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch hospitals.");
      setHospitals([]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Nearby Hospitals
      </h1>

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        {/* Detect Location */}
        <button
          onClick={detectLocation}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg mb-4"
        >
          {loading ? "Detecting..." : "Detect My Location"}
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
              onClick={findNearbyHospitals}
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg"
            >
              {loading ? "Finding..." : "Find Nearby Hospitals"}
            </button>
          </div>
        )}

        {/* Results */}
        {hospitals.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Hospitals Found
            </h2>

            {hospitals.map((hospital) => (
              <div
                key={hospital._id}
                className="bg-gray-50 p-4 rounded mb-3 shadow-sm"
              >
                <h3 className="text-lg font-bold text-blue-700">
                  {hospital.name}
                </h3>

                <p>
                  {hospital.address.street}, {hospital.address.city}
                </p>

                <p>Phone: {hospital.contactNumber}</p>

                <p>
                  Distance: {hospital.distance.toFixed(2)} km
                </p>

                <button
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/search/?api=1&query=${hospital.lat},${hospital.lng}`,
                      "_blank"
                    )
                  }
                  className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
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