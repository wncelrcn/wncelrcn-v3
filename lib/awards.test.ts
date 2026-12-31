import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { awards } from "@/lib/awards";

describe("awards", () => {
  it("lists awards from newest to oldest", () => {
    const months = awards.map((award) => Date.parse(`1 ${award.when}`));
    for (const month of months) expect(month).not.toBeNaN();
    expect(months).toEqual([...months].sort((a, b) => b - a));
  });

  it("gives every award a unique event name", () => {
    const events = awards.map((award) => award.event);
    expect(new Set(events).size).toBe(events.length);
  });

  it("shows at least one photo for every award", () => {
    for (const award of awards) expect(award.photos.length, award.event).toBeGreaterThan(0);
  });

  it("gives every photo a real file and alt text", () => {
    for (const photo of awards.flatMap((award) => award.photos)) {
      expect(existsSync(path.join(process.cwd(), "public", photo.src)), photo.src).toBe(true);
      expect(photo.alt.trim()).not.toBe("");
    }
  });
});
