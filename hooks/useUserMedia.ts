"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { useCollection, useDocument } from "react-firebase-hooks/firestore";
import { collection, doc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { UserMedia } from "@/types/user";

export function useUserMovies() {
  const [user, authLoading] = useAuthState(auth);

  const ref = user ? collection(db, "users", user.uid, "movies") : null;

  const [snapshot, moviesLoading, error] = useCollection(ref);

  const movies: UserMedia[] =
    snapshot?.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<UserMedia, "id">),
    })) ?? [];

  return {
    movies,
    loading: authLoading || moviesLoading,
    error,
    user,
  };
}

export function useUserStats() {
  const [user, authLoading] = useAuthState(auth);

  const ref = user ? doc(db, "users", user.uid, "stats", "main") : null;

  const [snapshot, loading, error] = useDocument(ref);

  const stats = snapshot?.exists() ? snapshot.data() : null;

  return {
    stats,
    loading: authLoading || loading,
    error,
    user,
  };
}

export function useUserMedia(mediaId: string) {
  const [user, authLoading] = useAuthState(auth);
  const ref = user ? doc(db, "users", user.uid, "media", mediaId) : null;
  const [snapshot, mediaLoading, userMediaError] = useDocument(ref);

  const media = snapshot?.exists()
    ? ({ id: snapshot.id, ...snapshot.data() } as UserMedia)
    : null;

  return {
    media,
    userMediaLoading: authLoading || mediaLoading,
    userMediaError,
    user,
  };
}
