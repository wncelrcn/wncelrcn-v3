import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { awards } from "@/lib/awards";

describe("awards", () => {
  it("lists every award from newest to oldest", () => {
    expect(awards.map((award) => [award.when, award.event, award.place])).toEqual([
      ["Dec 2026", "Mapúa Malayan Colleges Laguna", "Summa Cum Laude"],
      ["Jul 2026", "ASEAN AI Hackathon", "Top 16 Finalist"],
      ["Dec 2025", "Ship or Be Shipped Hackathon", "Bounty Winner"],
      ["Oct 2025", "Byte Forward Hackathon", "South Luzon Champion, National Top 6"],
      ["Mar 2025", "UPLB Warframes: Web Design Competition", "3rd Place"],
      ["Nov 2024", "CodeChum National Programming Challenge", "5th Place, Group Stage 3"],
    ]);
  });

  it("has no placeholder text left", () => {
    expect(JSON.stringify(awards)).not.toMatch(/Month 20|Award Name|One sentence on/);
  });

  it("gives every award a unique id", () => {
    const ids = awards.map((award) => award.id);
    expect(new Set(ids).size).toBe(ids.length);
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
