"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { Locale, StringsTable } from "@/lib/i18n";

const LocaleContext = createContext<Locale | null>(null);
const StringsContext = createContext<StringsTable | null>(null);

type I18nProviderProps = {
  locale: Locale;
  strings: StringsTable;
  children: ReactNode;
};

export function I18nProvider({
  locale,
  strings,
  children,
}: I18nProviderProps): React.JSX.Element {
  return (
    <LocaleContext.Provider value={locale}>
      <StringsContext.Provider value={strings}>{children}</StringsContext.Provider>
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  const locale = useContext(LocaleContext);
  if (locale === null) {
    throw new Error("useLocale must be used within I18nProvider");
  }
  return locale;
}

export function useStrings(): StringsTable {
  const strings = useContext(StringsContext);
  if (strings === null) {
    throw new Error("useStrings must be used within I18nProvider");
  }
  return strings;
}
