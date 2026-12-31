"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

export function useHydrating() {
  return useSyncExternalStore(never, () => false, () => true);
}
