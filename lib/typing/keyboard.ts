export interface BoardKey {
  code: string;
  label: string;
}

interface BoardRow {
  indent: number;
  keys: BoardKey[];
}

const key = (code: string, label: string): BoardKey => ({ code, label });
const letters = (row: string) => Array.from(row, (letter) => key(`Key${letter.toUpperCase()}`, letter));

export const keyTicks = 3;
export const spaceBar = { indent: 9, ticks: 18 };

export const boardRows: BoardRow[] = [
  { indent: 0, keys: [...letters("qwertyuiop"), key("BracketLeft", "["), key("BracketRight", "]")] },
  { indent: 1, keys: [...letters("asdfghjkl"), key("Semicolon", ";"), key("Quote", "'")] },
  { indent: 3, keys: [...letters("zxcvbnm"), key("Comma", ","), key("Period", "."), key("Slash", "/")] },
];

export const boardTicks = boardRows[0].keys.length * keyTicks;

interface Place {
  row: number;
  side: number;
}

const places = new Map<string, Place>(
  boardRows.flatMap(({ indent, keys }, row) =>
    keys.map(({ code }, index): [string, Place] => [
      code,
      { row: row + 1, side: ((indent + (index + 0.5) * keyTicks) / boardTicks) * 2 - 1 },
    ]),
  ),
);

const edgeKeys: Record<string, Place> = {
  Tab: { row: 1, side: -1 },
  CapsLock: { row: 2, side: -1 },
  ShiftLeft: { row: 3, side: -1 },
  ShiftRight: { row: 3, side: 1 },
  Enter: { row: 2, side: 1 },
  Backspace: { row: 0, side: 1 },
};

export function placeOf(code: string): Place {
  return places.get(code) ?? edgeKeys[code] ?? { row: 0, side: 0 };
}
