import { useCallback, useEffect, useState } from "react";

const KEY = "i4f-lekce";

/** Hotové lekce. Zůstávají jen v prohlížeči, nikam se neposílají. */
export function useProgress() {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setDone(saved.filter((s) => typeof s === "string"));
    } catch {
      // Zakázané úložiště: lekce fungují dál, jen si nepamatují postup.
    }
  }, []);
  const finish = useCallback((slug: string) => {
    setDone((old) => {
      const next = old.includes(slug) ? old : [...old, slug];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // viz výše
      }
      return next;
    });
  }, []);
  return { done, finish };
}
