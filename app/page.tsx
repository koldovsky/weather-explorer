import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { CitySearch } from "@/components/search/CitySearch";
import { ForecastPanel } from "@/components/forecast/ForecastPanel";
import { LocationMapMount } from "@/components/map/LocationMapMount";
import { WeatherBackdrop } from "@/components/background/WeatherBackdrop";
import { fetchForecast } from "@/lib/weather/forecast";
import { deriveCurrentEnvironment } from "@/lib/weather/derive";
import { presetCitiesParam } from "@/lib/compare/parse-cities";
import { getRequestI18n } from "@/components/i18n/get-request-i18n";

type SearchParams = Promise<{ lat?: string; lon?: string; name?: string }>;

function parseLocation(params: { lat?: string; lon?: string; name?: string }) {
  if (!params.lat || !params.lon) return null;
  const lat = Number(params.lat);
  const lon = Number(params.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  return { lat, lon, name: params.name ?? "" };
}

export default async function Home(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const { strings } = await getRequestI18n();
  const location = parseLocation(searchParams);

  const backdrop = await pickBackdrop(location);

  return (
    <>
      <WeatherBackdrop kind={backdrop.kind} isNight={backdrop.isNight} />
      <Header />
      <main className="flex flex-1 flex-col">
        <section
          className={`mx-auto flex w-full max-w-[1100px] flex-1 flex-col px-4 sm:px-6 ${
            location
              ? "pt-10 pb-16"
              : "items-center justify-center py-16 text-center"
          }`}
        >
          {!location && (
            <>
              <h1 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {strings.heroTitle}
              </h1>
              <p className="mt-4 max-w-xl text-balance text-base text-ink-subtle sm:text-lg">
                {strings.heroSubtitle}
              </p>
              <Link
                href={`/compare?cities=${presetCitiesParam()}`}
                className="mt-6 inline-flex items-center gap-1 rounded-full border border-hairline bg-surface-1 px-4 py-1.5 text-sm font-medium text-ink-muted hover:bg-surface-2"
              >
                {strings.compareCtaLabel}
              </Link>
            </>
          )}
          <div
            className={`${
              location
                ? "w-full max-w-[520px]"
                : "mt-10 w-full max-w-[520px]"
            }`}
          >
            <Suspense fallback={<SearchFallback />}>
              <CitySearch />
            </Suspense>
          </div>
          {location && (
            <div className="mt-12 flex flex-col gap-8">
              <LocationMapMount
                lat={location.lat}
                lon={location.lon}
                name={location.name}
              />
              <Suspense fallback={<ForecastFallback />}>
                <ForecastPanel
                  lat={location.lat}
                  lon={location.lon}
                  name={location.name}
                />
              </Suspense>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

async function pickBackdrop(
  location: { lat: number; lon: number } | null,
): Promise<{ kind: import("@/lib/weather/icons").WeatherKind; isNight: boolean }> {
  const nowMs = Date.now();
  if (!location) {
    const hour = new Date(nowMs).getHours();
    return { kind: "partly-cloudy", isNight: hour < 6 || hour >= 18 };
  }
  const result = await fetchForecast(location.lat, location.lon);
  if (!result.ok) {
    return { kind: "cloudy", isNight: false };
  }
  return deriveCurrentEnvironment(result.value.daily, result.value.hourly, nowMs);
}

function SearchFallback() {
  return (
    <div className="h-12 w-full rounded-xl border border-hairline bg-surface-1" />
  );
}

function ForecastFallback() {
  return (
    <section className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="h-32 rounded-xl border border-hairline bg-surface-1 animate-pulse"
        />
      ))}
    </section>
  );
}
