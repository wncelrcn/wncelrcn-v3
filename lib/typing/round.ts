import { commonWords } from "@/lib/typing/words";

export const roundLengths = [15, 30, 60] as const;
export type RoundLength = (typeof roundLengths)[number];

const wordsPerSecond = 6;
const maxExtraLetters = 6;

export interface Round {
  words: string[];
  typed: string[];
  hits: number;
  misses: number;
  started: boolean;
  finished: boolean;
}

export interface Score {
  wpm: number;
  raw: number;
  accuracy: number;
}

export function dealRound(length: RoundLength, random: () => number = Math.random): Round {
  const words: string[] = [];
  while (words.length < length * wordsPerSecond) {
    const word = commonWords[Math.floor(random() * commonWords.length)];
    if (word !== words.at(-1)) words.push(word);
  }
  return { words, typed: [""], hits: 0, misses: 0, started: false, finished: false };
}

function currentWord({ words, typed }: Round) {
  return { word: words[typed.length - 1], entry: typed[typed.length - 1] };
}

function replaceEntry(round: Round, entry: string): string[] {
  return [...round.typed.slice(0, -1), entry];
}

export function isExpected(round: Round, key: string) {
  const { word, entry } = currentWord(round);
  return key === " " ? entry === word : word[entry.length] === key;
}

export function typeKey(round: Round, key: string): Round {
  if (round.finished) return round;
  const { word, entry } = currentWord(round);
  const expected = isExpected(round, key);
  const counted = {
    ...round,
    started: true,
    hits: round.hits + (expected ? 1 : 0),
    misses: round.misses + (expected ? 0 : 1),
  };

  if (key === " ") {
    if (!entry || round.typed.length === round.words.length) return round;
    return { ...counted, typed: [...round.typed, ""] };
  }
  if (entry.length >= word.length + maxExtraLetters) return round;
  return { ...counted, typed: replaceEntry(round, entry + key) };
}

export function erase(round: Round, wholeWord: boolean): Round {
  if (round.finished) return round;
  const { entry } = currentWord(round);
  if (entry) return { ...round, typed: replaceEntry(round, wholeWord ? "" : entry.slice(0, -1)) };

  const previous = round.typed.length - 2;
  if (previous < 0 || round.typed[previous] === round.words[previous]) return round;
  const typed = round.typed.slice(0, -1);
  return { ...round, typed: wholeWord ? [...typed.slice(0, -1), ""] : typed };
}

export function finish(round: Round): Round {
  return { ...round, finished: true };
}

export function scoreRound({ words, typed, hits, misses }: Round, length: RoundLength): Score {
  const last = typed.length - 1;
  const correct = typed.reduce((total, entry, index) => {
    if (index === last) return total + (words[index].startsWith(entry) ? entry.length : 0);
    return total + (entry === words[index] ? entry.length + 1 : 0);
  }, 0);
  const all = typed.join(" ").length;
  const perMinute = (letters: number) => Math.round((letters / 5) * (60 / length));
  const presses = hits + misses;
  return {
    wpm: perMinute(correct),
    raw: perMinute(all),
    accuracy: presses ? Math.round((hits / presses) * 100) : 0,
  };
}
