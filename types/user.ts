import { Timestamp } from "firebase/firestore";

export interface UserMedia {
  id: string;

  mediaType: "movie" | "tv";

  addedAt: Timestamp;

  watched: boolean;
  watchedAt: Timestamp | null;

  favorite: boolean;

  rating: number | null;
  ratedAt: Timestamp | null;
}

// What you need to add a new movie
export type AddMediaInput = Pick<UserMedia, "id">;
