import Link from "next/link";

import { DisplayMedia, Media, MediaType } from "@/types/tmdb";
import { FilmRoll02Icon, Tv01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import MediaPoster from "./MediaPoster";
import { TypographySmall } from "./typography/TypographySmall";

interface Props {
  media: DisplayMedia;
  priority?: boolean;
}

export default function MediaCard({ media, priority = false }: Props) {
  const isMovie = "title" in media;
  const mediaTypePath = isMovie ? "movies" : "shows";

  const year = isMovie
    ? media.release_date?.slice(0, 4)
    : media.first_air_date?.slice(0, 4);
  return (
    <div className="flex flex-col items-center justify-center gap-1.5">
      <Link
        href={`/${mediaTypePath}/${media.id}`}
        className="h-full w-full flex-1"
      >
        <MediaPoster media={media} priority={priority} />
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
