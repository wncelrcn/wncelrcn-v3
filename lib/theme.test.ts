import { describe, it, expect } from "vitest";
import { resolveTheme, themeScript } from "@/lib/theme";

describe("resolveTheme", () => {
  it("keeps a saved choice over the system preference", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("follows the system when nothing valid is saved", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
    expect(resolveTheme("blue", true)).toBe("dark");
    expect(resolveTheme("", false)).toBe("light");
  });
});

function runScript({
  saved = null,
  systemPrefersDark = false,
  storageThrows = false,
  matchMediaThrows = false,
}: {
  saved?: string | null;
  systemPrefersDark?: boolean;
  storageThrows?: boolean;
  matchMediaThrows?: boolean;
}) {
  const document = { documentElement: { dataset: {} as { theme?: string } } };
  const localStorage = {
    getItem: (key: string) => {
      if (storageThrows) throw new Error("denied");
      return key === "theme" ? saved : null;
    },
  };
  const matchMedia = (query: string) => {
    if (matchMediaThrows) throw new Error("unsupported");
    return { matches: systemPrefersDark && query === "(prefers-color-scheme: dark)" };
  };
  new Function("document", "localStorage", "matchMedia", themeScript)(
    document,
    localStorage,
    matchMedia,
  );
  return document.documentElement.dataset.theme;
}

describe("themeScript", () => {
  it("agrees with resolveTheme for every saved value and system preference", () => {
    for (const saved of [null, "light", "dark", "blue", ""]) {
      for (const systemPrefersDark of [true, false]) {
        expect(runScript({ saved, systemPrefersDark })).toBe(
          resolveTheme(saved, systemPrefersDark),
        );
      }
    }
  });

  it("follows the system when storage throws", () => {
    expect(runScript({ storageThrows: true, systemPrefersDark: true })).toBe("dark");
  });

  it("falls back to light when matchMedia throws", () => {
    expect(runScript({ matchMediaThrows: true })).toBe("light");
  });
});
