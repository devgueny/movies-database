"use client";

import { Button } from "@/components/ui/button";
import { useMovieActions } from "@/hooks/useMediaActions";
import { useUserMovie } from "@/hooks/useUserMedia";
import {
  AddSquareIcon,
  Bookmark02Icon,
  PlayListIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";
import { useEffect } from "react";
import { toast } from "sonner";

type Props = {
  mediaId: number;
  youtubeUrl: string | null;
};

export function MediaActions({ mediaId, youtubeUrl }: Props) {
  const actions = useMovieActions();
  const { movie, userMediaLoading, userMediaError } = useUserMovie(
    mediaId.toString(),
  );

  useEffect(() => {
    if (userMediaError) {
      toast.error(userMediaError.message);
    }
  }, [userMediaError]);

  return (
    <Card className="bg-card w-fit p-4">
      <CardContent className="flex items-center justify-center gap-2 p-0">
        <Button
          onClick={() => {
            if (!userMediaLoading) {
              actions.markWatched(mediaId.toString(), !movie?.watched);
            }
          }}
        >
          <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
          {movie?.watched ? "Watched" : "Mark watched"}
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
  );
}
