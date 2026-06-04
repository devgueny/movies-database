export type MediaType = "movie" | "tv" | "person";

export interface Genre {
  id: number;
  name: string;
}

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
}

/* ---------------- TV ---------------- */

export interface TVShow extends BaseMedia {
  media_type: "tv";

  name: string;

  original_name: string;

  first_air_date: string | null;

  origin_country: string[];
}

/* ---------------- PEOPLE ---------------- */

export interface Person {
  id: number;

  media_type: "person";

  name: string;

  profile_path: string | null;

  popularity: number;

  known_for: (Movie | TVShow)[];
}

/* ---------------- UNION ---------------- */

export type Media = Movie | TVShow | Person;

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

export interface ContentRating {
  iso_3166_1: string;
  rating: string;
}

export interface ContentRatingsResponse {
  results: ContentRating[];
}

export interface Creator {
  id: number;
  name: string;
  profile_path: string | null;
}

export type DisplayMedia = Movie | TVShow;

// Review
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

// Watch Providers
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

// Search
export interface SearchMovie extends Movie {
  media_type: "movie";
}

export interface SearchTVShow extends TVShow {
  media_type: "tv";
}

export interface SearchPerson extends Person {
  media_type: "person";
}

export type SearchResult = SearchMovie | SearchTVShow | SearchPerson;

export type SearchResponse = PaginatedResponse<SearchResult>;

// export interface Media {
//   id: number;
//   title: string;
//   original_title: string;
//   media_type: "movie" | "tv" | "person";
//   overview: string;
//   poster_path: string | null;
//   backdrop_path: string | null;
//   vote_average: number;
//   release_date: string | null;
//   first_air_date: string | null;
//   popularity: number;
// }

// export interface TrendingMoviesResponse {
//   page: number;
//   results: Media[];
// }

// export interface SearchMoviesResponse {
//   page: number;
//   results: Media[];
// }

// export interface MediaDetails extends Media {
//   runtime: number;
//   genres: {
//     id: number;
//     name: string;
//   }[];
// }

// export type MediaType = "movie" | "tv";
