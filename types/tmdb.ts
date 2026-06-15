export type MediaType = "movie" | "tv" | "person";

export interface Genre {
  id: number;
  name: string;
}

/* ---------------- HYDRATED UI TYPES ---------------- */

/**
 * Optional UI-enhanced genre names (derived from genre_ids)
 */
export interface GenreNames {
  genre_names?: string[];
}

/* ---------------- BASE MEDIA ---------------- */

export interface BaseMedia {
  id: number;

  overview: string;

  poster_path: string | null;

  backdrop_path: string | null;

  popularity: number;

  vote_average: number;

  vote_count: number;

  adult?: boolean;

  original_language: string;
}

/* ---------------- MOVIES ---------------- */

export interface Movie extends BaseMedia {
  media_type: "movie";

  title: string;

  original_title: string;

  release_date: string | null;

  video: boolean;

  genre_ids?: number[]; // keep raw TMDB field
}

export type MovieWithGenres = Movie & GenreNames;

/* ---------------- TV ---------------- */

export interface TVShow extends BaseMedia {
  media_type: "tv";

  name: string;

  original_name: string;

  first_air_date: string | null;

  origin_country: string[];

  genre_ids?: number[]; // keep raw TMDB field
}

export type TVShowWithGenres = TVShow & GenreNames;

/* ---------------- PEOPLE ---------------- */

export interface Person {
  id: number;

  media_type: "person";

  name: string;

  profile_path: string | null;

  popularity: number;

  known_for: (Movie | TVShow)[];
}

/* ---------------- UNIONS ---------------- */

export type Media = Movie | TVShow | Person;

export type DisplayMedia = Movie | TVShow | Person;

/**
 * UI-friendly media (recommended for components)
 */
export type DisplayMediaWithGenres =
  | MovieWithGenres
  | TVShowWithGenres
  | Person;

/* ---------------- RESPONSES ---------------- */

export interface PaginatedResponse<T> {
  page: number;

  results: T[];

  total_pages: number;

  total_results: number;
}

export type TrendingResponse = PaginatedResponse<Media>;

/* ---------------- DETAILS ---------------- */

export interface MovieDetails extends Movie {
  runtime: number | null;

  genres: Genre[];

  imdb_id: string | null;

  tagline: string;

  status: string;

  // Appendables
  videos?: VideosResponse;

  credits?: Credits;

  release_dates?: ReleaseDatesResponse;
}

export interface TVDetails extends TVShow {
  episode_run_time: number[];

  genres: Genre[];

  tagline: string;

  status: string;

  number_of_seasons: number;

  number_of_episodes: number;

  created_by: Creator[];

  // Appendables
  videos?: VideosResponse;

  credits?: Credits;

  content_ratings?: ContentRatingsResponse;
}

/* ---------------- VIDEOS ---------------- */

export interface Video {
  id: string;
  key: string;
  name: string;
  site: "YouTube" | "Vimeo";
  type: "Trailer" | "Teaser" | "Clip" | "Featurette" | string;
  official: boolean;
  published_at: string;
}

export interface VideosResponse {
  results: Video[];
}

/* ---------------- CREDITS ---------------- */

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface Credits {
  cast: CastMember[];
  crew: CrewMember[];
}

/* ---------------- RELEASE DATES ---------------- */

export interface ReleaseDateEntry {
  certification: string;
  iso_639_1: string;
  release_date: string;
  type: number;
  note?: string;
}

export interface ReleaseDatesResult {
  iso_3166_1: string;
  release_dates: ReleaseDateEntry[];
}

export interface ReleaseDatesResponse {
  results: ReleaseDatesResult[];
}

/* ---------------- CONTENT RATINGS ---------------- */

export interface ContentRating {
  iso_3166_1: string;
  rating: string;
}

export interface ContentRatingsResponse {
  results: ContentRating[];
}

/* ---------------- CREW ---------------- */

export interface Creator {
  id: number;
  name: string;
  profile_path: string | null;
}

/* ---------------- REVIEWS ---------------- */

export interface ReviewAuthorDetails {
  name: string;
  username: string;
  avatar_path: string | null;
  rating: number | null;
}

export interface Review {
  id: string;
  author: string;
  author_details: ReviewAuthorDetails;
  content: string;
  created_at: string;
  updated_at: string;
  url: string;
}

/* ---------------- WATCH PROVIDERS ---------------- */

export interface WatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
  display_priority: number;
}

export interface CountryWatchProviders {
  link: string;

  flatrate?: WatchProvider[];

  rent?: WatchProvider[];

  buy?: WatchProvider[];

  free?: WatchProvider[];

  ads?: WatchProvider[];
}

export interface WatchProvidersResponse {
  id: number;

  results: Record<string, CountryWatchProviders>;
}

/* ---------------- SEARCH ---------------- */

export interface SearchMovie extends Movie {
  media_type: "movie";
}

export interface SearchTVShow extends TVShow {
  media_type: "tv";
}

export interface SearchPerson extends Person {
  media_type: "person";
}

export type SearchResult =
  | (SearchMovie & GenreNames)
  | (SearchTVShow & GenreNames)
  | SearchPerson;

export type SearchResponse = PaginatedResponse<SearchResult>;

/* ---------------- LEGACY COMMENTED OUT ---------------- */

// kept intentionally for reference
// export interface Media { ... }
