import type { DailyForecast } from "@/lib/weather/schemas";
import { comfortScore, type ComfortResult } from "@/lib/scoring/comfort";
import { ComfortBadge } from "./ComfortBadge";
import { formatWeekday } from "@/lib/weather/format";

type Props = {
  daily: DailyForecast;
};

function indexFor(daily: DailyForecast, predicate: (date: Date) => boolean) {
  return daily.time.findIndex((iso) => predicate(new Date(iso)));
}

function summarize(scores: ComfortResult[]): ComfortResult {
  if (scores.length === 0) {
    return { value: 0, band: "bad", rationale: "Немає даних" };
  }
  const sum = scores.reduce((acc, s) => acc + s.value, 0);
  const value = Math.round(sum / scores.length);
  const dominant = scores.reduce((best, s) =>
    s.value < best.value ? s : best,
  );
  const band: ComfortResult["band"] =
    value >= 70 ? "good" : value >= 40 ? "ok" : "bad";
  return { value, band, rationale: dominant.rationale };
}

export function WeekendSummary({ daily }: Props) {
  const satIdx = indexFor(daily, (d) => d.getDay() === 6);
  const sunIdx = indexFor(daily, (d) => d.getDay() === 0);
  const indices = [satIdx, sunIdx].filter((i) => i >= 0);
  if (indices.length === 0) return null;

  const scores = indices.map((i) =>
    comfortScore({
      tempMaxC: daily.temperature_2m_max[i] ?? 0,
      tempMinC: daily.temperature_2m_min[i] ?? 0,
      precipProbability: daily.precipitation_probability_max[i] ?? 0,
      windKmh: daily.wind_speed_10m_max[i] ?? 0,
      weatherCode: daily.weather_code[i] ?? 0,
    }),
  );
  const summary = summarize(scores);
  const labels = indices
    .map((i) => `${formatWeekday(daily.time[i]!)}`)
    .join(" + ");

  return (
    <section
      aria-label="Прогноз на вихідні"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-4"
    >
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wider text-ink-subtle">
          Вихідні · {labels}
        </span>
        <p className="mt-1 text-sm text-ink-muted">{summary.rationale}</p>
      </div>
      <ComfortBadge result={summary} />
    </section>
  );
}
