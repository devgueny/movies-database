import {
  collection,
  deleteDoc,
  doc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
  getDoc,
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
  // setDoc+merge is safe whether or not the doc exists yet
  await setDoc(
    mediaRef(uid, mediaId),
    { watched, watchedAt: watched ? serverTimestamp() : null },
    { merge: true },
  );
  await setDoc(
    statsRef(uid),
    { mediaCount: increment(watched ? 1 : -1) },
    { merge: true },
  );
}

/**
 * Save a star rating (1–5) and/or an emoji for a piece of media.
 * Both are optional — pass only what changed.
 * Uses setDoc+merge so it's safe even if the media doc doesn't exist yet.
 */
export async function saveMediaDetails(
  uid: string,
  mediaId: string,
  details: { rating?: number | null; emoji?: string | null },
) {
  await setDoc(
    mediaRef(uid, mediaId),
    { ...details, ratedAt: serverTimestamp() },
    { merge: true },
  );
}

export async function removeMedia(uid: string, mediaId: string) {
  // Decrement stats only if the media was watched
  const snap = await getDoc(mediaRef(uid, mediaId));
  if (snap.exists() && snap.data()?.watched) {
    await setDoc(statsRef(uid), { mediaCount: increment(-1) }, { merge: true });
  }
  await deleteDoc(mediaRef(uid, mediaId));
}

// ---------------------------------------------------------------------------
// List CRUD
// ---------------------------------------------------------------------------

export async function createList(
  uid: string,
  name: string,
  description?: string,
) {
  // Let Firestore generate the ID so the client doesn't have to manage IDs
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
  // Deletes the list document only. Media subcollection docs orphan in
  // Firestore (you'd need a Cloud Function or batch delete for a full wipe).
  // For most apps this is fine — the subcollection simply becomes unreachable.
  await deleteDoc(listRef(uid, listId));
}

// ---------------------------------------------------------------------------
// List ↔ Media
// ---------------------------------------------------------------------------

export async function addMediaToList(
  uid: string,
  listId: string,
  mediaId: string,
  meta: { title: string; posterPath: string | null; mediaType: "movie" | "tv" },
) {
  // Write the media entry inside the list subcollection
  await setDoc(listMediaRef(uid, listId, mediaId), {
    addedAt: serverTimestamp(),
    ...meta,
  });
  // Bump the cached count on the list document
  await updateDoc(listRef(uid, listId), {
    mediaCount: increment(1),
    updatedAt: serverTimestamp(),
  });
}

export async function removeMediaFromList(
  uid: string,
  listId: string,
  mediaId: string,
) {
  await deleteDoc(listMediaRef(uid, listId, mediaId));
  await updateDoc(listRef(uid, listId), {
    mediaCount: increment(-1),
    updatedAt: serverTimestamp(),
  });
}
