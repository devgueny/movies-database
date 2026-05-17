import { formatMinutes, getContentRating } from "@/lib/utils";
import { MovieDetails, TVDetails } from "@/types/tmdb";
import {
  AddSquareIcon,
  Bookmark02Icon,
  PlayListIcon,
  StarsIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import MediaPoster from "../MediaPoster";
import { TypographyH1 } from "../typography/TypographyH1";
import { TypographyH4 } from "../typography/TypographyH4";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";
import { TopCast } from "./TopCast";
import { getCachedPalette } from "@/lib/color-utils";
import { getPosterUrl } from "@/lib/tmdb-images";
import { getSimilar, getWatchProviders } from "@/lib/tmdb";
import { DiscoverSection } from "../home/DiscoverSection";
import { Reviews } from "./Reviews";
import { WatchProviders } from "./WatchProviders";

export async function MediaDisplay({
  media,
}: {
  media: MovieDetails | TVDetails;
}) {
  const dominantColor =
    (await getCachedPalette(getPosterUrl(media.poster_path)))?.[0] ?? "#000";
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

  const providers = await getWatchProviders(
    isMovie ? "movie" : "tv",
    media.id.toString(),
  );
  return (
    <div className="flex flex-col gap-6">
      {dominantColor && (
        <div
          className="pointer-events-none absolute top-0 left-0 z-0 h-3/4 w-full"
          style={{
            background: `radial-gradient(ellipse at top left, ${dominantColor}35 0%, transparent 70%)`,
          }}
        />
      )}
      <div className="flex justify-center gap-2">
        <div className="w-1/3 max-w-80 shrink-0 rounded-4xl shadow-2xl shadow-black/50">
          <MediaPoster
            media={media}
            priority={true}
            size="w500"
            shadow={true}
          />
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
            <TypographyH4>·</TypographyH4>
            <>{genre[0].name}</>
          </div>
          <p className="flex-1">{media.overview}</p>
          <Card className="bg-card w-fit p-4">
            <CardContent className="flex items-center justify-center gap-2 p-0">
              <Button>
                <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
                Watched
              </Button>
              {youtubeUrl && (
                <Link className="" href={youtubeUrl} target="_blank">
                  <Button variant={"secondary"}>
                    <HugeiconsIcon icon={PlayListIcon} strokeWidth={2} />
                  </Button>
                </Link>
              )}
              <Button variant={"secondary"}>
                <HugeiconsIcon icon={Bookmark02Icon} strokeWidth={2} />
              </Button>
              <Button variant={"secondary"}>
                <HugeiconsIcon icon={AddSquareIcon} strokeWidth={2} />
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="flex w-1/4 shrink-0 flex-col gap-4">
          <TypographyH4>Where to Watch</TypographyH4>
          <div className="bg-accent h-full w-full rounded-3xl"></div>
        </div>
      </div>
      <TopCast media={media} />

      <Reviews isMovie={isMovie} mediaId={media.id.toString()} />

      <DiscoverSection
        title={`Similar ${isMovie ? "Movies" : "Shows"}`}
        icon={StarsIcon}
        results={similar}
      />
      {/* <WatchProviders providers={providers} /> */}
    </div>
  );
}
