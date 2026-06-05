export interface OMDbResponse {
  imdbRating?: string;
  imdbVotes?: string;
  Ratings?: {
    Source: string;
    Value: string;
  }[];
}

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY!;

export async function getOmdbRatings(imdbId: string) {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${imdbId}`,
    {
      next: {
        revalidate: 60 * 60 * 24 * 30, // 30 days
      },
    },
  );

  if (!res.ok) {
    throw new Error("OMDb request failed");
  }

  const data: OMDbResponse = await res.json();

  return {
    imdbRating: data.imdbRating,
    imdbVotes: data.imdbVotes,
    rottenTomatoes:
      data.Ratings?.find((r) => r.Source === "Rotten Tomatoes")?.Value ?? null,
    metacritic:
      data.Ratings?.find((r) => r.Source === "Metacritic")?.Value ?? null,
  };
}
