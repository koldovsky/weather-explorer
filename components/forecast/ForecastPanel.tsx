import { fetchForecast } from "@/lib/weather/forecast";
import { formatTime } from "@/lib/weather/format";
import { selectHourlyWindow } from "@/lib/weather/select-hourly";
import { ForecastGrid } from "./ForecastGrid";
import { HourlyChart } from "./HourlyChart";
import { WeekendSummary } from "./WeekendSummary";

const HOURLY_WINDOW = 48;

type Props = {
  lat: number;
  lon: number;
  name: string;
};

export async function ForecastPanel({ lat, lon, name }: Props) {
  const result = await fetchForecast(lat, lon);

  if (!result.ok) {
    return (
      <section
        aria-live="polite"
        className="mt-12 rounded-xl border border-hairline bg-surface-1 px-4 py-6 text-sm text-ink-subtle"
      >
        Не вдалося отримати прогноз для {name}. Спробуйте оновити сторінку.
      </section>
    );
  }

  const { daily, hourly } = result.value;
  // Server component re-evaluates per request, so reading the current time
  // is the correct behaviour. The lint rule about purity is geared toward
  // client components where it could destabilise rerenders.
  // eslint-disable-next-line react-hooks/purity
  const nowMs = Date.now();
  const points = selectHourlyWindow(hourly, nowMs, HOURLY_WINDOW);

  const sunrise = daily.sunrise[0];
  const sunset = daily.sunset[0];

  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {name}
        </h2>
        {sunrise && sunset && (
          <p className="text-xs text-ink-subtle">
            Світанок · {formatTime(sunrise)} · Захід · {formatTime(sunset)}
          </p>
        )}
      </header>
      <WeekendSummary daily={daily} />
      <ForecastGrid daily={daily} />
      <div className="rounded-xl border border-hairline bg-surface-1 px-4 py-5">
        <h3 className="mb-3 text-sm font-medium text-ink-muted">
          Температура — 48 годин
        </h3>
        <HourlyChart points={points} />
      </div>
    </section>
  );
}
