import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { WeatherBackdrop } from "@/components/background/WeatherBackdrop";
import { CompareGrid } from "@/components/compare/CompareGrid";
import { CompareColumn } from "@/components/compare/CompareColumn";
import { CompareEmpty } from "@/components/compare/CompareEmpty";
import { parseCitiesParam } from "@/lib/compare/parse-cities";
import { fetchForecast } from "@/lib/weather/forecast";
import { summarizeWeekend, type WeekendSummary } from "@/lib/compare/summarize-weekend";

type SearchParams = Promise<{ cities?: string }>;

type CityRow = {
  name: string;
  summary: WeekendSummary | null;
};

export default async function ComparePage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const cities = parseCitiesParam(searchParams.cities);

  const rows: CityRow[] =
    cities.length === 0
      ? []
      : await Promise.all(
          cities.map(async (city) => {
            const result = await fetchForecast(city.lat, city.lon);
            return {
              name: city.name,
              summary: result.ok ? summarizeWeekend(result.value.daily) : null,
            };
          }),
        );

  const bestIdx = pickBest(rows);

  return (
    <>
      <WeatherBackdrop kind="partly-cloudy" isNight={false} />
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col gap-8 px-4 py-12 sm:px-6">
          <header className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Порівняння вихідних
            </h1>
            <p className="text-sm text-ink-subtle sm:text-base">
              До трьох міст поруч. Скрипт URL: <code>?cities=lat,lon,name|...</code>
            </p>
          </header>
          {rows.length === 0 ? (
            <CompareEmpty />
          ) : (
            <CompareGrid>
              {rows.map((row, i) => (
                <li key={`${row.name}-${i}`} className="contents">
                  <CompareColumn
                    name={row.name}
                    summary={row.summary}
                    isBestPick={i === bestIdx}
                  />
                </li>
              ))}
            </CompareGrid>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

function pickBest(rows: CityRow[]): number {
  let bestIdx = -1;
  let bestScore = -1;
  for (let i = 0; i < rows.length; i++) {
    const summary = rows[i]?.summary;
    if (!summary || summary.daysCovered === 0) continue;
    if (summary.comfort.value > bestScore) {
      bestScore = summary.comfort.value;
      bestIdx = i;
    }
  }
  return bestIdx;
}
