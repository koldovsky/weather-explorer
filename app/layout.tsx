import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { getRequestI18n } from "@/components/i18n/get-request-i18n";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weather Explorer — DOU Day 2026",
  description:
    "Weather forecast for short trips. No API keys, no trackers — built on Next.js 16 and Open-Meteo.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, strings } = await getRequestI18n();

  return (
    <html
      lang={locale}
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <I18nProvider locale={locale} strings={strings}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
