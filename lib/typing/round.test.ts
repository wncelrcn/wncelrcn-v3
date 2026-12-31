import { describe, expect, it } from "vitest";
import { dealRound, erase, finish, isExpected, scoreRound, typeKey, type Round } from "@/lib/typing/round";

const start = (...words: string[]): Round => ({ ...dealRound(15), words });
const type = (round: Round, text: string) => Array.from(text).reduce(typeKey, round);

describe("dealRound", () => {
  it("deals enough words for a very fast typist and never repeats a word twice in a row", () => {
    const { words } = dealRound(60);
    expect(words).toHaveLength(360);
    expect(words.some((word, index) => word === words[index - 1])).toBe(false);
  });
});

describe("typeKey", () => {
  it("starts the round on the first letter and moves on after a space", () => {
    const round = type(start("day", "way"), "day w");
    expect(round.started).toBe(true);
    expect(round.typed).toEqual(["day", "w"]);
    expect(round).toMatchObject({ hits: 5, misses: 0 });
  });

  it("counts wrong letters, extra letters and an early space as misses", () => {
    expect(type(start("day", "way"), "dxyz ").misses).toBe(3);
    expect(type(start("day", "way"), "da ").misses).toBe(1);
  });

  it("ignores a space before the word has a letter and stops after six extra letters", () => {
    expect(type(start("day", "way"), " ").started).toBe(false);
    expect(type(start("a", "way"), "abcdefghijk").typed).toEqual(["abcdefg"]);
  });

  it("knows which key comes next", () => {
    const round = type(start("day", "way"), "day");
    expect(isExpected(round, " ")).toBe(true);
    expect(isExpected(round, "s")).toBe(false);
  });

  it("does nothing after the round is finished", () => {
    const round = finish(type(start("day"), "da"));
    expect(typeKey(round, "y")).toBe(round);
  });
});

describe("erase", () => {
  it("removes one letter or the whole word", () => {
    expect(erase(type(start("day"), "da"), false).typed).toEqual(["d"]);
    expect(erase(type(start("day"), "da"), true).typed).toEqual([""]);
  });

  it("goes back only to a word that has a mistake", () => {
    expect(erase(type(start("day", "way"), "dax "), false).typed).toEqual(["dax"]);
    expect(erase(type(start("day", "way"), "dax "), true).typed).toEqual([""]);
    expect(erase(type(start("day", "way"), "day "), false).typed).toEqual(["day", ""]);
  });
});

describe("scoreRound", () => {
  it("counts only correct words, with the correct part of the last word", () => {
    const round = type(start("great", "ideas", "ship"), "great idexs sh");
    expect(scoreRound(round, 15)).toEqual({ wpm: 6, raw: 11, accuracy: 86 });
  });

  it("gives zero for a round without letters", () => {
    expect(scoreRound(start("day"), 30)).toEqual({ wpm: 0, raw: 0, accuracy: 0 });
  });
});
