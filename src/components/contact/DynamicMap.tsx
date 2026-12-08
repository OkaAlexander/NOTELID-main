"use client";

import dynamic from "next/dynamic";

const MapEmbed = dynamic(
  () => import("@/components/contact/MapEmbed").then((m) => m.MapEmbed),
  {
    ssr: false,
    loading: () => (
      <div className="h-full min-h-[400px] rounded-lg bg-slate-100 animate-pulse" />
    ),
  }
);

export function DynamicMap() {
  return <MapEmbed />;
}
