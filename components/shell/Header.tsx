import { t } from "@/lib/i18n";

export function Header() {
  return (
    <header className="border-b border-hairline">
      <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="size-2 rounded-full bg-primary shadow-[0_0_12px_2px_color-mix(in_srgb,var(--primary),transparent_60%)]"
          />
          <span className="text-sm font-medium tracking-tight text-ink">
            {t.appName}
          </span>
        </div>
        <a
          href="https://github.com/koldovsky/2026-dou-day-workshop-project"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-ink-subtle hover:text-ink transition-colors"
        >
          {t.footerGithubLabel}
        </a>
      </div>
    </header>
  );
}
