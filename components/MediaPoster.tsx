import Image from "next/image";

import { getPosterUrl } from "@/lib/tmdb-images";
import { cn } from "@/lib/utils";
import { DisplayMedia } from "@/types/tmdb";

interface Props {
  media: DisplayMedia;
  priority?: boolean;
  size?: "w342" | "w500" | "original";
  shadow?: boolean;
}

export default function MediaPoster({
  media,
  priority = false,
  size = "w500",
  shadow = false,
}: Props) {
  if (media.media_type === "person") {
    return null;
  }
  return (
    <div
      className={cn(
        "relative aspect-2/3 h-full w-full overflow-hidden rounded-4xl select-none",
        // shadow ? "shadow-2xl" : "",
      )}
    >
      <Image
        src={getPosterUrl(media.poster_path, size)}
        alt={"Media Poster"}
        fill
        draggable={false}
        priority={priority}
        className="w-full object-cover transition-transform duration-300 hover:scale-105"
        sizes="
              (max-width: 640px) 50vw,
              (max-width: 1024px) 33vw,
              20vw
            "
      />
    </div>
  );
}
