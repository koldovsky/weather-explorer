import {
  GeocodingResponseSchema,
  type GeoLocation,
} from "./schemas";

export type GeoError =
  | { kind: "network"; message: string }
  | { kind: "http"; status: number; message: string }
  | { kind: "parse"; message: string };

export type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

const ENDPOINT = "https://geocoding-api.open-meteo.com/v1/search";

/**
 * Search Open-Meteo geocoding API. Pure typed wrapper.
 * Framework-free: no React, no Next, no DOM globals other than the
 * standard `fetch` (available in all modern runtimes).
 */
export async function searchCities(
  query: string,
  options: { signal?: AbortSignal; count?: number; language?: string } = {},
): Promise<Result<GeoLocation[], GeoError>> {
  const trimmed = query.trim();
  if (trimmed.length === 0) {
    return { ok: true, value: [] };
  }

  const { signal, count = 10, language = "uk" } = options;
  const url = new URL(ENDPOINT);
  url.searchParams.set("name", trimmed);
  url.searchParams.set("count", String(count));
  url.searchParams.set("language", language);
  url.searchParams.set("format", "json");

  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      // Aborted by caller: bubble up via empty result. Caller is expected
      // to ignore aborted callbacks; we return a stable success of [] so
      // the UI doesn't blink an error
      return { ok: true, value: [] };
    }
    return {
      ok: false,
      error: { kind: "network", message: (err as Error).message },
    };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: {
        kind: "http",
        status: response.status,
        message: `Open-Meteo geocoding returned ${response.status}`,
      },
    };
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch (err) {
    return {
      ok: false,
      error: { kind: "parse", message: (err as Error).message },
    };
  }

  const parsed = GeocodingResponseSchema.safeParse(json);
  if (!parsed.success) {
    return {
      ok: false,
      error: { kind: "parse", message: parsed.error.message },
    };
  }

  const results = parsed.data.results ?? [];
  return { ok: true, value: dedupe(results) };
}

/**
 * Dedupe Open-Meteo results by (name, country_code, admin1) keeping the
 * highest-population entry. Spec: city-search/spec.md "Deduplicated suggestions".
 */
export function dedupe(results: GeoLocation[]): GeoLocation[] {
  const byKey = new Map<string, GeoLocation>();
  for (const r of results) {
    const key = `${r.name}|${r.country_code ?? ""}|${r.admin1 ?? ""}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, r);
      continue;
    }
    const existingPop = existing.population ?? 0;
    const candidatePop = r.population ?? 0;
    if (candidatePop > existingPop) {
      byKey.set(key, r);
    }
  }
  return Array.from(byKey.values());
}
