import { ForecastResponseSchema, type ForecastResponse } from "./schemas";
import type { Result, GeoError } from "./geocoding";

const ENDPOINT = "https://api.open-meteo.com/v1/forecast";

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "precipitation_probability_max",
  "wind_speed_10m_max",
  "sunrise",
  "sunset",
].join(",");

const HOURLY_FIELDS = ["temperature_2m", "weather_code"].join(",");

export async function fetchForecast(
  lat: number,
  lon: number,
  options: { signal?: AbortSignal; forecastDays?: number; revalidateSeconds?: number } = {},
): Promise<Result<ForecastResponse, GeoError>> {
  const { signal, forecastDays = 7, revalidateSeconds = 1800 } = options;

  const url = new URL(ENDPOINT);
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("daily", DAILY_FIELDS);
  url.searchParams.set("hourly", HOURLY_FIELDS);
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", String(forecastDays));
  url.searchParams.set("wind_speed_unit", "kmh");

  let response: Response;
  try {
    response = await fetch(url, {
      signal,
      next: { revalidate: revalidateSeconds },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return {
        ok: false,
        error: { kind: "network", message: "aborted" },
      };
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
        message: `Open-Meteo forecast returned ${response.status}`,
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

  const parsed = ForecastResponseSchema.safeParse(json);
  if (!parsed.success) {
    return {
      ok: false,
      error: { kind: "parse", message: parsed.error.message },
    };
  }

  return { ok: true, value: parsed.data };
}
