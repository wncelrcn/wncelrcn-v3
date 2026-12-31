import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { boardRows, boardTicks, keyTicks, placeOf } from "@/lib/typing/keyboard";
import { defaultPreferences, parsePreferences } from "@/lib/typing/preferences";
import { clipOf, switches } from "@/lib/typing/switch-sounds";
import { commonWords } from "@/lib/typing/words";

describe("boardRows", () => {
  it("has one key for every letter and stays inside the board", () => {
    const codes = boardRows.flatMap(({ keys }) => keys.map(({ code }) => code));
    expect(new Set(codes).size).toBe(codes.length);
    for (const letter of new Set(commonWords.join(""))) expect(codes).toContain(`Key${letter.toUpperCase()}`);
    for (const { indent, keys } of boardRows) expect(indent + keys.length * keyTicks).toBeLessThanOrEqual(boardTicks);
  });
});

describe("switch sounds", () => {
  it("has a recording for every switch", () => {
    for (const { id } of switches) expect(existsSync(`public/sounds/${id}.flac`)).toBe(true);
  });

  it("puts left keys left and right keys right", () => {
    expect(placeOf("KeyA").side).toBeLessThan(-0.5);
    expect(placeOf("Enter").side).toBeGreaterThan(0.5);
    expect(placeOf("F13")).toEqual({ row: 0, side: 0 });
  });

  it("uses a different clip for the big keys and for the release", () => {
    const clips = ["KeyQ", "Space", "Enter", "Backspace"].flatMap((code) => [clipOf(code, "press"), clipOf(code, "release")]);
    expect(new Set(clips).size).toBe(8);
    expect(clipOf("ShiftLeft", "press")).toBe(3);
  });
});

describe("parsePreferences", () => {
  it("falls back when nothing useful is saved", () => {
    for (const saved of [null, "{", "3", '{"length":7,"switchId":"box-navy","sound":"yes","best":{"30":"fast"}}']) {
      expect(parsePreferences(saved)).toEqual(defaultPreferences);
    }
  });

  it("keeps saved values", () => {
    const saved = { length: 60, switchId: "tealios", sound: false, best: { 60: 91 } };
    expect(parsePreferences(JSON.stringify(saved))).toEqual(saved);
  });
});
