import { cookies, headers } from "next/headers";
import { getStrings, resolveLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import type { StringsTable } from "@/lib/i18n";

export async function getRequestI18n(): Promise<{
  locale: Locale;
  strings: StringsTable;
}> {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const locale = resolveLocale({
    cookie: cookieStore.get("locale")?.value ?? null,
    acceptLanguage: headerStore.get("accept-language"),
  });

  return {
    locale,
    strings: getStrings(locale),
  };
}
