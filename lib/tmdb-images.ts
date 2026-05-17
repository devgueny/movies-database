const IMAGE_BASE = "https://image.tmdb.org/t/p";

export function getPosterUrl(
  posterPath: string | null,
  size: "w342" | "w500" | "original" = "w342",
) {
  if (!posterPath) {
    return "/placeholder.png";
  }

  return `${IMAGE_BASE}/${size}${posterPath}`;
}
