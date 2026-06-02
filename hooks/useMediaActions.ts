"use client";

import { auth } from "@/lib/firebase";
import {
  addMovieToList,
  rateMovie,
  removeMovie,
  toggleWatched,
} from "@/lib/user/mutations";
import { AddMediaInput } from "@/types/user";
import { useState, useCallback } from "react";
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
    addMovie: (movie: AddMediaInput) =>
      run((uid) => addMovieToList(uid, movie)),
    markWatched: (movieId: string, watched: boolean) =>
      run((uid) => toggleWatched(uid, movieId, watched)),
    rateMovie: (movieId: string, rating: number) =>
      run((uid) => rateMovie(uid, movieId, rating)),
    removeMovie: (movieId: string) => run((uid) => removeMovie(uid, movieId)),
  };
}
