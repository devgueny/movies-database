import {
  DisplayMedia,
  Media,
  MediaType,
  Movie,
  MovieDetails,
  PaginatedResponse,
  SearchResponse,
  TVDetails,
  TVShow,
} from "@/types/tmdb";

const BASE_URL = "https://api.themoviedb.org/3";

const TOKEN = process.env.NEXT_PUBLIC_TMDB_API_KEY;

if (!TOKEN) {
  throw new Error("Missing TMDB_API_KEY");
}

export async function tmdbFetch<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: "application/json",
    },

    next: {
      revalidate: 3600,
    },
  });

  if (!res.ok) {
    throw new Error(`TMDB Error: ${res.status}`);
  }

  return res.json();
}

export async function getTrending() {
  const data = await tmdbFetch<PaginatedResponse<Media>>("/trending/all/week");

  return {
    ...data,

    results: data.results.filter(
      (item): item is DisplayMedia =>
        item.media_type === "movie" || item.media_type === "tv",
    ),
  };
}

export async function searchMulti(query: string) {
  return tmdbFetch(`/search/multi?query=${encodeURIComponent(query)}`);
}

// export async function getMediaDetails(type: MediaType, id: string) {
//   return tmdbFetch<SearchResponse>(
//     `/${type}/${id}?append_to_response=videos,credits,release_dates`,
//   );
// }

export async function getMediaDetails(
  type: "movie",
  id: string,
): Promise<MovieDetails>;

export async function getMediaDetails(
  type: "tv",
  id: string,
): Promise<TVDetails>;

export async function getMediaDetails(type: MediaType, id: string) {
  return tmdbFetch(
    `/${type}/${id}?append_to_response=videos,credits,release_dates,content_ratings`,
  );
}

export async function getPopularMovies() {
  return tmdbFetch<PaginatedResponse<Movie>>("/movie/popular");
}

export async function getPopularTV() {
  return tmdbFetch<PaginatedResponse<TVShow>>("/tv/popular");
}

export async function getUpcomingMovies() {
  return tmdbFetch<PaginatedResponse<Movie>>("/movie/upcoming");
}

export async function getAnticipatedTV() {
  return tmdbFetch<PaginatedResponse<TVShow>>("/tv/on_the_air");
}
