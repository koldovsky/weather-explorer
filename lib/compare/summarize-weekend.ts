import type { DailyForecast } from "@/lib/weather/schemas";
import { comfortScore, type ComfortResult } from "@/lib/scoring/comfort";
import { weatherFromCode, type WeatherInfo } from "@/lib/weather/icons";

export type WeekendSummary = {
  comfort: ComfortResult;
  tempMin: number;
  tempMax: number;
  dominant: WeatherInfo;
  daysCovered: number; // 0..2
};

function weekendIndices(daily: DailyForecast): number[] {
  const out: number[] = [];
  for (let i = 0; i < daily.time.length; i++) {
    const iso = daily.time[i];
    if (!iso) continue;
    const day = new Date(iso).getDay();
    if (day === 6 || day === 0) out.push(i);
    if (out.length === 2) break;
  }
  return out;
}

/**
 * Summarize the upcoming Saturday and Sunday into a single record:
 * average comfort, min/max temperatures, dominant weather kind.
 *
 * If neither weekend day appears in the forecast window (degenerate input),
 * `daysCovered` is 0 and consumers should treat the summary as missing.
 */
export function summarizeWeekend(daily: DailyForecast): WeekendSummary {
  const idxs = weekendIndices(daily);
  if (idxs.length === 0) {
    return {
      comfort: { value: 0, band: "bad", rationale: "Немає даних" },
      tempMin: 0,
      tempMax: 0,
      dominant: weatherFromCode(0),
      daysCovered: 0,
    };
  }
  const comforts = idxs.map((i) =>
    comfortScore({
      tempMaxC: daily.temperature_2m_max[i] ?? 0,
      tempMinC: daily.temperature_2m_min[i] ?? 0,
      precipProbability: daily.precipitation_probability_max[i] ?? 0,
      windKmh: daily.wind_speed_10m_max[i] ?? 0,
      weatherCode: daily.weather_code[i] ?? 0,
    }),
  );
  const sum = comforts.reduce((a, b) => a + b.value, 0);
  const value = Math.round(sum / comforts.length);
  const band: ComfortResult["band"] = value >= 70 ? "good" : value >= 40 ? "ok" : "bad";
  const worst = comforts.reduce((acc, c) => (c.value < acc.value ? c : acc));

  const tempMin = Math.min(
    ...idxs.map((i) => daily.temperature_2m_min[i] ?? Number.POSITIVE_INFINITY),
  );
  const tempMax = Math.max(
    ...idxs.map((i) => daily.temperature_2m_max[i] ?? Number.NEGATIVE_INFINITY),
  );

  // Dominant weather kind: pick the one with the worst rating among weekend
  // days (rain over partly-cloudy, etc.), via comfortScore band.
  const dominantIdx = idxs[
    comforts.indexOf(worst)
  ] ?? idxs[0]!;
  const dominant = weatherFromCode(daily.weather_code[dominantIdx] ?? 0);

  return {
    comfort: { value, band, rationale: worst.rationale },
    tempMin,
    tempMax,
    dominant,
    daysCovered: idxs.length,
  };
}
