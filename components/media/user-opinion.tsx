import { useEffect } from "react";
import { Notes } from "./notes";
import RatingSystem from "./rating-system";
import { useMediaItem } from "@/hooks/useUserMedia";
import { toast } from "sonner";

interface UserOpinionProps {
  mediaId: number;
  mediaType: "movie" | "tv";
}

export function UserOpinion({ mediaId, mediaType }: UserOpinionProps) {
  const { media, loading, error } = useMediaItem({
    tmdbId: mediaId.toString(),
    mediaType,
  });

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

  return (
    <>
      <Notes
        notes={media?.notes}
        mediaId={mediaId.toString()}
        mediaType={mediaType}
      />
      <RatingSystem
        mediaId={mediaId.toString()}
        mediaType={mediaType}
        mediaEmoji={media?.emoji}
        mediaRating={media?.rating}
      />
    </>
  );
}
