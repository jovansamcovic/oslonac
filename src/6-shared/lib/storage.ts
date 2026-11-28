/**
 * Mali omotač oko localStorage za demo stanje (aktivan zahtev, vaučeri, prijave).
 * Kad BE bude gotov: ovo zamenjuju API pozivi, a komponente ostaju iste.
 */
const PREFIX = "oslonac:";
const listeners = new Set<() => void>();

const isBrowser = () => typeof window !== "undefined";

export function readStorageRaw(key: string): string | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function readStorage<T>(key: string, fallback: T): T {
  const raw = readStorageRaw(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T | null) {
  if (!isBrowser()) return;
  try {
    if (value === null) window.localStorage.removeItem(PREFIX + key);
    else window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // privatni režim / pun storage — demo nastavlja bez čuvanja
  }
  listeners.forEach((listener) => listener());
}

export function subscribeStorage(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key.startsWith(PREFIX)) listener();
  };
  if (isBrowser()) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (isBrowser()) window.removeEventListener("storage", onStorage);
  };
}
