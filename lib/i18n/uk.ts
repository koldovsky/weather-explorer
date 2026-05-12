export type StringsTable = {
  appName: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchLoading: string;
  searchError: string;
  searchListboxLabel: string;
  footerCredits: string;
  footerOpenMeteoLabel: string;
  footerOsmLabel: string;
  footerGithubLabel: string;
};

export const uk: StringsTable = {
  appName: "Weather Explorer",
  heroTitle: "Прогноз погоди для подорожей",
  heroSubtitle: "Введіть місто — побачите 7 днів уперед без зайвих кліків.",
  searchPlaceholder: "Місто або населений пункт",
  searchEmpty: "Нічого не знайдено",
  searchLoading: "Шукаю…",
  searchError: "Помилка мережі",
  searchListboxLabel: "Знайдені міста",
  footerCredits: "Дані: Open-Meteo · Мапа: © OpenStreetMap contributors",
  footerOpenMeteoLabel: "Open-Meteo",
  footerOsmLabel: "OpenStreetMap",
  footerGithubLabel: "GitHub",
};
