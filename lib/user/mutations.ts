import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

// Helpers to keep paths consistent
const mediaListsRef = (listId: string) =>
  collection(db, "mediaLists", listId, "media");

const mediaRef = (uid: string, mediaId: string) =>
  doc(db, "users", uid, "media", mediaId);

export async function addMediaToList(
  listId: string,
  mediaId: string,
  uid: string,
) {
  await setDoc(doc(mediaListsRef(listId), mediaId), {
    addedAt: serverTimestamp(),
    addedBy: uid,
  });
}

export async function toggleWatched(
  uid: string,
  mediaId: string,
  watched: boolean,
) {
  await setDoc(
    mediaRef(uid, mediaId),
    {
      watched,
      watchedAt: watched ? serverTimestamp() : null,
    },
    { merge: true },
  );
}

export async function rateMovie(uid: string, movieId: string, rating: number) {
  await updateDoc(mediaRef(uid, movieId), {
    rating,
    ratedAt: serverTimestamp(),
  });
}

export async function removeMovie(uid: string, movieId: string) {
  await deleteDoc(mediaRef(uid, movieId));
}
