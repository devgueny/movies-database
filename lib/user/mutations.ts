import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

// ---------------------------------------------------------------------------
// Path helpers — one place to change if you rename collections
// ---------------------------------------------------------------------------

const userRef = (uid: string) => doc(db, "users", uid);
const mediaRef = (uid: string, mediaId: string) =>
  doc(db, "users", uid, "media", mediaId);
const statsRef = (uid: string) => doc(db, "users", uid, "stats", "main");
const listRef = (uid: string, listId: string) =>
  doc(db, "users", uid, "lists", listId);
const listMediaRef = (uid: string, listId: string, mediaId: string) =>
  doc(db, "users", uid, "lists", listId, "media", mediaId);
const listsCollectionRef = (uid: string) =>
  collection(db, "users", uid, "lists");

// ---------------------------------------------------------------------------
// Media actions
// ---------------------------------------------------------------------------

export async function toggleWatched(
  uid: string,
  mediaId: string,
  watched: boolean,
) {
  const mediaDoc = mediaRef(uid, mediaId);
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
  mediaId: string,
  details: {
    rating?: number | null;
    emoji?: string | null;
    notes?: string | null;
  },
) {
  await setDoc(
    mediaRef(uid, mediaId),
    { ...details, ratedAt: serverTimestamp() },
    { merge: true },
  );
}

export async function removeMedia(uid: string, mediaId: string) {
  const mediaDoc = mediaRef(uid, mediaId);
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

export async function deleteList(uid: string, listId: string) {
  // Deletes only the list document.
  // Media subcollection documents remain in Firestore but become unreachable.
  await deleteDoc(listRef(uid, listId));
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
