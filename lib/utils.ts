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

export function formatReviewDate(dateString: string) {
  const date = new Date(dateString);

  const day = new Intl.DateTimeFormat("en-US", {
    day: "numeric",
  }).format(date);

  const month = new Intl.DateTimeFormat("en-US", {
    month: "long",
  }).format(date);

  const year = date.getFullYear();

  const getOrdinal = (n: number) => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${month} ${day}${getOrdinal(Number(day))}, ${year}`;
}

export function getCountryName(code: string) {
  try {
    return new Intl.DisplayNames(["en"], {
      type: "region",
    }).of(code);
  } catch {
    return code;
  }
}

export function getProviderLogo(path: string) {
  return `https://image.tmdb.org/t/p/w92${path}`;
}
