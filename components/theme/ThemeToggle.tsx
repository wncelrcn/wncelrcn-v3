"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { resolveTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function serverTheme(): Theme {
  return "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

function savedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function sheetEdge(x: number, width: number, height: number) {
  const lean = height / 3;
  const far = width + height;
  return `polygon(${x}px 0px, ${far}px 0px, ${far}px ${height}px, ${x + lean}px ${height}px)`;
}

async function sweepTo(theme: Theme) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    applyTheme(theme);
    return;
  }

  const transition = document.startViewTransition(() => applyTheme(theme));
  try {
    await transition.ready;
  } catch {
    return;
  }

  const { innerWidth, innerHeight } = window;
  document.documentElement.animate(
    {
      clipPath: [
        sheetEdge(innerWidth, innerWidth, innerHeight),
        sheetEdge(-innerHeight / 3, innerWidth, innerHeight),
      ],
    },
    {
      duration: 950,
      easing: "cubic-bezier(0.65, 0, 0.2, 1)",
      fill: "both",
      pseudoElement: "::view-transition-new(root)",
    },
  );
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => applyTheme(resolveTheme(savedTheme(), system.matches));
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
    sweepTo(next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark mode"
      aria-checked={theme === "dark"}
      onClick={toggle}
      className="flex h-full w-[calc(var(--cell)*2)] shrink-0 cursor-pointer items-center justify-center text-ink shadow-[inset_1px_0_0_var(--guide)] hover:bg-ink hover:text-page md:w-cell"
    >
      <Moon aria-hidden="true" className="size-6 dark:hidden" strokeWidth={1.5} />
      <Sun aria-hidden="true" className="hidden size-6 dark:block" strokeWidth={1.5} />
    </button>
  );
}
