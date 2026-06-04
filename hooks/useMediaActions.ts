"use client";

import { auth } from "@/lib/firebase";
import {
  addMediaToList,
  rateMovie,
  removeMovie,
  toggleWatched,
} from "@/lib/user/mutations";
import { useCallback, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";

export function useMovieActions() {
  const [user] = useAuthState(auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Generic wrapper so each action doesn't repeat try/catch boilerplate
  const run = useCallback(
    async (fn: (uid: string) => Promise<void>) => {
      if (!user) return;
      setLoading(true);
      setError(null);
      try {
        await fn(user.uid);
      } catch (e) {
        setError(e as Error);
      } finally {
        setLoading(false);
      }
    },
    [user],
  );

  return {
    loading,
    error,
    addMediaToList: (listId: string, mediaId: string) =>
      run((uid) => addMediaToList(listId, mediaId, uid)),
    markWatched: (mediaId: string, watched: boolean) =>
      run((uid) => toggleWatched(uid, mediaId, watched)),
    rateMedia: (mediaId: string, rating: number) =>
      run((uid) => rateMovie(uid, mediaId, rating)),
    removeMedia: (mediaId: string) => run((uid) => removeMovie(uid, mediaId)),
  };
}
