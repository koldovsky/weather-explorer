"use client";

import { useRouter } from "next/navigation";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import { formatCoordinates } from "@/lib/weather/reverse-geocoding";

// Fix Leaflet default marker URLs for bundlers that don't resolve the static
// asset paths (Turbopack, Webpack with strict module rules). We point to the
// pinned CDN copy of Leaflet 1.9.4 assets.
type IconDefaultPrototype = typeof L.Icon.Default.prototype & {
  _getIconUrl?: () => string;
};
const proto = L.Icon.Default.prototype as IconDefaultPrototype;
delete proto._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type Props = {
  lat: number;
  lon: number;
  name: string;
};

function CenterOnLocation({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], map.getZoom(), { animate: true });
  }, [map, lat, lon]);
  return null;
}

function ClickHandler() {
  const router = useRouter();
  useMapEvents({
    click(event) {
      const lat = Number(event.latlng.lat.toFixed(5));
      const lon = Number(event.latlng.lng.toFixed(5));
      const params = new URLSearchParams();
      params.set("lat", String(lat));
      params.set("lon", String(lon));
      params.set("name", formatCoordinates(lat, lon));
      router.push(`/?${params.toString()}`, { scroll: false });
    },
  });
  return null;
}

export default function LocationMap({ lat, lon, name }: Props) {
  return (
    <MapContainer
      key={`${lat},${lon}`}
      center={[lat, lon]}
      zoom={10}
      scrollWheelZoom={false}
      style={{
        height: 280,
        width: "100%",
        borderRadius: 12,
        overflow: "hidden",
      }}
      attributionControl
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        maxZoom={19}
      />
      <Marker position={[lat, lon]} title={name} />
      <CenterOnLocation lat={lat} lon={lon} />
      <ClickHandler />
    </MapContainer>
  );
}
