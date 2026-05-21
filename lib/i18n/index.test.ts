import { describe, expect, it } from "vitest";
import { en } from "./en";
import { getStrings } from "./index";
import { uk } from "./uk";

describe("getStrings", () => {
  it("returns English strings for en", () => {
    expect(getStrings("en")).toEqual(en);
  });

  it("returns Ukrainian strings for uk", () => {
    expect(getStrings("uk")).toEqual(uk);
  });

  it("returns tables with identical key sets", () => {
    expect(Object.keys(getStrings("en")).sort()).toEqual(
      Object.keys(getStrings("uk")).sort(),
    );
  });
});
