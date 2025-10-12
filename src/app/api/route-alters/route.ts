import { NextResponse } from "next/server";

export  async function GET(req: Request){
    try {
    const { searchParams } = new URL(req.url);
    const start = searchParams.get("start");
    const end = searchParams.get("end");

    if (!start || !end) {
      return NextResponse.json({ error: "Missing start or end" }, { status: 400 });
    }

    // ✅ Fetching from the server (no CORS issue)
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${start};${end}?overview=full&alternatives=true&geometries=geojson`;
    const response = await fetch(osrmUrl, {
      headers: {
        "User-Agent": "Next.js App",
      },
      next: { revalidate: 0 }, // optional, disables caching
    });

    if (!response.ok) {
      throw new Error("Failed to fetch from OSRM");
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch routes" }, { status: 500 });
  }
}