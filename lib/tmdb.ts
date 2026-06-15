import {
  DisplayMedia,
  Media,
  MediaType,
  Movie,
  MovieDetails,
  PaginatedResponse,
  Person,
  Review,
  SearchResponse,
  TVDetails,
  TVShow,
  WatchProvidersResponse,
} from "@/types/tmdb";
import { getOmdbRatings } from "./omdb";

const BASE_URL = "https://api.themoviedb.org/3";

const TOKEN = process.env.NEXT_PUBLIC_TMDB_API_KEY;

if (!TOKEN) {
  throw new Error("Missing TMDB_API_KEY");
}

type Genre = {
  id: number;
  name: string;
};

let movieGenresCache: Record<number, string> | null = null;
let tvGenresCache: Record<number, string> | null = null;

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

async function getMovieGenresMap() {
  if (movieGenresCache) return movieGenresCache;

  const data = await tmdbFetch<{ genres: Genre[] }>("/genre/movie/list");

  movieGenresCache = Object.fromEntries(data.genres.map((g) => [g.id, g.name]));

  return movieGenresCache;
}

async function getTVGenresMap() {
  if (tvGenresCache) return tvGenresCache;

  const data = await tmdbFetch<{ genres: Genre[] }>("/genre/tv/list");

  tvGenresCache = Object.fromEntries(data.genres.map((g) => [g.id, g.name]));

  return tvGenresCache;
}

export async function resolveGenres(
  type: "movie" | "tv",
  genreIds: number[] = [],
): Promise<string[]> {
  const map =
    type === "movie" ? await getMovieGenresMap() : await getTVGenresMap();

  return genreIds.map((id) => map[id]).filter(Boolean);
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

export async function searchMulti(query: string): Promise<SearchResponse> {
  const data = await tmdbFetch<SearchResponse>(
    `/search/multi?query=${encodeURIComponent(query)}`,
  );

  const movieMap = await getMovieGenresMap();
  const tvMap = await getTVGenresMap();

  return {
    ...data,
    results: data.results.map((item: any) => {
      if (item.media_type === "person") return item;

      const map = item.media_type === "movie" ? movieMap : tvMap;

      return {
        ...item,
        genre_names: item.genre_ids?.map((id: number) => map[id]) ?? [],
      };
    }),
  };
}
// export async function getMediaDetails(type: MediaType, id: string) {
//   return tmdbFetch<SearchResponse>(
//     `/${type}/${id}?append_to_response=videos,credits,release_dates`,
//   );
// }

export interface MediaRatings {
  imdbRating?: string;
  imdbVotes?: string;
  rottenTomatoes?: string | null;
  metacritic?: string | null;
}

export type MovieDetailsWithRatings = MovieDetails & {
  ratings: MediaRatings | null;
};

export type TVDetailsWithRatings = TVDetails & {
  ratings: MediaRatings | null;
};

export async function getMediaDetails(
  type: "movie",
  id: string,
): Promise<MovieDetailsWithRatings>;

export async function getMediaDetails(
  type: "tv",
  id: string,
): Promise<TVDetailsWithRatings>;

export async function getMediaDetails(type: "movie" | "tv", id: string) {
  const detailsPromise = tmdbFetch<MovieDetails | TVDetails>(
    `/${type}/${id}?append_to_response=videos,credits,release_dates,content_ratings`,
  );

  const externalIdsPromise = tmdbFetch<{
    imdb_id?: string;
  }>(`/${type}/${id}/external_ids`);

  const [details, externalIds] = await Promise.all([
    detailsPromise,
    externalIdsPromise,
  ]);

  let ratings = null;

  if (externalIds.imdb_id) {
    ratings = await getOmdbRatings(externalIds.imdb_id);
  }

  return {
    ...details,
    ratings,
  } as MovieDetailsWithRatings | TVDetailsWithRatings;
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

// export async function getSimilar(type: "movie" | "tv", id: string) {
//   return tmdbFetch<PaginatedResponse<Movie | TVShow>>(`/${type}/${id}/similar`);
// }

export async function getSimilar(
  type: MediaType,
  id: string,
): Promise<DisplayMedia[]> {
  const [recommendations, similar] = await Promise.all([
    tmdbFetch<PaginatedResponse<DisplayMedia>>(
      `/${type}/${id}/recommendations`,
    ),
    tmdbFetch<PaginatedResponse<DisplayMedia>>(`/${type}/${id}/similar`),
  ]);

  const merged = [...recommendations.results, ...similar.results];

  // remove duplicates
  const unique = Array.from(
    new Map(merged.map((item) => [item.id, item])).values(),
  );

  // ✅ filter out people (no vote_average)
  const mediaOnly = unique.filter(
    (item): item is Exclude<typeof item, Person> =>
      item.media_type !== "person",
  );

  // optional quality boost
  return mediaOnly.sort((a, b) => b.vote_average - a.vote_average);
}

export async function getReviews(type: MediaType, id: string) {
  return tmdbFetch<PaginatedResponse<Review>>(`/${type}/${id}/reviews`);
}

export async function getWatchProviders(type: MediaType, id: string) {
  return tmdbFetch<WatchProvidersResponse>(`/${type}/${id}/watch/providers`);
}
