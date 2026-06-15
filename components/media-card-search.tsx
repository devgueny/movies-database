import Link from "next/link";

import { DisplayMedia } from "@/types/tmdb";
import {
  FilmRoll02Icon,
  ImageNotFound01Icon,
  Tv01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import MediaPoster from "./MediaPoster";
import { TypographyH4 } from "./typography/TypographyH4";
import { TypographySmall } from "./typography/TypographySmall";
import { AspectRatio } from "./ui/aspect-ratio";

interface Props {
  media: DisplayMedia;
  priority?: boolean;
}
export default function MediaCardSearch({ media, priority = false }: Props) {
  const isPerson = media.media_type === "person";
  const isMovie = media.media_type === "movie";

  const mediaTypePath = isMovie ? "movies" : "shows";

  const title = isMovie ? media.title : isPerson ? media.name : media.name;

  const year = isMovie
    ? media.release_date?.slice(0, 4)
    : !isPerson
      ? media.first_air_date?.slice(0, 4)
      : undefined;

  return (
    <div className="flex items-center justify-center gap-4">
      <Link
        href={`/${mediaTypePath}/${media.id}`}
        className="flex h-full w-full flex-1 items-center justify-center gap-4"
      >
        <div className="w-1/3">
          {media.media_type === "movie" ||
          (media.media_type === "tv" && media.poster_path) ? (
            <MediaPoster media={media} priority={priority} />
          ) : (
            <AspectRatio
              ratio={2 / 3}
              className="bg-input flex h-full flex-col items-center justify-center gap-4 rounded-4xl p-2 text-center"
            >
              <HugeiconsIcon icon={ImageNotFound01Icon} />
              {title}
            </AspectRatio>
          )}
        </div>
        <div className="flex h-full w-2/3 flex-col justify-between gap-2">
          <TypographyH4>{title}</TypographyH4>

          <div className="flex items-center gap-1.5">
            {isMovie ? (
              <HugeiconsIcon icon={FilmRoll02Icon} size={18} />
            ) : (
              <HugeiconsIcon icon={Tv01Icon} size={18} />
            )}

            <TypographyH4>·</TypographyH4>

            {year && <p className="text-sm font-bold">{year}</p>}
          </div>
          {"genre_names" in media &&
          Array.isArray(media.genre_names) &&
          media.genre_names.length ? (
            <span className="text-sm">
              {media.genre_names.slice(0, 2).join(", ")}
            </span>
          ) : null}
          <div className="h-1/3 flex-1"></div>
        </div>
      </Link>
    </div>
  );
}
