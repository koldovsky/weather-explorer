"use client";

import { useStrings } from "@/components/i18n/I18nProvider";

export function Footer(): React.JSX.Element {
  const strings = useStrings();

  return (
    <footer className="mt-auto border-t border-hairline">
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-ink-subtle sm:px-6">
        <span>{strings.footerCredits}</span>
        <div className="flex items-center gap-4">
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            {strings.footerOpenMeteoLabel}
          </a>
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            {strings.footerOsmLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
