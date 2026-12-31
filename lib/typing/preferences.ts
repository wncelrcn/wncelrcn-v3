import { roundLengths, type RoundLength } from "@/lib/typing/round";
import { switches, type SwitchId } from "@/lib/typing/switch-sounds";

export interface Preferences {
  length: RoundLength;
  switchId: SwitchId;
  sound: boolean;
  best: Partial<Record<RoundLength, number>>;
}

const storageKey = "typing";

export const defaultPreferences: Preferences = { length: 30, switchId: "alpaca", sound: true, best: {} };

export function parsePreferences(saved: string | null): Preferences {
  let value: Partial<Record<keyof Preferences, unknown>> | null = null;
  try {
    value = JSON.parse(saved ?? "null");
  } catch {}
  if (typeof value !== "object" || value === null) return defaultPreferences;

  const best: Preferences["best"] = {};
  for (const length of roundLengths) {
    const wpm = (value.best as Record<number, unknown> | undefined)?.[length];
    if (typeof wpm === "number") best[length] = wpm;
  }
  return {
    length: roundLengths.find((length) => length === value.length) ?? defaultPreferences.length,
    switchId: switches.find(({ id }) => id === value.switchId)?.id ?? defaultPreferences.switchId,
    sound: typeof value.sound === "boolean" ? value.sound : defaultPreferences.sound,
    best,
  };
}

export function readPreferences(): Preferences {
  try {
    return parsePreferences(localStorage.getItem(storageKey));
  } catch {
    return defaultPreferences;
  }
}

export function savePreferences(preferences: Preferences) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(preferences));
  } catch {}
}
