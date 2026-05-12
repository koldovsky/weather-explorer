"use client";

import dynamic from "next/dynamic";

type Props = {
  lat: number;
  lon: number;
  name: string;
};

const LocationMap = dynamic(() => import("./LocationMap.client"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

function MapSkeleton() {
  return (
    <div
      aria-hidden
      className="h-[280px] w-full animate-pulse rounded-xl border border-hairline bg-surface-1"
    />
  );
}

export function LocationMapMount({ lat, lon, name }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-surface-1">
      <LocationMap lat={lat} lon={lon} name={name} />
    </div>
  );
}
