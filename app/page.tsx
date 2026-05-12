import { Suspense } from "react";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { CitySearch } from "@/components/search/CitySearch";
import { t } from "@/lib/i18n";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
          <h1 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-balance text-base text-ink-subtle sm:text-lg">
            {t.heroSubtitle}
          </p>
          <div className="mt-10 w-full max-w-[520px]">
            <Suspense fallback={<SearchFallback />}>
              <CitySearch />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SearchFallback() {
  return (
    <div className="h-12 w-full rounded-xl border border-hairline bg-surface-1" />
  );
}
