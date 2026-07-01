import { getPaletteFromImage } from "@/lib/color-utils";
import {
  getSimilar,
  getWatchProviders,
  MovieDetailsWithRatings,
  TVDetailsWithRatings,
} from "@/lib/tmdb";
import { getPosterUrl } from "@/lib/tmdb-images";
import { formatMinutes, getContentRating } from "@/lib/utils";
import { ImageNotFound01Icon, StarsIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { headers } from "next/headers";
import { DiscoverSection } from "../home/discover-section";
import { Footer } from "../home/footer";
import MediaPoster from "../MediaPoster";
import { TypographyH1 } from "../typography/TypographyH1";
import { TypographyH4 } from "../typography/TypographyH4";
import { MediaActions } from "./media-actions";
import { WatchProvidersOverview } from "./providers/watch-providers-overview";
import { RatingIcons } from "./rating-icons/rating-icons";
import RatingSystem from "./rating-system";
import { Reviews } from "./reviews";
import { TopCast } from "./top-cast";
import { getProviderCatalog } from "@/lib/tmdb-provider-catalog";
import { ListsView } from "./lists/list-view";

export async function MediaDisplay({
  media,
}: {
  media: MovieDetailsWithRatings | TVDetailsWithRatings;
}) {
  const dominantColor = media.poster_path
    ? ((await getPaletteFromImage(getPosterUrl(media.poster_path)))?.[0] ??
      "#000")
    : "#000";
  console.log(dominantColor);
  const isMovie = "title" in media;

  const title = isMovie ? media.title : media.name;

  const year = isMovie
    ? media.release_date?.slice(0, 4)
    : media.first_air_date?.slice(0, 4);

  const runtime = isMovie
    ? media.runtime
      ? formatMinutes(media.runtime)
      : null
    : `${media.number_of_episodes} eps.`;

  const directors = isMovie
    ? (media.credits?.crew?.filter((person) => person.job === "Director") ?? [])
    : [];

  const creators = !isMovie ? (media.created_by ?? []) : [];

  const genre = media.genres;

  const cast = media.credits?.cast.slice(0, 10);
  console.log(cast);

  const trailer = media.videos?.results.find(
    (video) => video.type === "Trailer" && video.site === "YouTube",
  );

  const contentRating = getContentRating(media, "US");

  const youtubeUrl = trailer
    ? `https://youtube.com/watch?v=${trailer.key}`
    : null;

  const similar = await getSimilar(
    isMovie ? "movie" : "tv",
    media.id.toString(),
  );

  console.log(media);

  const h = await headers();

  const country = h.get("x-vercel-ip-country") || h.get("cf-ipcountry") || "US";

  const providers = await getWatchProviders(
    isMovie ? "movie" : "tv",
    media.id.toString(),
  );
  const catalog = await getProviderCatalog("movie", country);

  return (
    <>
      <div className="flex flex-col gap-6">
        {dominantColor && (
          <div
            className="pointer-events-none absolute top-0 left-0 z-0 h-[75vh] w-full"
            style={{
              background: `radial-gradient(ellipse at top left, ${dominantColor}35 0%, transparent 70%)`,
            }}
          />
        )}
        <div className="flex justify-center gap-2">
          <div className="aspect-2/3 w-1/3 max-w-80 shrink-0 rounded-4xl shadow-2xl shadow-black/50">
            {media.poster_path ? (
              <MediaPoster
                media={media}
                priority={true}
                size="w500"
                shadow={true}
              />
            ) : (
              <div className="bg-input flex h-full flex-col items-center justify-center gap-4 rounded-4xl p-2">
                <HugeiconsIcon icon={ImageNotFound01Icon} />
                {title}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2 px-4">
            <TypographyH1 className="text-5xl">{title}</TypographyH1>
            {isMovie && directors.length > 0 && (
              <p>Directed by {directors.map((d) => d.name).join(", ")}</p>
            )}

            {!isMovie && creators.length > 0 && (
              <p>Created by {creators.map((c) => c.name).join(", ")}</p>
            )}
            <div className="flex items-center gap-1.5">
              {runtime}
              <TypographyH4>·</TypographyH4>
              <>{year}</>
              <TypographyH4>·</TypographyH4>
              <>{contentRating}</>
              {genre[0] && (
                <>
                  <TypographyH4>·</TypographyH4>
                  <>{genre[0].name}</>
                </>
              )}
            </div>
            {media.ratings && (
              <div className="flex gap-3">
                {media.vote_average && (
                  <div className="flex items-center gap-1.5">
                    <RatingIcons.TMDB className="h-4 w-8" />
                    <span>{media.vote_average.toFixed(1)}/10</span>
                  </div>
                )}
                {media.ratings.imdbRating &&
                  media.ratings.imdbRating != "N/A" && (
                    <div className="flex items-center gap-1.5">
                      <RatingIcons.Imdb className="h-4 w-8" />
                      <span>{media.ratings.imdbRating}/10</span>
                    </div>
                  )}

                {media.ratings.rottenTomatoes && (
                  <div className="flex items-center gap-1.5">
                    <RatingIcons.RottenTomatoes className="h-4 w-4" />
                    <span>{media.ratings.rottenTomatoes}</span>
                  </div>
                )}

                {media.ratings.metacritic && (
                  <div className="flex items-center gap-1.5">
                    <RatingIcons.Metacritic className="h-[1.1rem] w-[1.1rem]" />
                    <span>{media.ratings.metacritic}</span>
                  </div>
                )}
              </div>
            )}
            <p className="line-clamp-6 flex-1 overflow-y-auto">
              {media.overview}
            </p>
            <MediaActions
              mediaId={media.id}
              youtubeUrl={youtubeUrl}
              title={title}
              mediaType={isMovie ? "movie" : "tv"}
              posterPath={media.poster_path}
            />
          </div>
          <WatchProvidersOverview
            providers={providers}
            userCountry={country}
            catalog={catalog}
            mediaId={media.id}
          />
        </div>
        <TopCast media={media} />

        <Reviews isMovie={isMovie} mediaId={media.id.toString()} />

        <DiscoverSection
          title={`Similar ${isMovie ? "Movies" : "Shows"}`}
          icon={StarsIcon}
          results={similar}
        />
      </div>
      <Footer />
    </>
  );
}
