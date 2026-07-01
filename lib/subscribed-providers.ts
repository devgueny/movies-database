"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "subscribed-watch-providers";

function readStoredIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as number[]) : [];
  } catch {
    return [];
  }
}

/**
 * Persists the provider IDs the user says they're subscribed to in
 * localStorage. `hydrated` flips to true after the first client render so
 * you can avoid a server/client mismatch flash if you render anything
 * conditionally on subscribedIds.
 */
export function useSubscribedProviders() {
  const [subscribedIds, setSubscribedIds] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSubscribedIds(readStoredIds());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: number[]) => {
    setSubscribedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // localStorage unavailable (private mode, etc.) — state still works for this session
    }
  }, []);

  const toggle = useCallback(
    (providerId: number) => {
      persist(
        subscribedIds.includes(providerId)
          ? subscribedIds.filter((id) => id !== providerId)
          : [...subscribedIds, providerId],
      );
    },
    [subscribedIds, persist],
  );

  return { subscribedIds, hydrated, toggle, setSubscribedIds: persist };
}
