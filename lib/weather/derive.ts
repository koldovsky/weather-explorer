import type { DailyForecast, HourlyForecast } from "./schemas";
import { weatherFromCode, type WeatherKind } from "./icons";

export type CurrentEnvironment = {
  kind: WeatherKind;
  isNight: boolean;
};

/**
 * Determine the current weather kind and day/night state for the active
 * location. Pure: takes the forecast payload plus a wall-clock timestamp
 * in milliseconds.
 *
 *  - `kind` is derived from the hourly weather code closest to `nowMs`,
 *    falling back to the daily code if the hourly array is empty.
 *  - `isNight` compares `nowMs` to today's sunrise/sunset; if those are
 *    missing it falls back to a conservative 18:00-06:00 window.
 */
export function deriveCurrentEnvironment(
  daily: DailyForecast,
  hourly: HourlyForecast,
  nowMs: number,
): CurrentEnvironment {
  const kind = pickKind(daily, hourly, nowMs);
  const isNight = pickIsNight(daily, nowMs);
  return { kind, isNight };
}

function pickKind(
  daily: DailyForecast,
  hourly: HourlyForecast,
  nowMs: number,
): WeatherKind {
  if (hourly.time.length > 0 && hourly.weather_code && hourly.weather_code.length > 0) {
    let nearestIdx = 0;
    let nearestDelta = Number.POSITIVE_INFINITY;
    for (let i = 0; i < hourly.time.length; i++) {
      const iso = hourly.time[i];
      if (!iso) continue;
      const t = new Date(iso).getTime();
      const delta = Math.abs(t - nowMs);
      if (delta < nearestDelta) {
        nearestDelta = delta;
        nearestIdx = i;
      }
    }
    const code = hourly.weather_code[nearestIdx];
    if (typeof code === "number") return weatherFromCode(code).kind;
  }
  const fallbackCode = daily.weather_code[0] ?? 0;
  return weatherFromCode(fallbackCode).kind;
}

function pickIsNight(daily: DailyForecast, nowMs: number): boolean {
  const sunriseIso = daily.sunrise[0];
  const sunsetIso = daily.sunset[0];
  if (sunriseIso && sunsetIso) {
    const sunrise = new Date(sunriseIso).getTime();
    const sunset = new Date(sunsetIso).getTime();
    if (Number.isFinite(sunrise) && Number.isFinite(sunset)) {
      return nowMs < sunrise || nowMs > sunset;
    }
  }
  const hour = new Date(nowMs).getHours();
  return hour < 6 || hour >= 18;
}
