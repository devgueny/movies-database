import { Timestamp } from "firebase/firestore";

export interface UserMedia {
  id: string; // composite doc id, e.g. "movie-550"
  tmdbId: string;
  mediaType: "movie" | "tv";
  title: string;
  posterPath: string | null;
  watched: boolean;
  watchedAt: Timestamp | null;
  rating?: number | null; // 1–5 stars
  emoji?: string | null; // single emoji the user picked
  notes?: string | null;
  ratedAt?: Timestamp | null;
  addedAt?: Timestamp | null;
}

export interface UserList {
  id: string;
  name: string;
  description?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  /** Cached count so you can display it without fetching the subcollection. */
  mediaCount: number;
}

export interface UserListMedia {
  id: string; // mediaId (TMDB id as string)
  addedAt: Timestamp;
  /** Snapshot of the title stored at add-time so the list renders without extra TMDB calls. */
  title: string;
  posterPath: string | null;
  mediaType: "movie" | "tv";
}

export interface UserStats {
  mediaCount: number; // total watched
}

/** Shared identity fields used to build the composite Firestore doc id. */
export interface MediaIdentity {
  tmdbId: string;
  mediaType: "movie" | "tv";
}
