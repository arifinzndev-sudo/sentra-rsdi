import { useCallback, useEffect, useState, type SetStateAction } from "react";

/** State simulasi bersama antar halaman, tersimpan hanya pada browser ini. */
export function useOperationalDemo<T>(key: string, initialValue: T) {
  const [value, setValue] = useState(initialValue);
  const storageKey = `sentra-operasional-demo-v1:${key}`;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) setValue(JSON.parse(saved) as T);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, [storageKey]);

  const update = useCallback(
    (next: SetStateAction<T>) => {
      setValue((previous) => {
        const resolved = typeof next === "function" ? (next as (current: T) => T)(previous) : next;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(resolved));
        } catch {
          // State tetap dapat digunakan hingga halaman ditutup bila penyimpanan browser penuh.
        }
        return resolved;
      });
    },
    [storageKey],
  );

  return [value, update] as const;
}