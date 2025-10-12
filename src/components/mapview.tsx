"use client";

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import { useEffect, useState } from "react";

// Fix default icon paths
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView() {
  const [destination, setDestination] = useState<{ lat: number; long: number; name: string } | null>(null);
  const [routes, setRoutes] = useState<[number, number][][]>([]);

  

  useEffect(() => {
    const coords = localStorage.getItem("tripDestinationCoords");
    if (coords) {
      const data = JSON.parse(coords);
      if (data.lat && data.long) setDestination(data);
      else console.warn("Invalid destination data:", data);
    }
  }, []);

  useEffect(() => {
    if (!destination) return;

    const fetchRoutes = async () => {
      const start = [77.2090, 28.6139]; // Delhi (lon, lat)
      const end = [destination.long, destination.lat];

      const url = `/api/route-alters/?start=${start.join(",")}&end=${end.join(",")}`;
      
      try {
        const res = await axios.get(url);
        console.log(res.data)
        const routeData = res.data.routes?.map((r: any) =>
          r.geometry.coordinates.map((coord: [number, number]) => [coord[1], coord[0]]) // flip lon-lat to lat-lon
        );
        setRoutes(routeData);
      } catch (err) {
        console.error("Routing error:", err);
      }
    };

    fetchRoutes();
  }, [destination]);

  if (!destination) return <div className="text-gray-500 text-center p-8">No destination found.</div>;

  const startLatLng: [number, number] = [28.6139, 77.2090];
  const endLatLng: [number, number] = [destination.lat, destination.long];
  const colors = ["blue", "green", "red"];

  return (
    <MapContainer
      center={startLatLng}
      zoom={7}
      style={{ height: "100vh", width: "100%", borderRadius: "1rem" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Draw alternative routes */}
      {routes?.map((route, i) => (
        <Polyline key={i} positions={route} color={colors[i % colors.length]} weight={4} />
      ))}

      {/* Start & End markers */}
      <Marker position={startLatLng}>
        <Popup>Start: Delhi</Popup>
      </Marker>
      <Marker position={endLatLng}>
        <Popup>End: {destination.name}</Popup>
      </Marker>
    </MapContainer>
  );
}
