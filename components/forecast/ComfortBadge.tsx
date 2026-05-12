import type { ComfortResult } from "@/lib/scoring/comfort";

type Props = {
  result: ComfortResult;
  compact?: boolean;
};

const BAND_CLASSES: Record<ComfortResult["band"], string> = {
  good: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  ok: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  bad: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const BAND_LABEL: Record<ComfortResult["band"], string> = {
  good: "Комфорт",
  ok: "Помірно",
  bad: "Несприятливо",
};

export function ComfortBadge({ result, compact = false }: Props) {
  const tone = BAND_CLASSES[result.band];
  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium ${tone}`}
        title={result.rationale}
      >
        <span aria-hidden className="size-1.5 rounded-full bg-current opacity-80" />
        {result.value}
      </span>
    );
  }
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${tone}`}
    >
      <span className="text-base font-semibold">{result.value}</span>
      <span>{BAND_LABEL[result.band]}</span>
    </div>
  );
}
