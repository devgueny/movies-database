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

export function useUserMovie(movieId: string) {
  const [user, authLoading] = useAuthState(auth);
  const ref = user ? doc(db, "users", user.uid, "movies", movieId) : null;
  const [snapshot, movieLoading, userMediaError] = useDocument(ref);

  const movie = snapshot?.exists()
    ? ({ id: snapshot.id, ...snapshot.data() } as UserMedia)
    : null;

  return {
    movie,
    userMediaLoading: authLoading || movieLoading,
    userMediaError,
    user,
  };
}
