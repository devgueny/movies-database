import Link from "next/link";

import { DisplayMedia, Media, MediaType } from "@/types/tmdb";
import {
  FilmRoll02Icon,
  ImageNotFound01Icon,
  Tv01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import MediaPoster from "./MediaPoster";
import { TypographySmall } from "./typography/TypographySmall";
import { AspectRatio } from "./ui/aspect-ratio";

interface Props {
  media: DisplayMedia;
  priority?: boolean;
}

export default function MediaCard({ media, priority = false }: Props) {
  if (media.media_type === "person") {
    return null;
  }
  const isMovie = "title" in media;
  const mediaTypePath = isMovie ? "movies" : "shows";

  const title = isMovie ? media.title : media.name;

  const year = isMovie
    ? media.release_date?.slice(0, 4)
    : media.first_air_date?.slice(0, 4);
  return (
    <div className="flex flex-col items-center justify-center gap-1.5">
      <Link
        href={`/${mediaTypePath}/${media.id}`}
        className="h-full w-full flex-1"
      >
        {media.poster_path ? (
          <MediaPoster media={media} priority={priority} />
        ) : (
          <AspectRatio
            ratio={2 / 3}
            className="bg-input flex h-full flex-col items-center justify-center gap-4 rounded-4xl p-2"
          >
            <HugeiconsIcon icon={ImageNotFound01Icon} />
            {title}
          </AspectRatio>
        )}
      </Link>
      <div className="flex items-center justify-center gap-1">
        {isMovie ? (
          <HugeiconsIcon icon={FilmRoll02Icon} size={12} />
        ) : (
          <HugeiconsIcon icon={Tv01Icon} size={12} />
        )}
        <TypographySmall>·</TypographySmall>
        <TypographySmall className="text-[10px] font-bold">
          {year}
        </TypographySmall>
      </div>
    </div>
  );
}
