import { MovieDetails, TVDetails } from "@/types/tmdb";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatMinutes = (totalMinutes: number): string => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  // Optional: Add padding so 5 minutes becomes "05"
  const paddedMinutes = minutes.toString().padStart(2, "0");

  return `${hours}h ${paddedMinutes}m`;
};

export function getContentRating(
  media: MovieDetails | TVDetails,
  country = "US",
) {
  const isMovie = "title" in media;

  if (isMovie) {
    return (
      media.release_dates?.results
        ?.find((r) => r.iso_3166_1 === country)
        ?.release_dates?.find((d) => d.certification)?.certification ?? null
    );
  }

  return (
    media.content_ratings?.results?.find((r) => r.iso_3166_1 === country)
      ?.rating ?? null
  );
}
