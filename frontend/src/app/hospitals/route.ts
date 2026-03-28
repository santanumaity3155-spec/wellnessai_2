import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  if (!lat || !lng) {
    return NextResponse.json({ error: "Missing lat/lng" }, { status: 400 });
  }

  // Temporary data
  return NextResponse.json([
    {
      name: "Desun Hospital",
      address: "Kolkata",
      phone: "+91 90070 66666",
      distance: "5 km",
    },
    {
      name: "Apollo Multispeciality Hospital",
      address: "Kolkata",
      phone: "+91 33 2320 3040",
      distance: "7 km",
    },
  ]);
}