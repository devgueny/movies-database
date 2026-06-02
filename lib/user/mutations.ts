import {
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  collection,
} from "firebase/firestore";
import { db } from "../firebase";
import { AddMediaInput } from "@/types/user";

// Helpers to keep paths consistent
const moviesRef = (uid: string) => collection(db, "users", uid, "movies");

const movieRef = (uid: string, movieId: string) =>
  doc(db, "users", uid, "movies", movieId);

export async function addMovieToList(uid: string, movie: AddMediaInput) {
  // Using tmdbId as the doc ID prevents duplicate entries
  await setDoc(doc(moviesRef(uid), movie.id), {
    ...movie,
    addedAt: serverTimestamp(),
    watched: false,
    watchedAt: null,
    rating: null,
    ratedAt: null,
  });
}

export async function toggleWatched(
  uid: string,
  movieId: string,
  watched: boolean,
) {
  await setDoc(
    movieRef(uid, movieId),
    {
      watched,
      watchedAt: watched ? serverTimestamp() : null,
    },
    { merge: true },
  );
}

export async function rateMovie(uid: string, movieId: string, rating: number) {
  await updateDoc(movieRef(uid, movieId), {
    rating,
    ratedAt: serverTimestamp(),
  });
}

export async function removeMovie(uid: string, movieId: string) {
  await deleteDoc(movieRef(uid, movieId));
}
