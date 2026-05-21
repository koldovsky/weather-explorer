export type Locale = "en" | "uk";

export const SUPPORTED_LOCALES: readonly Locale[] = ["en", "uk"] as const;

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "uk";
}

function tagToLocale(tag: string): Locale | null {
  const primary = tag.split("-")[0]?.toLowerCase();
  if (primary === "en" || primary === "uk") {
    return primary;
  }
  return null;
}

export function parseAcceptLanguage(
  header: string | null | undefined,
): Locale | null {
  if (!header) {
    return null;
  }

  const entries = header
    .split(",")
    .map((part) => {
      const [tagPart, ...params] = part.trim().split(";");
      const tag = tagPart?.trim() ?? "";
      let q = 1;

      for (const param of params) {
        const [key, value] = param.trim().split("=");
        if (key === "q" && value) {
          const parsed = Number.parseFloat(value);
          if (Number.isFinite(parsed)) {
            q = parsed;
          }
        }
      }

      return { tag, q };
    })
    .filter((entry) => entry.tag.length > 0)
    .sort((left, right) => right.q - left.q);

  for (const { tag } of entries) {
    const locale = tagToLocale(tag);
    if (locale) {
      return locale;
    }
  }

  return null;
}

export function resolveLocale(input: {
  cookie?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  if (input.cookie && isLocale(input.cookie)) {
    return input.cookie;
  }

  const fromHeader = parseAcceptLanguage(input.acceptLanguage);
  if (fromHeader) {
    return fromHeader;
  }

  return DEFAULT_LOCALE;
}
