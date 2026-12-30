import { expect, it } from "vitest";
import { desktopLines, heroTokens } from "@/components/sections/hero/lockup";

it("splits the same tokens across the desktop lines", () => {
  expect(desktopLines.flat()).toEqual([...heroTokens]);
});
