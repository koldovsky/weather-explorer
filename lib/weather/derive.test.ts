import { describe, expect, it } from "vitest";
import { deriveCurrentEnvironment } from "./derive";

function dailyStub(weatherCode: number, sunriseHour: number, sunsetHour: number) {
  const day = "2026-05-12";
  return {
    time: [day],
    weather_code: [weatherCode],
    temperature_2m_max: [20],
    temperature_2m_min: [10],
    precipitation_probability_max: [10],
    wind_speed_10m_max: [10],
    sunrise: [`${day}T${String(sunriseHour).padStart(2, "0")}:00`],
    sunset: [`${day}T${String(sunsetHour).padStart(2, "0")}:00`],
  };
}

function hourlyStub(hours: Array<{ iso: string; code: number; temp: number }>) {
  return {
    time: hours.map((h) => h.iso),
    temperature_2m: hours.map((h) => h.temp),
    weather_code: hours.map((h) => h.code),
  };
}

describe("deriveCurrentEnvironment", () => {
  it("picks the kind nearest in time and respects daytime", () => {
    const daily = dailyStub(3, 5, 21);
    const hourly = hourlyStub([
      { iso: "2026-05-12T10:00", code: 0, temp: 18 },
      { iso: "2026-05-12T11:00", code: 0, temp: 19 },
      { iso: "2026-05-12T12:00", code: 0, temp: 20 },
    ]);
    const now = new Date("2026-05-12T11:30").getTime();
    const env = deriveCurrentEnvironment(daily, hourly, now);
    expect(env.kind).toBe("clear");
    expect(env.isNight).toBe(false);
  });

  it("returns isNight=true before sunrise", () => {
    const daily = dailyStub(0, 5, 21);
    const hourly = hourlyStub([
      { iso: "2026-05-12T03:00", code: 0, temp: 6 },
    ]);
    const now = new Date("2026-05-12T03:00").getTime();
    expect(deriveCurrentEnvironment(daily, hourly, now).isNight).toBe(true);
  });

  it("returns isNight=true after sunset", () => {
    const daily = dailyStub(0, 5, 21);
    const hourly = hourlyStub([
      { iso: "2026-05-12T22:00", code: 0, temp: 12 },
    ]);
    const now = new Date("2026-05-12T22:00").getTime();
    expect(deriveCurrentEnvironment(daily, hourly, now).isNight).toBe(true);
  });

  it("falls back to daily when hourly is empty", () => {
    const daily = dailyStub(63, 5, 21);
    const hourly = hourlyStub([]);
    const now = new Date("2026-05-12T14:00").getTime();
    const env = deriveCurrentEnvironment(daily, hourly, now);
    expect(env.kind).toBe("rain");
    expect(env.isNight).toBe(false);
  });

  it("uses fallback 18-06 window when sunrise/sunset missing", () => {
    const daily = {
      time: ["2026-05-12"],
      weather_code: [0],
      temperature_2m_max: [20],
      temperature_2m_min: [10],
      precipitation_probability_max: [10],
      wind_speed_10m_max: [10],
      sunrise: [],
      sunset: [],
    };
    const hourly = hourlyStub([{ iso: "2026-05-12T23:00", code: 0, temp: 10 }]);
    const now = new Date("2026-05-12T23:00").getTime();
    expect(deriveCurrentEnvironment(daily, hourly, now).isNight).toBe(true);
  });
});
