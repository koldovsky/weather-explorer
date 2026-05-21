"use client";

import { useEffect, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { searchCities, type Result, type GeoError } from "@/lib/weather/geocoding";
import type { GeoLocation } from "@/lib/weather/schemas";
import { useStrings } from "@/components/i18n/I18nProvider";

const DEBOUNCE_MS = 250;
const MIN_QUERY_LEN = 2;

type FetchSnapshot = {
  query: string;
  result: Result<GeoLocation[], GeoError>;
};

type Phase = "idle" | "loading" | "ready" | "error";

function deriveSuggestions(
  trimmed: string,
  snapshot: FetchSnapshot | null,
): GeoLocation[] {
  if (!snapshot || snapshot.query !== trimmed) return [];
  return snapshot.result.ok ? snapshot.result.value : [];
}

function derivePhase(
  trimmed: string,
  snapshot: FetchSnapshot | null,
): Phase {
  if (trimmed.length < MIN_QUERY_LEN) return "idle";
  if (!snapshot || snapshot.query !== trimmed) return "loading";
  return snapshot.result.ok ? "ready" : "error";
}

export function CitySearch() {
  const strings = useStrings();
  const router = useRouter();
  const searchParams = useSearchParams();
  const listboxId = useId();

  const [query, setQuery] = useState<string>(
    () => searchParams.get("name") ?? "",
  );
  const [snapshot, setSnapshot] = useState<FetchSnapshot | null>(null);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);

  const trimmed = query.trim();
  const phase = derivePhase(trimmed, snapshot);
  const suggestions = deriveSuggestions(trimmed, snapshot);

  useEffect(() => {
    if (trimmed.length < MIN_QUERY_LEN) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      searchCities(trimmed, { signal: controller.signal })
        .then((result) => {
          if (controller.signal.aborted) return;
          setSnapshot({ query: trimmed, result });
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          setSnapshot({
            query: trimmed,
            result: {
              ok: false,
              error: { kind: "network", message: "unexpected" },
            },
          });
        });
    }, DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [trimmed]);

  function select(loc: GeoLocation) {
    const params = new URLSearchParams();
    params.set("lat", String(loc.latitude));
    params.set("lon", String(loc.longitude));
    params.set("name", loc.name);
    router.replace(`/?${params.toString()}`, { scroll: false });
    setQuery(loc.name);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open && event.key === "ArrowDown" && suggestions.length > 0) {
      event.preventDefault();
      setOpen(true);
      setHighlight(0);
      return;
    }
    if (!open || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlight((h) =>
        h < 0 ? 0 : (h + 1) % suggestions.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlight((h) =>
        h < 0 ? suggestions.length - 1 : (h - 1 + suggestions.length) % suggestions.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = suggestions[highlight] ?? suggestions[0];
      if (chosen) select(chosen);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    }
  }

  const showStatus =
    open &&
    trimmed.length >= MIN_QUERY_LEN &&
    (phase === "loading" ||
      phase === "error" ||
      (phase === "ready" && suggestions.length === 0));

  const statusText =
    phase === "loading"
      ? strings.searchLoading
      : phase === "error"
        ? strings.searchError
        : strings.searchEmpty;

  const showSuggestions = open && suggestions.length > 0;

  return (
    <div className="relative w-full">
      <input
        type="search"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-autocomplete="list"
        autoComplete="off"
        spellCheck={false}
        placeholder={strings.searchPlaceholder}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setHighlight(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          window.setTimeout(() => setOpen(false), 120);
        }}
        onKeyDown={handleKeyDown}
        className="w-full rounded-xl border border-hairline bg-surface-1 px-4 py-3 text-base text-ink placeholder:text-ink-tertiary focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
      />

      {showSuggestions && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={strings.searchListboxLabel}
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-hairline bg-surface-2 shadow-xl"
        >
          {suggestions.map((loc, index) => {
            const isActive = index === highlight;
            return (
              <li
                key={loc.id}
                role="option"
                aria-selected={isActive}
                onMouseEnter={() => setHighlight(index)}
                onMouseDown={(event) => {
                  event.preventDefault();
                  select(loc);
                }}
                className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-surface-3 text-ink"
                    : "text-ink-muted hover:bg-surface-3"
                }`}
              >
                <span className="flex flex-col">
                  <span className="text-ink">{loc.name}</span>
                  <span className="text-xs text-ink-subtle">
                    {[loc.admin1, loc.country].filter(Boolean).join(", ")}
                  </span>
                </span>
                {loc.country_code && (
                  <span className="text-xs text-ink-tertiary">
                    {loc.country_code}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {showStatus && !showSuggestions && (
        <div
          className="absolute z-20 mt-2 w-full rounded-xl border border-hairline bg-surface-2 px-4 py-3 text-sm text-ink-subtle"
          role="status"
          aria-live="polite"
        >
          {statusText}
        </div>
      )}
    </div>
  );
}
