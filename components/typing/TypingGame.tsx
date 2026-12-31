"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import { KeyBoard, type KeyState } from "@/components/typing/KeyBoard";
import { OptionGroup } from "@/components/typing/OptionGroup";
import { RoundResult } from "@/components/typing/RoundResult";
import { TypingWords } from "@/components/typing/TypingWords";
import { readPreferences, savePreferences, type Preferences } from "@/lib/typing/preferences";
import { dealRound, erase, finish, isExpected, roundLengths, scoreRound, typeKey, type RoundLength } from "@/lib/typing/round";
import { createSwitchSounds, switches, type SwitchSounds } from "@/lib/typing/switch-sounds";
import { cn } from "@/lib/utils";

const lengthOptions = roundLengths.map((length) => ({ value: length, name: `${length}s` }));
const switchOptions = switches.map(({ id, name }) => ({ value: id, name }));
const noKeys: ReadonlyMap<string, KeyState> = new Map();

export function TypingGame() {
  const input = useRef<HTMLInputElement>(null);
  const sounds = useRef<SwitchSounds>(null);
  const [preferences, setPreferences] = useState(readPreferences);
  const [round, setRound] = useState(() => dealRound(preferences.length));
  const [left, setLeft] = useState<number>(preferences.length);
  const [record, setRecord] = useState(false);
  const [pressed, setPressed] = useState(noKeys);
  const [quiet, setQuiet] = useState(false);
  const { length, switchId, sound, best } = preferences;
  const { started, finished } = round;
  const score = finished ? scoreRound(round, length) : null;

  useEffect(() => {
    const board = createSwitchSounds();
    sounds.current = board;
    input.current?.focus({ preventScroll: true });
    return () => {
      sounds.current = null;
      board.close();
    };
  }, []);

  useEffect(() => {
    void sounds.current?.choose(switchId);
  }, [switchId]);

  useEffect(() => savePreferences(preferences), [preferences]);

  useEffect(() => {
    if (!started || finished) return;
    const startedAt = performance.now();
    const tick = setInterval(() => {
      const remaining = length - (performance.now() - startedAt) / 1000;
      setLeft(Math.max(0, Math.ceil(remaining)));
      if (remaining <= 0) setRound(finish);
    }, 100);
    return () => clearInterval(tick);
  }, [started, finished, length]);

  const wpm = score?.wpm;
  if (wpm !== undefined && wpm > (best[length] ?? 0)) {
    setRecord(true);
    setPreferences({ ...preferences, best: { ...best, [length]: wpm } });
  }

  const change = (next: Partial<Preferences>) => {
    setPreferences((current) => ({ ...current, ...next }));
    input.current?.focus({ preventScroll: true });
  };

  const restart = (nextLength: RoundLength = length) => {
    setRound(dealRound(nextLength));
    setLeft(nextLength);
    setRecord(false);
    setQuiet(false);
    input.current?.focus({ preventScroll: true });
  };

  const chooseLength = (value: RoundLength) => {
    change({ length: value });
    restart(value);
  };

  const press = useEffectEvent((event: KeyboardEvent) => {
    const { code, key, repeat, ctrlKey, metaKey, altKey, target } = event;
    const onControl = target instanceof Element && target.closest("a, button") !== null;
    const shortcut = ctrlKey || metaKey;
    const types = !shortcut && key.length === 1 && (key !== " " || !onControl);
    const wrong = types && !finished && !isExpected(round, key);

    if (!repeat) {
      if (sound) sounds.current?.play(code, "press");
      setPressed((keys) => new Map(keys).set(code, wrong ? "wrong" : "down"));
    }
    if (types) {
      event.preventDefault();
      if (onControl) input.current?.focus({ preventScroll: true });
      if (repeat) return;
      setQuiet(true);
      setRound((current) => typeKey(current, key));
    }
    if (key === "Backspace" && !onControl) {
      event.preventDefault();
      setRound((current) => erase(current, shortcut || altKey));
    }
  });

  const release = useEffectEvent(({ code, key }: KeyboardEvent) => {
    if (sound && pressed.has(code)) sounds.current?.play(code, "release");
    setPressed((keys) => {
      if (key === "Meta") return noKeys;
      const next = new Map(keys);
      next.delete(code);
      return next;
    });
  });

  useEffect(() => {
    const letGo = () => setPressed(noKeys);
    const wake = () => setQuiet(false);
    const onPress = (event: KeyboardEvent) => press(event);
    const onRelease = (event: KeyboardEvent) => release(event);
    window.addEventListener("keydown", onPress);
    window.addEventListener("keyup", onRelease);
    window.addEventListener("blur", letGo);
    window.addEventListener("pointermove", wake);
    return () => {
      window.removeEventListener("keydown", onPress);
      window.removeEventListener("keyup", onRelease);
      window.removeEventListener("blur", letGo);
      window.removeEventListener("pointermove", wake);
    };
  }, []);

  const aside = cn(
    "transition-opacity duration-250 ease-out focus-within:opacity-100 motion-reduce:transition-none",
    quiet && started && !finished && "opacity-0",
  );

  return (
    <div className="mx-auto w-[calc(var(--cell)*13)] pt-(--gap)">
      <div className={cn("flex h-[calc(var(--tick)*3)] items-center justify-between text-lead", aside)}>
        <OptionGroup label="Time" options={lengthOptions} selected={length} onSelect={chooseLength} />
        <div className="flex h-full items-center">
          <OptionGroup label="Switch" options={switchOptions} selected={switchId} onSelect={(value) => change({ switchId: value, sound: true })} />
          <button
            type="button"
            aria-label="Key sounds"
            aria-pressed={sound}
            title={sound ? "Turn the key sounds off" : "Turn the key sounds on"}
            onClick={() => change({ sound: !sound })}
            className="ml-2 flex h-full cursor-pointer items-center pl-3 text-ink/60 transition-colors hover:text-ink dark:text-ink/80"
          >
            {sound ? <Volume2 className="size-5" strokeWidth={1.5} aria-hidden /> : <VolumeX className="size-5" strokeWidth={1.5} aria-hidden />}
          </button>
        </div>
      </div>

      <input
        ref={input}
        readOnly
        value=""
        aria-label={`Type these words: ${round.words.slice(0, 20).join(" ")}`}
        className="sr-only"
      />

      <div className="mt-(--gap) h-[calc(var(--tick)*16)] text-[length:calc(var(--cell)*0.5)] leading-[calc(var(--tick)*4)]">
        {score ? (
          <RoundResult score={score} best={best[length] ?? score.wpm} record={record} />
        ) : (
          <>
            <p className="h-[calc(var(--tick)*4)] leading-[calc(var(--tick)*3)] font-medium tabular-nums">{left}</p>
            <TypingWords round={round} />
          </>
        )}
      </div>

      <div className="mt-(--gap) ml-[calc(var(--tick)*15)] flex w-fit flex-col items-center">
        <KeyBoard pressed={pressed} spaceLabel={switches.find(({ id }) => id === switchId)?.name.toLowerCase() ?? ""} />
        <div className={cn("mt-[calc(var(--tick)*2)]", aside)}>
          <button
            type="button"
            aria-label="Restart"
            onClick={() => restart()}
            className="flex h-[calc(var(--tick)*3)] cursor-pointer items-center gap-2.5 px-4 text-lead text-ink/60 transition-colors hover:text-ink focus-visible:text-ink dark:text-ink/80"
          >
            <RotateCcw className="size-5" strokeWidth={1.5} aria-hidden />
            tab + enter
          </button>
        </div>
      </div>
    </div>
  );
}
