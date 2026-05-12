import type { WeekendSummary } from "@/lib/compare/summarize-weekend";
import { ComfortBadge } from "@/components/forecast/ComfortBadge";
import { formatTemperature } from "@/lib/weather/format";

type Props = {
  name: string;
  summary: WeekendSummary | null;
  isBestPick: boolean;
};

export function CompareColumn({ name, summary, isBestPick }: Props) {
  return (
    <article
      className={`flex flex-col gap-4 rounded-xl border bg-surface-1 px-5 py-5 ${
        isBestPick
          ? "border-primary/40 ring-1 ring-primary/40"
          : "border-hairline"
      }`}
    >
      <header className="flex items-start justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          {name}
        </h2>
        {isBestPick && (
          <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary-foreground">
            Найкомфортніше
          </span>
        )}
      </header>

      {!summary || summary.daysCovered === 0 ? (
        <p className="text-sm text-ink-subtle">Не вдалося отримати прогноз.</p>
      ) : (
        <>
          <ComfortBadge result={summary.comfort} />
          <dl className="grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-ink-subtle">Температура</dt>
            <dd className="text-right text-ink-muted">
              {formatTemperature(summary.tempMin)} /{" "}
              {formatTemperature(summary.tempMax)}
            </dd>
            <dt className="text-ink-subtle">Погода</dt>
            <dd className="text-right text-ink-muted">
              <span aria-hidden className="mr-1">
                {summary.dominant.icon}
              </span>
              {summary.dominant.label}
            </dd>
            <dt className="text-ink-subtle">Днів вихідних</dt>
            <dd className="text-right text-ink-muted">{summary.daysCovered}</dd>
          </dl>
          <p className="text-sm text-ink-muted">{summary.comfort.rationale}</p>
        </>
      )}
    </article>
  );
}
