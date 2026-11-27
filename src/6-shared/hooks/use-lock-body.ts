"use client";

import { useEffect } from "react";

/** Zaključava skrol stranice i zatvara na Escape dok je overlay otvoren. */
export function useLockBody(active: boolean, onEscape?: () => void) {
  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape?.();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, onEscape]);
}
