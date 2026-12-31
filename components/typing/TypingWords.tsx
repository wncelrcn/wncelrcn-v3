"use client";

import { memo, useLayoutEffect, useRef } from "react";
import type { Round } from "@/lib/typing/round";
import { cn } from "@/lib/utils";

const Word = memo(function Word({ word, entry, current }: { word: string; entry: string | undefined; current: boolean }) {
  const typed = entry ?? "";
  const abandoned = entry !== undefined && !current && entry !== word;

  return (
    <span
      data-current={current || undefined}
      className={cn("mr-[0.32em] inline-block", abandoned && "underline decoration-mistake decoration-2 underline-offset-[0.22em]")}
    >
      {Array.from(word + typed.slice(word.length), (letter, index) => (
        <span
          key={index}
          className={cn(
            index >= typed.length && "text-ink/50 dark:text-ink/60",
            index < typed.length && typed[index] !== word[index] && "text-mistake",
            index >= word.length && "opacity-60",
          )}
        >
          {letter}
        </span>
      ))}
    </span>
  );
});

export function TypingWords({ round }: { round: Round }) {
  const view = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLSpanElement>(null);
  const { words, typed, started } = round;
  const current = typed.length - 1;
  const letter = typed[current].length;

  useLayoutEffect(() => {
    const place = () => {
      const word = sheet.current?.querySelector<HTMLElement>("[data-current]");
      if (!word || !sheet.current || !caret.current) return;
      const letters = word.children as HTMLCollectionOf<HTMLElement>;
      const next = letters[letter];
      const last = letters[letters.length - 1];
      const x = next ? next.offsetLeft : last.offsetLeft + last.offsetWidth;
      const line = word.offsetHeight;
      caret.current.style.translate = `${x}px ${word.offsetTop}px`;
      sheet.current.style.translate = `0 ${-Math.max(0, word.offsetTop - line)}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    if (view.current) observer.observe(view.current);
    return () => observer.disconnect();
  }, [words, current, letter]);

  return (
    <div ref={view} aria-hidden className="h-[calc(var(--tick)*12)] overflow-hidden select-none">
      <div ref={sheet} className="relative transition-[translate] duration-200 ease-out motion-reduce:transition-none">
        <span
          ref={caret}
          className={cn(
            "absolute top-[0.22em] left-[-1px] h-[1.16em] w-[2px] bg-ink transition-[translate] duration-90 ease-out motion-reduce:transition-none",
            !started && "animate-blink motion-reduce:animate-none",
          )}
        />
        {words.map((word, index) => (
          <Word key={index} word={word} entry={typed[index]} current={index === current} />
        ))}
      </div>
    </div>
  );
}
