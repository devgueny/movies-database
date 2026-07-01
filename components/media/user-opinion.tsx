import { useEffect } from "react";
import { Notes } from "./notes";
import RatingSystem from "./rating-system";
import { useMediaItem } from "@/hooks/useUserMedia";
import { toast } from "sonner";

export function UserOpinion({ mediaId }: { mediaId: number }) {
  const { media, loading, error } = useMediaItem(mediaId.toString());

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);
  return (
    <>
      <Notes notes={media?.notes} mediaId={mediaId.toString()} />
      <RatingSystem
        mediaId={mediaId.toString()}
        mediaEmoji={media?.emoji}
        mediaRating={media?.rating}
      />
    </>
  );
}
