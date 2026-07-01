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
} from "@/lib/user/mutations";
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
    // Media
    markWatched: (mediaId: string, watched: boolean) =>
      run((uid) => toggleWatched(uid, mediaId, watched)),
    saveDetails: (
      mediaId: string,
      details: {
        rating?: number | null;
        emoji?: string | null;
        notes?: string | null;
      },
    ) => run((uid) => saveMediaDetails(uid, mediaId, details)),
    removeMedia: (mediaId: string) => run((uid) => removeMedia(uid, mediaId)),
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
