import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";
import type { MediaIdentity } from "@/types/user";

// ---------------------------------------------------------------------------
// Path helpers — one place to change if you rename collections
// ---------------------------------------------------------------------------

/**
 * Movie and TV ids from TMDB are separate namespaces (movie 550 !== tv 550),
 * so the Firestore doc id must encode media type or two different titles
 * can collide and overwrite each other's watched state.
 */
export function mediaDocId({ mediaType, tmdbId }: MediaIdentity) {
  return `${mediaType}-${tmdbId}`;
}

const userRef = (uid: string) => doc(db, "users", uid);
const mediaRef = (uid: string, docId: string) =>
  doc(db, "users", uid, "media", docId);
const statsRef = (uid: string) => doc(db, "users", uid, "stats", "main");
const listRef = (uid: string, listId: string) =>
  doc(db, "users", uid, "lists", listId);
const listMediaRef = (uid: string, listId: string, mediaId: string) =>
  doc(db, "users", uid, "lists", listId, "media", mediaId);
const listsCollectionRef = (uid: string) =>
  collection(db, "users", uid, "lists");
const listMediaCollectionRef = (uid: string, listId: string) =>
  collection(db, "users", uid, "lists", listId, "media");

// ---------------------------------------------------------------------------
// Media actions
// ---------------------------------------------------------------------------

export interface ToggleWatchedMeta extends MediaIdentity {
  title: string;
  posterPath: string | null;
}

export async function toggleWatched(
  uid: string,
  meta: ToggleWatchedMeta,
  watched: boolean,
) {
  const docId = mediaDocId(meta);
  const mediaDoc = mediaRef(uid, docId);
  const statsDoc = statsRef(uid);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(mediaDoc);

    const previousWatched = snap.exists()
      ? snap.data().watched === true
      : false;

    // Nothing changed
    if (previousWatched === watched) {
      return;
    }

    transaction.set(
      mediaDoc,
      {
        tmdbId: meta.tmdbId,
        mediaType: meta.mediaType,
        title: meta.title,
        posterPath: meta.posterPath,
        watched,
        watchedAt: watched ? serverTimestamp() : null,
      },
      { merge: true },
    );

    transaction.set(
      statsDoc,
      {
        mediaCount: increment(watched ? 1 : -1),
      },
      { merge: true },
    );
  });
}

/**
 * Save a star rating (1–5) and/or an emoji for a piece of media.
 * Both are optional — pass only what changed.
 * Uses setDoc+merge so it's safe even if the media doc doesn't exist yet.
 */
export async function saveMediaDetails(
  uid: string,
  identity: MediaIdentity,
  details: {
    rating?: number | null;
    emoji?: string | null;
    notes?: string | null;
  },
) {
  await setDoc(
    mediaRef(uid, mediaDocId(identity)),
    {
      tmdbId: identity.tmdbId,
      mediaType: identity.mediaType,
      ...details,
      ratedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export async function removeMedia(uid: string, identity: MediaIdentity) {
  const mediaDoc = mediaRef(uid, mediaDocId(identity));
  const statsDoc = statsRef(uid);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(mediaDoc);

    if (!snap.exists()) {
      return;
    }

    if (snap.data().watched) {
      transaction.set(
        statsDoc,
        {
          mediaCount: increment(-1),
        },
        { merge: true },
      );
    }

    transaction.delete(mediaDoc);
  });
}

// ---------------------------------------------------------------------------
// List CRUD
// ---------------------------------------------------------------------------

export async function createList(
  uid: string,
  name: string,
  description?: string,
) {
  const ref = doc(listsCollectionRef(uid));

  await setDoc(ref, {
    name,
    description: description ?? "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    mediaCount: 0,
  });

  return ref.id;
}

export async function updateList(
  uid: string,
  listId: string,
  fields: { name?: string; description?: string },
) {
  await updateDoc(listRef(uid, listId), {
    ...fields,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Deletes the list doc AND its media subcollection. Previously this only
 * deleted the list document, leaving orphaned (unreachable but still
 * billed) docs behind in the `media` subcollection.
 */
export async function deleteList(uid: string, listId: string) {
  const mediaSnap = await getDocs(listMediaCollectionRef(uid, listId));

  const batch = writeBatch(db);
  mediaSnap.docs.forEach((d) => batch.delete(d.ref));
  batch.delete(listRef(uid, listId));

  await batch.commit();
}

// ---------------------------------------------------------------------------
// List ↔ Media
// ---------------------------------------------------------------------------

export async function addMediaToList(
  uid: string,
  listId: string,
  mediaId: string,
  meta: {
    title: string;
    posterPath: string | null;
    mediaType: "movie" | "tv";
  },
) {
  const listDoc = listRef(uid, listId);
  const mediaDoc = listMediaRef(uid, listId, mediaId);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(mediaDoc);

    // Already exists, don't increment twice.
    if (snap.exists()) {
      return;
    }

    transaction.set(mediaDoc, {
      addedAt: serverTimestamp(),
      ...meta,
    });

    transaction.update(listDoc, {
      mediaCount: increment(1),
      updatedAt: serverTimestamp(),
    });
  });
}

export async function removeMediaFromList(
  uid: string,
  listId: string,
  mediaId: string,
) {
  const listDoc = listRef(uid, listId);
  const mediaDoc = listMediaRef(uid, listId, mediaId);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(mediaDoc);

    // Already removed, don't decrement twice.
    if (!snap.exists()) {
      return;
    }

    transaction.delete(mediaDoc);

    transaction.update(listDoc, {
      mediaCount: increment(-1),
      updatedAt: serverTimestamp(),
    });
  });
}
