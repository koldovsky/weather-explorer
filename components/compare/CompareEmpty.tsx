import Link from "next/link";
import { presetCitiesParam } from "@/lib/compare/parse-cities";

export function CompareEmpty() {
  return (
    <section className="flex flex-col items-center gap-4 rounded-xl border border-hairline bg-surface-1 px-6 py-12 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">
        Немає міст для порівняння
      </h2>
      <p className="max-w-md text-sm text-ink-subtle">
        Передайте список міст у параметрі <code>?cities=</code> у форматі
        <code> lat,lon,name</code>, розділяючи символом <code>|</code>.
      </p>
      <Link
        href={`/compare?cities=${presetCitiesParam()}`}
        className="rounded-md border border-hairline bg-surface-2 px-4 py-2 text-sm font-medium text-ink hover:bg-surface-3"
      >
        Спробувати з прикладом (Київ, Львів, Одеса)
      </Link>
    </section>
  );
}
