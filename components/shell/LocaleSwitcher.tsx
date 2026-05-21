"use client";

import { useRouter } from "next/navigation";
import { useLocale, useStrings } from "@/components/i18n/I18nProvider";
import type { Locale } from "@/lib/i18n";

function writeLocaleCookie(locale: Locale): void {
  const secure =
    window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `locale=${locale}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
}

export function LocaleSwitcher(): React.JSX.Element {
  const locale = useLocale();
  const strings = useStrings();
  const router = useRouter();

  function switchTo(next: Locale): void {
    if (next === locale) {
      return;
    }
    writeLocaleCookie(next);
    router.refresh();
  }

  return (
    <div
      role="group"
      aria-label={strings.localeSwitcherLabel}
      className="inline-flex rounded-lg border border-hairline bg-surface-1 p-0.5"
    >
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => switchTo("en")}
        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-ink-subtle hover:text-ink"
        }`}
      >
        {strings.localeSwitcherEnglish}
      </button>
      <button
        type="button"
        aria-pressed={locale === "uk"}
        onClick={() => switchTo("uk")}
        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
          locale === "uk"
            ? "bg-primary text-primary-foreground"
            : "text-ink-subtle hover:text-ink"
        }`}
      >
        {strings.localeSwitcherUkrainian}
      </button>
    </div>
  );
}
