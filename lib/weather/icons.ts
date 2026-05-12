/**
 * Map Open-Meteo WMO weather codes to a UI label + emoji.
 * Pure: no React, no DOM. Safe to use server- or client-side.
 *
 * Reference: https://open-meteo.com/en/docs WMO Weather interpretation codes
 */

export type WeatherKind =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "thunder";

export type WeatherInfo = {
  kind: WeatherKind;
  label: string;
  icon: string;
};

const TABLE: Record<number, WeatherInfo> = {
  0: { kind: "clear", label: "Ясно", icon: "☀️" },
  1: { kind: "partly-cloudy", label: "Переважно ясно", icon: "🌤️" },
  2: { kind: "partly-cloudy", label: "Мінлива хмарність", icon: "⛅" },
  3: { kind: "cloudy", label: "Хмарно", icon: "☁️" },
  45: { kind: "fog", label: "Туман", icon: "🌫️" },
  48: { kind: "fog", label: "Туман з памороззю", icon: "🌫️" },
  51: { kind: "drizzle", label: "Легка мряка", icon: "🌦️" },
  53: { kind: "drizzle", label: "Мряка", icon: "🌦️" },
  55: { kind: "drizzle", label: "Сильна мряка", icon: "🌦️" },
  56: { kind: "drizzle", label: "Льодяна мряка", icon: "🌧️" },
  57: { kind: "drizzle", label: "Сильна льодяна мряка", icon: "🌧️" },
  61: { kind: "rain", label: "Невеликий дощ", icon: "🌦️" },
  63: { kind: "rain", label: "Дощ", icon: "🌧️" },
  65: { kind: "rain", label: "Сильний дощ", icon: "🌧️" },
  66: { kind: "rain", label: "Льодяний дощ", icon: "🌨️" },
  67: { kind: "rain", label: "Сильний льодяний дощ", icon: "🌨️" },
  71: { kind: "snow", label: "Невеликий сніг", icon: "🌨️" },
  73: { kind: "snow", label: "Сніг", icon: "❄️" },
  75: { kind: "snow", label: "Сильний сніг", icon: "❄️" },
  77: { kind: "snow", label: "Сніжна крупа", icon: "🌨️" },
  80: { kind: "rain", label: "Зливи", icon: "🌧️" },
  81: { kind: "rain", label: "Сильні зливи", icon: "🌧️" },
  82: { kind: "rain", label: "Шторм з зливою", icon: "⛈️" },
  85: { kind: "snow", label: "Сніжні зливи", icon: "🌨️" },
  86: { kind: "snow", label: "Сильні сніжні зливи", icon: "❄️" },
  95: { kind: "thunder", label: "Гроза", icon: "⛈️" },
  96: { kind: "thunder", label: "Гроза з градом", icon: "⛈️" },
  99: { kind: "thunder", label: "Сильна гроза з градом", icon: "⛈️" },
};

const FALLBACK: WeatherInfo = {
  kind: "cloudy",
  label: "Невідомо",
  icon: "🌥️",
};

export function weatherFromCode(code: number): WeatherInfo {
  return TABLE[code] ?? FALLBACK;
}
