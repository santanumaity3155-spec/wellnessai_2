import React, { useState, useEffect, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import MapFilters from "../components/map/MapFilters";
import PlaceCard from "../components/map/PlaceCard";
import { Button } from "@/components/ui/button";
import { Loader2, LocateFixed, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import "leaflet/dist/leaflet.css";

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Icons
const createIcon = (emoji) =>
  L.divIcon({
    html: `<div style="font-size:24px;text-align:center;">${emoji}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });

const icons = {
  hospital: createIcon("🏥"),
  pharmacy: createIcon("💊"),
  police: createIcon("🚓"),
  user: createIcon("📍"),
};

function RecenterMap({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) map.setView([lat, lng], 14);
  }, [lat, lng]);
  return null;
}

// Distance calc
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const d = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return d < 1 ? `${Math.round(d * 1000)}m` : `${d.toFixed(1)}km`;
}

export default function HealthcareMap() {
  const [userLocation, setUserLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [filter, setFilter] = useState("hospital");
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Get location
  const getUserLocation = useCallback(() => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserLocation({ lat, lng });
        searchNearby(lat, lng);
      },
      () => {
        const lat = 22.5726;
        const lng = 88.3639;
        setUserLocation({ lat, lng });
        searchNearby(lat, lng);
      }
    );
  }, []);

  // 🔥 MAIN FIXED FUNCTION
  const searchNearby = async (lat, lng) => {
    setLoading(true);

    try {
      const type = filter === "all" ? "hospital" : filter;

      // Nearby API
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=3000&type=${type}&key=${API_KEY}`
      );

      const data = await res.json();

      // Get details
      const detailedPlaces = await Promise.all(
        data.results.slice(0, 10).map(async (place, i) => {
          const detailsRes = await fetch(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=name,formatted_address,formatted_phone_number,photos,geometry&key=${API_KEY}`
          );

          const details = await detailsRes.json();
          const result = details.result;

          const photoRef = result?.photos?.[0]?.photo_reference;

          return {
            id: `place-${i}`,
            name: result?.name || "Unknown",
            address: result?.formatted_address || "Not available",
            phone: result?.formatted_phone_number || "Not available",
            lat: result?.geometry?.location?.lat,
            lng: result?.geometry?.location?.lng,
            type: type,
            image: photoRef
              ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${photoRef}&key=${API_KEY}`
              : "/no-image.png",
            distance: calculateDistance(
              lat,
              lng,
              result.geometry.location.lat,
              result.geometry.location.lng
            ),
          };
        })
      );

      setPlaces(detailedPlaces);
    } catch (err) {
      console.error("Error fetching places:", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  // Filter
  const filteredPlaces = places.filter((p) => {
    const matchSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSearch;
  });

  const handleNavigate = (place) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`,
      "_blank"
    );
  };

  return (
    <div className="h-[calc(100vh-60px)] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <div className="w-full lg:w-96 bg-card border-r flex flex-col">
        <div className="p-4 space-y-3 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold">Healthcare Finder</h2>
            <Button onClick={getUserLocation} size="icon">
              <LocateFixed />
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2 w-4 h-4" />
            <Input
              className="pl-9"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <MapFilters
            activeFilter={filter}
            onFilterChange={(val) => {
              setFilter(val);
              if (userLocation) {
                searchNearby(userLocation.lat, userLocation.lng);
              }
            }}
          />
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {loading ? (
            <Loader2 className="animate-spin mx-auto" />
          ) : (
            filteredPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onNavigate={handleNavigate}
              />
            ))
          )}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1">
        {userLocation && (
          <MapContainer
            center={[userLocation.lat, userLocation.lng]}
            zoom={14}
            className="h-full w-full"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            <RecenterMap
              lat={userLocation.lat}
              lng={userLocation.lng}
            />

            <Marker
              position={[userLocation.lat, userLocation.lng]}
              icon={icons.user}
            >
              <Popup>You are here</Popup>
            </Marker>

            {filteredPlaces.map((place) => (
              <Marker
                key={place.id}
                position={[place.lat, place.lng]}
                icon={icons[place.type]}
              >
                <Popup>
                  <b>{place.name}</b>
                  <br />
                  {place.distance}
                  <br />
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
                    target="_blank"
                  >
                    Navigate
                  </a>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>
    </div>
  );
}