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

export default function NearbyHospitalPage() {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dummyHospitals = [
    {
      _id: "1",
      name: "Desun Hospital",
      location: { coordinates: [88.4322, 22.5645] },
      address: { street: "Andul Rd, Shankar Khamar", city: "Kolkata" },
      contactNumber: "+91 90070 66666",
      operatingHours: {
        monday: { open: "00:00", close: "23:59" },
        tuesday: { open: "00:00", close: "23:59" },
        wednesday: { open: "00:00", close: "23:59" },
        thursday: { open: "00:00", close: "23:59" },
        friday: { open: "00:00", close: "23:59" },
        saturday: { open: "00:00", close: "23:59" },
        sunday: { open: "00:00", close: "23:59" },
      },
    },
    {
      _id: "2",
      name: "Apollo Multispecialty Hospital",
      location: { coordinates: [88.4239, 22.5731] },
      address: { street: "58 Canal Circular Rd", city: "Kolkata" },
      contactNumber: "+91 33 2320 3040",
      operatingHours: {
        monday: { open: "00:00", close: "23:59" },
        tuesday: { open: "00:00", close: "23:59" },
        wednesday: { open: "00:00", close: "23:59" },
        thursday: { open: "00:00", close: "23:59" },
        friday: { open: "00:00", close: "23:59" },
        saturday: { open: "00:00", close: "23:59" },
        sunday: { open: "00:00", close: "23:59" },
      },
    },
  ];

  const detectLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation not supported");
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

  const findNearbyHospitals = async () => {
    if (!location) {
      setError("Please detect location first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Using OpenStreetMap API (no backend required)
      const url = `https://overpass-api.de/api/interpreter?data=[out:json];node["amenity"="hospital"](around:5000,${location.latitude},${location.longitude});out;`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch hospitals");
      }

      const data = await response.json();

      if (data.elements.length === 0) {
        throw new Error("No hospitals found");
      }

      const formatted = data.elements.map((h: any) => ({
        _id: h.id,
        name: h.tags?.name || "Unnamed Hospital",
        location: { coordinates: [h.lon, h.lat] },
        address: {
          street: h.tags?.["addr:street"] || "Unknown Street",
          city: h.tags?.["addr:city"] || "Unknown City",
        },
        contactNumber: h.tags?.phone || "Not available",
        operatingHours: null,
        distance: calculateDistance(
          location.latitude,
          location.longitude,
          h.lat,
          h.lon
        ),
      }));

      setHospitals(formatted);
    } catch (err) {
      console.error(err);

      const fallback = dummyHospitals.map((h) => ({
        ...h,
        distance: calculateDistance(
          location.latitude,
          location.longitude,
          h.location.coordinates[1],
          h.location.coordinates[0]
        ),
      }));

      setHospitals(fallback);
      setError("Using sample hospitals (API unavailable)");
    }

    setLoading(false);
  };

  const getOperatingHours = (hours: any) => {
    if (!hours) return "24 Hours";

    const today = new Date()
      .toLocaleString("en-us", { weekday: "long" })
      .toLowerCase();

    return hours[today]
      ? `${hours[today].open} - ${hours[today].close}`
      : "Closed";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Nearby Hospitals
      </h1>

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <button
          onClick={detectLocation}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg mb-4"
        >
          {loading ? "Detecting..." : "Detect My Location"}
        </button>

        {error && (
          <p className="text-red-500 text-center mb-4">
            Error: {error}
          </p>
        )}

        {location && (
          <div className="text-center mb-6">
            <p className="text-gray-700 mb-2">
              Location: {location.latitude.toFixed(4)},{" "}
              {location.longitude.toFixed(4)}
            </p>

            <button
              onClick={findNearbyHospitals}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg"
            >
              Find Nearby Hospitals
            </button>
          </div>
        )}

        {hospitals.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Hospitals Found
            </h2>

            {hospitals.map((hospital) => (
              <div
                key={hospital._id}
                className="bg-gray-50 p-4 rounded mb-3"
              >
                <h3 className="text-lg font-bold text-blue-700">
                  {hospital.name}
                </h3>

                <p>
                  {hospital.address.street}, {hospital.address.city}
                </p>

                <p>Phone: {hospital.contactNumber}</p>

                <p>
                  Distance: {hospital.distance} km
                </p>

                <button
                  onClick={() =>
                    window.open(
                      `https://www.google.com/maps/search/?api=1&query=${hospital.location.coordinates[1]},${hospital.location.coordinates[0]}`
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