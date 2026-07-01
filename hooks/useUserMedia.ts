"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { useCollection, useDocument } from "react-firebase-hooks/firestore";
import { collection, doc, orderBy, query } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import type {
  UserList,
  UserListMedia,
  UserMedia,
  UserStats,
} from "@/types/user";

// ---------------------------------------------------------------------------
// Individual media tracking
// ---------------------------------------------------------------------------

/** All media the user has interacted with (watched, rated, etc.) */
export function useUserMedia() {
  const [user, authLoading] = useAuthState(auth);
  // Fixed: was "movies", must match the "media" collection mutations write to
  const ref = user ? collection(db, "users", user.uid, "media") : null;
  const [snapshot, loading, error] = useCollection(ref);

  const media: UserMedia[] =
    snapshot?.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<UserMedia, "id">),
    })) ?? [];

  return { media, loading: authLoading || loading, error, user };
}

/** Single media document — useful on a detail page. */
export function useMediaItem(mediaId: string) {
  const [user, authLoading] = useAuthState(auth);
  const ref = user ? doc(db, "users", user.uid, "media", mediaId) : null;
  const [snapshot, loading, error] = useDocument(ref);

  const media = snapshot?.exists()
    ? ({ id: snapshot.id, ...snapshot.data() } as UserMedia)
    : null;

  return { media, loading: authLoading || loading, error, user };
}

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

export function useUserStats() {
  const [user, authLoading] = useAuthState(auth);
  const ref = user ? doc(db, "users", user.uid, "stats", "main") : null;
  const [snapshot, loading, error] = useDocument(ref);

  const stats = snapshot?.exists() ? (snapshot.data() as UserStats) : null;
  return { stats, loading: authLoading || loading, error };
}

// ---------------------------------------------------------------------------
// Lists
// ---------------------------------------------------------------------------

/** All lists belonging to the current user, newest first. */
export function useUserLists() {
  const [user, authLoading] = useAuthState(auth);
  const ref = user
    ? query(
        collection(db, "users", user.uid, "lists"),
        orderBy("updatedAt", "desc"),
      )
    : null;
  const [snapshot, loading, error] = useCollection(ref);

  const lists: UserList[] =
    snapshot?.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<UserList, "id">),
    })) ?? [];

  return { lists, loading: authLoading || loading, error, user };
}

/** Media inside a specific list, newest first. */
export function useListMedia(listId: string) {
  const [user, authLoading] = useAuthState(auth);
  const ref = user
    ? query(
        collection(db, "users", user.uid, "lists", listId, "media"),
        orderBy("addedAt", "desc"),
      )
    : null;
  const [snapshot, loading, error] = useCollection(ref);

  const media: UserListMedia[] =
    snapshot?.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<UserListMedia, "id">),
    })) ?? [];

  return { media, loading: authLoading || loading, error };
}
