"use client";

import dynamic from "next/dynamic";

const GisMapView = dynamic(() => import("@/components/mis/GisMapView"), { ssr: false, loading: () => <div className="h-[600px] flex items-center justify-center">Loading map...</div> });

export default function GisMapPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-secondary">GIS Property Map</h1>
      <p className="text-sm text-muted-foreground">Interactive map of all assessed properties in Uruwa Bazar Nagar Panchayat</p>
      <div className="rounded-lg border overflow-hidden h-[600px]">
        <GisMapView />
      </div>
    </div>
  );
}
