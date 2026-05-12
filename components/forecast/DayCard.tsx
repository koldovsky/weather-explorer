import { weatherFromCode } from "@/lib/weather/icons";
import {
  formatPercent,
  formatTemperature,
  formatWeekday,
  formatWindKmh,
} from "@/lib/weather/format";
import { comfortScore } from "@/lib/scoring/comfort";
import { ComfortBadge } from "./ComfortBadge";

type Props = {
  iso: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipProbability: number;
  windMaxKmh: number;
};

export function DayCard({
  iso,
  weatherCode,
  tempMax,
  tempMin,
  precipProbability,
  windMaxKmh,
}: Props) {
  const weather = weatherFromCode(weatherCode);
  const score = comfortScore({
    tempMaxC: tempMax,
    tempMinC: tempMin,
    precipProbability,
    windKmh: windMaxKmh,
    weatherCode,
  });

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-hairline bg-surface-1 px-4 py-4">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-ink">
          {formatWeekday(iso)}
        </span>
        <span
          className="text-2xl leading-none"
          aria-hidden
          title={weather.label}
        >
          {weather.icon}
        </span>
      </div>
      <ComfortBadge result={score} compact />
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-ink">
          {formatTemperature(tempMax)}
        </span>
        <span className="text-base text-ink-subtle">
          {formatTemperature(tempMin)}
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-1 text-xs text-ink-subtle">
        <dt className="opacity-70">Опади</dt>
        <dd className="text-right text-ink-muted">
          {formatPercent(precipProbability)}
        </dd>
        <dt className="opacity-70">Вітер</dt>
        <dd className="text-right text-ink-muted">
          {formatWindKmh(windMaxKmh)}
        </dd>
      </dl>
    </article>
  );
}
