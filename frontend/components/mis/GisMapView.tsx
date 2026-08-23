"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { api } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

interface GeoFeature {
  type: string;
  geometry: { type: string; coordinates: [number, number] };
  properties: { uid: number; category: string; ownerName: string; address: string; ward: string; houseTaxRs: number };
}

const CATEGORY_COLORS: Record<string, string> = {
  Residential: "#F5821F",
  Commercial: "#1B2A41",
  "Partially Constructed Building": "#10B981",
};

export default function GisMapView() {
  const [features, setFeatures] = useState<GeoFeature[]>([]);

  useEffect(() => {
    api<{ features: GeoFeature[] }>("/api/gis/properties").then((data) => setFeatures(data.features)).catch(console.error);
  }, []);

  return (
    <MapContainer center={[26.7345, 82.6734]} zoom={14} style={{ height: "100%", width: "100%" }}>
      <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {features.map((f) => (
        <CircleMarker
          key={f.properties.uid}
          center={[f.geometry.coordinates[1], f.geometry.coordinates[0]]}
          radius={6}
          pathOptions={{ color: CATEGORY_COLORS[f.properties.category] || "#666", fillColor: CATEGORY_COLORS[f.properties.category] || "#666", fillOpacity: 0.8 }}
        >
          <Popup>
            <div className="text-sm space-y-1">
              <p><strong>UID:</strong> {f.properties.uid}</p>
              <p><strong>Owner:</strong> {f.properties.ownerName}</p>
              <p><strong>Category:</strong> {f.properties.category}</p>
              <p><strong>Tax:</strong> {formatCurrency(f.properties.houseTaxRs)}</p>
              <Link href={`/properties/${f.properties.uid}`} className="text-primary hover:underline">View Full Record →</Link>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
