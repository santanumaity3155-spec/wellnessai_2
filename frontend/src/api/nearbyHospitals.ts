// src/api/nearbyHospitals.ts

export const getNearbyHospitals = async (lat: number, lng: number) => {
  const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  // 1️⃣ Nearby Search
  const res = await fetch(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=3000&type=hospital&key=${API_KEY}`
  );

  const data = await res.json();

  // 2️⃣ Fetch Details for each hospital
  const detailedData = await Promise.all(
    data.results.map(async (place: any) => {
      const detailsRes = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=name,formatted_address,formatted_phone_number,photos&key=${API_KEY}`
      );

      const details = await detailsRes.json();

      const photoRef = details.result.photos?.[0]?.photo_reference;

      return {
        name: details.result.name,
        address: details.result.formatted_address || "Address not available",
        phone: details.result.formatted_phone_number || "Not available",
        image: photoRef
          ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${photoRef}&key=${API_KEY}`
          : "/no-image.png",
      };
    })
  );

  return detailedData;
};