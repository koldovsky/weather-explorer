import type { DailyForecast } from "@/lib/weather/schemas";
import { DayCard } from "./DayCard";

type Props = {
  daily: DailyForecast;
};

export function ForecastGrid({ daily }: Props) {
  return (
    <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {daily.time.map((iso, index) => (
        <li key={iso}>
          <DayCard
            iso={iso}
            weatherCode={daily.weather_code[index] ?? 0}
            tempMax={daily.temperature_2m_max[index] ?? 0}
            tempMin={daily.temperature_2m_min[index] ?? 0}
            precipProbability={daily.precipitation_probability_max[index] ?? 0}
            windMaxKmh={daily.wind_speed_10m_max[index] ?? 0}
          />
        </li>
      ))}
    </ol>
  );
}
