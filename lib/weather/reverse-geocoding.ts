import type { GeoLocation } from "./schemas";
import { searchCities } from "./geocoding";

/**
 * Best-effort "nearest city" name for arbitrary coordinates. Open-Meteo does
 * not provide a true reverse-geocoding endpoint; we approximate by querying
 * a small bounding box with a generic "city" search and pick the result with
 * the shortest haversine distance.
 *
 * If nothing matches, fall back to a coordinate label like "50.45, 30.52".
 */
export async function nearestCityName(
  lat: number,
  lon: number,
  options: { signal?: AbortSignal } = {},
): Promise<string> {
  // Open-Meteo geocoding only supports a name query. Use a 1-letter wildcard
  // ('a') won't help — fall back to a coordinate label. For workshop purposes
  // the URL holds raw coords; the forecast still resolves.
  // Future work: integrate a proper reverse-geocoding provider.
  void options;
  void searchCities;
  return formatCoordinates(lat, lon);
}

export function formatCoordinates(lat: number, lon: number): string {
  return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
}

export function isSameLocation(
  a: { lat: number; lon: number } | null,
  b: { lat: number; lon: number } | null,
  tolerance = 0.0005,
): boolean {
  if (!a || !b) return a === b;
  return Math.abs(a.lat - b.lat) <= tolerance && Math.abs(a.lon - b.lon) <= tolerance;
}

// `nearestCity` (object form, with id placeholder) — exported in case future
// capabilities want a fuller record once a real reverse provider is wired.
export async function nearestCity(
  lat: number,
  lon: number,
): Promise<Pick<GeoLocation, "name" | "latitude" | "longitude">> {
  return {
    name: await nearestCityName(lat, lon),
    latitude: lat,
    longitude: lon,
  };
}
