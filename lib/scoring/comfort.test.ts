import { describe, expect, it } from "vitest";
import { comfortScore } from "./comfort";

describe("comfortScore", () => {
  it("rates a warm sunny day as good", () => {
    const result = comfortScore({
      tempMaxC: 22,
      tempMinC: 14,
      precipProbability: 5,
      windKmh: 8,
      weatherCode: 0,
    });
    expect(result.value).toBeGreaterThanOrEqual(80);
    expect(result.band).toBe("good");
    expect(result.rationale.length).toBeLessThanOrEqual(80);
  });

  it("rates a cold rainy day as bad", () => {
    const result = comfortScore({
      tempMaxC: 4,
      tempMinC: -2,
      precipProbability: 90,
      windKmh: 28,
      weatherCode: 63,
    });
    expect(result.value).toBeLessThanOrEqual(30);
    expect(result.band).toBe("bad");
    expect(result.rationale.length).toBeLessThanOrEqual(80);
  });

  it("rates a borderline windy day as ok", () => {
    const result = comfortScore({
      tempMaxC: 19,
      tempMinC: 9,
      precipProbability: 35,
      windKmh: 35,
      weatherCode: 2,
    });
    expect(result.value).toBeGreaterThanOrEqual(40);
    expect(result.value).toBeLessThan(80);
    expect(result.band === "ok" || result.band === "good").toBe(true);
  });

  it("clamps score to [0, 100] for extreme inputs", () => {
    const extreme = comfortScore({
      tempMaxC: 50,
      tempMinC: -40,
      precipProbability: 100,
      windKmh: 200,
      weatherCode: 99,
    });
    expect(extreme.value).toBeGreaterThanOrEqual(0);
    expect(extreme.value).toBeLessThanOrEqual(100);
  });

  it("emits a non-empty rationale shorter than 80 chars for many inputs", () => {
    const samples: Array<Parameters<typeof comfortScore>[0]> = [
      { tempMaxC: 0, tempMinC: -10, precipProbability: 50, windKmh: 10, weatherCode: 71 },
      { tempMaxC: 35, tempMinC: 22, precipProbability: 10, windKmh: 5, weatherCode: 0 },
      { tempMaxC: 25, tempMinC: 18, precipProbability: 60, windKmh: 18, weatherCode: 61 },
      { tempMaxC: 12, tempMinC: 6, precipProbability: 0, windKmh: 60, weatherCode: 3 },
    ];
    for (const input of samples) {
      const { rationale, value } = comfortScore(input);
      expect(rationale.length).toBeGreaterThan(0);
      expect(rationale.length).toBeLessThanOrEqual(80);
      expect(Number.isInteger(value)).toBe(true);
    }
  });
});
