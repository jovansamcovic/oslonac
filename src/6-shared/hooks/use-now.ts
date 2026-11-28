"use client";

import { useSyncExternalStore } from "react";

let cached: number | null = null;

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(() => {
    cached = Date.now();
    onChange();
  }, 60_000);
  return () => window.clearInterval(id);
};

const getSnapshot = () => {
  if (cached === null) cached = Date.now();
  return cached;
};

/**
 * Trenutno vreme (osvežava se svakog minuta). Na serveru i pri hidraciji vraća `null`,
 * pa relativna vremena („pre 5 min“) ne prave hydration grešku.
 */
export function useNow(): Date | null {
  const value = useSyncExternalStore(subscribe, getSnapshot, () => null);
  return value === null ? null : new Date(value);
}
