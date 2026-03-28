import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lat = parseFloat(searchParams.get("lat") || "0");
  const lng = parseFloat(searchParams.get("lng") || "0");

  if (!lat || !lng) {
    return NextResponse.json({ error: "Missing lat/lng" }, { status: 400 });
  }

  // TEMP nearby pharmacies (Kolkata)
  const pharmacies = [
    {
      name: "Apollo Pharmacy",
      lat: 22.742,
      lng: 88.462,
    },
    {
      name: "MedPlus Pharmacy",
      lat: 22.738,
      lng: 88.458,
    },
  ];

  return NextResponse.json(pharmacies);
}