import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  parseAcceptLanguage,
  resolveLocale,
} from "./locale";

describe("parseAcceptLanguage", () => {
  it("returns the highest-quality supported locale", () => {
    expect(parseAcceptLanguage("uk-UA,uk;q=0.9,en;q=0.5")).toBe("uk");
    expect(parseAcceptLanguage("en-US,en;q=0.9,uk;q=0.5")).toBe("en");
  });

  it("returns null for unsupported languages", () => {
    expect(parseAcceptLanguage("de,fr;q=0.8")).toBeNull();
  });

  it("returns null for empty input", () => {
    expect(parseAcceptLanguage(undefined)).toBeNull();
    expect(parseAcceptLanguage("")).toBeNull();
  });
});

describe("resolveLocale", () => {
  it("prefers the cookie over Accept-Language", () => {
    expect(
      resolveLocale({
        cookie: "uk",
        acceptLanguage: "en-US,en;q=0.9",
      }),
    ).toBe("uk");
  });

  it("uses Accept-Language when the cookie is absent", () => {
    expect(
      resolveLocale({
        acceptLanguage: "uk-UA,uk;q=0.9,en;q=0.5",
      }),
    ).toBe("uk");
  });

  it("falls back to the default for invalid cookie values", () => {
    expect(resolveLocale({ cookie: "de" })).toBe(DEFAULT_LOCALE);
  });

  it("falls back to the default when no signals are present", () => {
    expect(resolveLocale({})).toBe(DEFAULT_LOCALE);
  });
});
