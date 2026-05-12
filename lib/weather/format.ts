/**
 * Pure formatters: temperature, weekday, time. UK locale defaults.
 * No React, no DOM, no Next.
 */

const WEEKDAY_FORMATTER = new Intl.DateTimeFormat("uk-UA", { weekday: "short" });
const TIME_FORMATTER = new Intl.DateTimeFormat("uk-UA", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function formatTemperature(value: number): string {
  return `${Math.round(value)}°`;
}

export function formatWeekday(isoDate: string): string {
  const date = new Date(isoDate);
  const label = WEEKDAY_FORMATTER.format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatTime(iso: string): string {
  return TIME_FORMATTER.format(new Date(iso));
}

export function formatWindKmh(value: number): string {
  return `${Math.round(value)} км/год`;
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}
