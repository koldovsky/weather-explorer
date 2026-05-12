export type CompareCity = {
  lat: number;
  lon: number;
  name: string;
};

const MAX_CITIES = 3;

/**
 * Parse `?cities=lat,lon,name|lat,lon,name|lat,lon,name` into up to 3
 * valid entries. Malformed segments are silently dropped.
 */
export function parseCitiesParam(input: string | undefined | null): CompareCity[] {
  if (!input) return [];
  return input
    .split("|")
    .slice(0, MAX_CITIES + 2)
    .map(parseSingleCity)
    .filter((c): c is CompareCity => c !== null)
    .slice(0, MAX_CITIES);
}

function parseSingleCity(raw: string): CompareCity | null {
  const parts = raw.split(",");
  if (parts.length < 3) return null;
  const lat = Number(parts[0]);
  const lon = Number(parts[1]);
  const name = parts.slice(2).join(",").trim();
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  if (name.length === 0) return null;
  return { lat, lon, name };
}

export const PRESET_CITIES: CompareCity[] = [
  { lat: 50.45466, lon: 30.5238, name: "Київ" },
  { lat: 49.83826, lon: 24.02324, name: "Львів" },
  { lat: 46.48572, lon: 30.74383, name: "Одеса" },
];

export function presetCitiesParam(): string {
  return PRESET_CITIES.map((c) => `${c.lat},${c.lon},${encodeURIComponent(c.name)}`).join(
    "|",
  );
}
