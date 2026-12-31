"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";

const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 1600;
const PAUSE_MS = 400;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function Typewriter({ words, playing }: { words: string[]; playing: boolean }) {
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => prefersReducedMotion(),
    () => false,
  );
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || !playing) return;

    const current = words[wordIndex];

    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), HOLD_MS);
      return () => clearTimeout(t);
    }

    if (deleting && text === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, PAUSE_MS);
      return () => clearTimeout(t);
    }

    const t = setTimeout(
      () =>
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
        ),
      deleting ? DELETE_MS : TYPE_MS,
    );
    return () => clearTimeout(t);
  }, [text, deleting, wordIndex, words, reduced, playing]);

  return (
    <span className="inline-flex items-baseline">
      <span>{reduced ? words[0] : text}</span>
      <span
        aria-hidden="true"
        className="animate-blink ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.06em] rounded-full bg-current motion-reduce:hidden"
      />
    </span>
  );
}
