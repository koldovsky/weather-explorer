import { describe, expect, it } from "vitest";
import { parseCitiesParam } from "./parse-cities";

describe("parseCitiesParam", () => {
  it("parses 3 valid entries", () => {
    const result = parseCitiesParam(
      "50.45,30.52,Київ|49.84,24.02,Львів|46.48,30.73,Одеса",
    );
    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({ lat: 50.45, lon: 30.52, name: "Київ" });
    expect(result[2]?.name).toBe("Одеса");
  });

  it("caps at 3 entries", () => {
    const input = Array.from({ length: 5 }, (_, i) => `${i},${i},c${i}`).join("|");
    expect(parseCitiesParam(input)).toHaveLength(3);
  });

  it("drops malformed segments", () => {
    const result = parseCitiesParam("50.45,30.52,Київ|invalid|46.48,30.73,Одеса");
    expect(result).toHaveLength(2);
    expect(result.map((c) => c.name)).toEqual(["Київ", "Одеса"]);
  });

  it("returns empty array for empty / null input", () => {
    expect(parseCitiesParam("")).toEqual([]);
    expect(parseCitiesParam(undefined)).toEqual([]);
    expect(parseCitiesParam(null)).toEqual([]);
  });

  it("rejects out-of-range coordinates", () => {
    expect(parseCitiesParam("200,30,Foo")).toEqual([]);
    expect(parseCitiesParam("0,500,Bar")).toEqual([]);
  });
});
