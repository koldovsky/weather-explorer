import { weatherFromCode, type WeatherKind } from "@/lib/weather/icons";

export type ComfortInput = {
  tempMaxC: number;
  tempMinC: number;
  precipProbability: number; // 0..100
  windKmh: number;
  weatherCode: number;
};

export type ComfortBand = "good" | "ok" | "bad";

export type ComfortResult = {
  value: number; // 0..100, integer
  band: ComfortBand;
  rationale: string;
};

const WEIGHTS = { temp: 0.45, precip: 0.25, wind: 0.2, kind: 0.1 } as const;

const KIND_SCORE: Record<WeatherKind, number> = {
  clear: 100,
  "partly-cloudy": 85,
  cloudy: 70,
  fog: 55,
  drizzle: 55,
  rain: 35,
  snow: 30,
  thunder: 15,
};

const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));

function temperatureScore(c: number): number {
  // Piecewise comfort by °C — peak around 18-24°C, falls off at extremes.
  if (c >= 18 && c <= 24) return 100;
  if (c >= 15 && c < 18) return 90;
  if (c > 24 && c <= 28) return 85;
  if (c >= 10 && c < 15) return 70;
  if (c > 28 && c <= 32) return 65;
  if (c >= 5 && c < 10) return 45;
  if (c > 32 && c <= 36) return 35;
  if (c >= 0 && c < 5) return 25;
  if (c > 36) return 15;
  if (c >= -10 && c < 0) return 10;
  return 0;
}

function precipitationScore(probability: number): number {
  return clamp(100 - probability);
}

function windScore(kmh: number): number {
  if (kmh <= 15) return 100;
  if (kmh >= 50) return 0;
  return clamp(100 - ((kmh - 15) / 35) * 100);
}

function weatherKindScore(code: number): number {
  return KIND_SCORE[weatherFromCode(code).kind];
}

function bandOf(value: number): ComfortBand {
  if (value >= 70) return "good";
  if (value >= 40) return "ok";
  return "bad";
}

function rationaleOf(
  result: number,
  inputs: { temp: number; precip: number; wind: number; weather: number },
  raw: ComfortInput,
): string {
  // Determine which band drags the score most.
  const bands = [
    { name: "temp" as const, score: inputs.temp },
    { name: "precip" as const, score: inputs.precip },
    { name: "wind" as const, score: inputs.wind },
    { name: "weather" as const, score: inputs.weather },
  ].sort((a, b) => a.score - b.score);
  const worst = bands[0];

  if (result >= 70) {
    if (inputs.temp >= 80 && inputs.precip >= 80) return "Тепло і сухо";
    if (inputs.precip >= 80) return "Сухо й комфортно";
    if (inputs.temp >= 80) return "Приємна температура";
    return "Загалом комфортно";
  }

  if (result >= 40) {
    if (worst?.name === "wind") return "Загалом нормально, але вітряно";
    if (worst?.name === "precip") return "Можливі опади — варто взяти парасолю";
    if (worst?.name === "temp" && raw.tempMaxC < 12) return "Прохолодно, одягніться тепліше";
    if (worst?.name === "temp" && raw.tempMaxC > 30) return "Спекотно, шукайте затінок";
    return "Не ідеально, але можна";
  }

  if (worst?.name === "weather") return "Сильні опади або гроза";
  if (worst?.name === "precip") return "Дощить, краще перенести";
  if (worst?.name === "wind") return "Вітряно й некомфортно";
  if (raw.tempMaxC < 5) return "Холодно, прогулянка скоротиться";
  return "Дискомфортно для прогулянки";
}

export function comfortScore(input: ComfortInput): ComfortResult {
  const tempHigh = temperatureScore(input.tempMaxC);
  const tempLow = temperatureScore(input.tempMinC);
  const tempBand = clamp(0.7 * tempHigh + 0.3 * tempLow);
  const precipBand = precipitationScore(input.precipProbability);
  const windBand = windScore(input.windKmh);
  const weatherBand = weatherKindScore(input.weatherCode);

  const raw =
    WEIGHTS.temp * tempBand +
    WEIGHTS.precip * precipBand +
    WEIGHTS.wind * windBand +
    WEIGHTS.kind * weatherBand;
  const value = Math.round(clamp(raw));

  const rationale = rationaleOf(
    value,
    { temp: tempBand, precip: precipBand, wind: windBand, weather: weatherBand },
    input,
  );

  return { value, band: bandOf(value), rationale };
}
