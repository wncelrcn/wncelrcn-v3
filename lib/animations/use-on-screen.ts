"use client";

import { useEffect, useState, type RefObject } from "react";
import { observeOnScreen } from "@/lib/animations/when-visible";

export function useOnScreen(ref: RefObject<Element | null>) {
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    if (ref.current) return observeOnScreen(ref.current, setOnScreen);
  }, [ref]);

  return onScreen;
}
