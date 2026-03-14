import React, { useState, useEffect, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import MapFilters from '../components/map/MapFilters';
import PlaceCard from '../components/map/PlaceCard';
import { Button } from '@/components/ui/button';
import { Loader2, LocateFixed, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createIcon = (emoji) => L.divIcon({
  html: `<div style="font-size:24px;text-align:center;line-height:1">${emoji}</div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  className: '',
});

const icons = {
  hospital: createIcon('🏥'),
  pharmacy: createIcon('💊'),
  police: createIcon('🚓'),
  user: createIcon('📍'),
};

function RecenterMap({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) map.setView([lat, lng], 14);
  }, [lat, lng, map]);
  return null;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  const d = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return d < 1 ? `${Math.round(d*1000)}m` : `${d.toFixed(1)}km`;
}

export default function HealthcareMap() {
  const [userLocation, setUserLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const getUserLocation = useCallback(() => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          searchNearby(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          setUserLocation({ lat: 40.7128, lng: -74.006 });
          searchNearby(40.7128, -74.006);
        }
      );
    } else {
      setUserLocation({ lat: 40.7128, lng: -74.006 });
      searchNearby(40.7128, -74.006);
    }
  }, []);

  const searchNearby = async (lat, lng) => {
    setLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Find real nearby places (hospitals, pharmacies, police stations) near coordinates lat=${lat}, lng=${lng}. 
Search the internet and return a list of 15 real, existing places near this location. 
For each place include: name, address, type (hospital/pharmacy/police), and accurate GPS coordinates.
Make sure the coordinates are real and accurate for each place.`,
        add_context_from_internet: true,
        model: 'gemini_3_flash',
        response_json_schema: {
          type: 'object',
          properties: {
            places: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  address: { type: 'string' },
                  type: { type: 'string', enum: ['hospital', 'pharmacy', 'police'] },
                  lat: { type: 'number' },
                  lng: { type: 'number' },
                },
              },
            },
          },
        },
      });

      const allPlaces = (result.places || []).map((item, i) => ({
        id: `place-${i}`,
        name: item.name,
        address: item.address,
        lat: item.lat,
        lng: item.lng,
        type: item.type,
        distance: calculateDistance(lat, lng, item.lat, item.lng),
      }));

      allPlaces.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
      setPlaces(allPlaces);
    } catch (e) {
      console.error('Search failed', e);
    }
    setLoading(false);
  };

  useEffect(() => { getUserLocation(); }, [getUserLocation]);

  const filteredPlaces = places.filter(p => {
    const matchType = filter === 'all' || p.type === filter;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  const handleNavigate = (place) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`, '_blank');
  };

  return (
    <div className="h-[calc(100vh-60px)] lg:h-screen flex flex-col lg:flex-row">
      {/* Sidebar */}
      <div className="w-full lg:w-96 bg-card border-b lg:border-b-0 lg:border-r border-border flex flex-col overflow-hidden">
        <div className="p-4 space-y-3 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Healthcare Finder</h2>
            <Button variant="ghost" size="icon" onClick={getUserLocation} className="rounded-xl">
              <LocateFixed className="w-4 h-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-xl"
            />
          </div>
          <MapFilters activeFilter={filter} onFilterChange={setFilter} />
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : filteredPlaces.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No places found nearby</p>
          ) : (
            filteredPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} onNavigate={handleNavigate} />
            ))
          )}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 min-h-[300px]">
        {userLocation && (
          <MapContainer
            center={[userLocation.lat, userLocation.lng]}
            zoom={14}
            className="h-full w-full"
            zoomControl={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <RecenterMap lat={userLocation.lat} lng={userLocation.lng} />
            <Marker position={[userLocation.lat, userLocation.lng]} icon={icons.user}>
              <Popup>You are here</Popup>
            </Marker>
            {filteredPlaces.map((place) => (
              <Marker
                key={place.id}
                position={[place.lat, place.lng]}
                icon={icons[place.type]}
              >
                <Popup>
                  <div className="text-sm">
                    <p className="font-semibold">{place.name}</p>
                    <p className="text-muted-foreground text-xs">{place.distance} away</p>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary text-xs underline"
                    >
                      Get Directions
                    </a>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>
    </div>
  );
}