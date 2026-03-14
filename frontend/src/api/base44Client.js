import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, token, functionsVersion, appBaseUrl } = appParams;

//Create a client with authentication required
export const base44 = createClient({
  appId,
  token,
  functionsVersion,
  serverUrl: '',
  requiresAuth: false,
  appBaseUrl
});

export const getNearbyPharmacies = async (lat, lng) => {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=pharmacy&limit=10&bounded=1&viewbox=${lng - 0.02},${lat + 0.02},${lng + 0.02},${lat - 0.02}`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "carebot-health-app",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch pharmacies");
  }

  return response.json();
};
