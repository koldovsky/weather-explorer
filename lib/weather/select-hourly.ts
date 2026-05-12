import type { HourlyForecast } from "./schemas";

export type HourlyPoint = {
  iso: string;
  hour: string;
  temp: number;
};

/**
 * Pick the next `windowSize` hourly points starting at `nowMs` (rounded down
 * to the hour). Pure: input + nowMs → output. Useful for server components
 * that need to filter "from now onwards" without calling Date.now() in their
 * render body (which would violate the React purity rule).
 */
export function selectHourlyWindow(
  hourly: HourlyForecast,
  nowMs: number,
  windowSize = 48,
): HourlyPoint[] {
  const hourMs = 60 * 60 * 1000;
  const floor = nowMs - (nowMs % hourMs);
  const result: HourlyPoint[] = [];

  for (let i = 0; i < hourly.time.length && result.length < windowSize; i++) {
    const iso = hourly.time[i];
    if (!iso) continue;
    const t = new Date(iso).getTime();
    if (t < floor) continue;
    result.push({
      iso,
      hour: iso.slice(11, 16),
      temp: hourly.temperature_2m[i] ?? 0,
    });
  }

  return result;
}
