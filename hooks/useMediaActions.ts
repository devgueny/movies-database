"use client";

import { auth } from "@/lib/firebase";
import {
  addMediaToList,
  createList,
  deleteList,
  removeMedia,
  removeMediaFromList,
  saveMediaDetails,
  toggleWatched,
  updateList,
  type ToggleWatchedMeta,
} from "@/lib/user/mutations";
import type { MediaIdentity } from "@/types/user";
import { useCallback, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";

export function useMediaActions() {
  const [user] = useAuthState(auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const run = useCallback(
    async <T>(fn: (uid: string) => Promise<T>): Promise<T | undefined> => {
      if (!user) return undefined;
      setLoading(true);
      setError(null);
      try {
        return await fn(user.uid);
      } catch (e) {
        setError(e as Error);
        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [user],
  );

  return {
    loading,
    error,
    // Media — now identified by { tmdbId, mediaType } instead of a bare id,
    // since TMDB movie/tv ids can collide with each other.
    markWatched: (meta: ToggleWatchedMeta, watched: boolean) =>
      run((uid) => toggleWatched(uid, meta, watched)),
    saveDetails: (
      identity: MediaIdentity,
      details: {
        rating?: number | null;
        emoji?: string | null;
        notes?: string | null;
      },
    ) => run((uid) => saveMediaDetails(uid, identity, details)),
    removeMedia: (identity: MediaIdentity) =>
      run((uid) => removeMedia(uid, identity)),
    // Lists
    createList: (name: string, description?: string) =>
      run((uid) => createList(uid, name, description)),
    updateList: (
      listId: string,
      fields: { name?: string; description?: string },
    ) => run((uid) => updateList(uid, listId, fields)),
    deleteList: (listId: string) => run((uid) => deleteList(uid, listId)),
    addToList: (
      listId: string,
      mediaId: string,
      meta: {
        title: string;
        posterPath: string | null;
        mediaType: "movie" | "tv";
      },
    ) => run((uid) => addMediaToList(uid, listId, mediaId, meta)),
    removeFromList: (listId: string, mediaId: string) =>
      run((uid) => removeMediaFromList(uid, listId, mediaId)),
  };
}
