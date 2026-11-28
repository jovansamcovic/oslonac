"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import { readStorageRaw, subscribeStorage, writeStorage } from "@/src/6-shared/lib/storage";

/**
 * Vrednost iz localStorage koja se osvežava u svim komponentama kada se promeni.
 * Na serveru (i pri prvom renderu) vraća `fallback`, pa nema hydration greške.
 */
export function useStoredValue<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(key),
    () => null,
  );

  const value = useMemo<T>(() => {
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
    // fallback je namerno van zavisnosti — treba da bude stabilna konstanta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw]);

  const setValue = useCallback((next: T | null) => writeStorage(key, next), [key]);

  return [value, setValue] as const;
}
