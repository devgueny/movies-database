"use client";

import { Button } from "@/components/ui/button";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { useMovieActions } from "@/hooks/useMediaActions";
import { useUserMedia } from "@/hooks/useUserMedia";
import { auth } from "@/lib/firebase";
import {
  AddSquareIcon,
  Bookmark02Icon,
  PlayIcon,
  PlayListIcon,
  Tick02Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { toast } from "sonner";
import { Card, CardContent } from "../ui/card";
import RatingSystem from "./rating-system";

type Props = {
  mediaId: number;
  youtubeUrl: string | null;
};

export function MediaActions({ mediaId, youtubeUrl }: Props) {
  const actions = useMovieActions();
  const { media, userMediaLoading, userMediaError } = useUserMedia(
    mediaId.toString(),
  );
  const { setRightSidebarOpen } = useRightSidebarOpen();
  const [currentUser] = useAuthState(auth);

  const router = useRouter();

  useEffect(() => {
    if (userMediaError) {
      toast.error(userMediaError.message);
    }
  }, [userMediaError]);

  useEffect(() => {
    if (actions.error) {
      toast.error(actions.error.message);
    }
  }, [actions.error]);

  return (
    <>
      <Card className="bg-card w-fit p-4">
        <CardContent className="flex items-center justify-center gap-2 p-0">
          <Button
            onClick={() => {
              if (!userMediaLoading) {
                if (currentUser) {
                  actions.markWatched(mediaId.toString(), !media?.watched);
                } else {
                  router.push("/login");
                }
              }
            }}
          >
            {media?.watched ? (
              <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} />
            ) : (
              <HugeiconsIcon icon={ViewIcon} strokeWidth={2} />
            )}
            {media?.watched ? "Watched" : "Mark watched"}
          </Button>
          {youtubeUrl && (
            <Button variant={"secondary"} asChild>
              <Link className="" href={youtubeUrl} target="_blank">
                <HugeiconsIcon icon={PlayListIcon} strokeWidth={2} />
              </Link>
            </Button>
          )}
          <Button variant={"secondary"}>
            <HugeiconsIcon icon={Bookmark02Icon} strokeWidth={2} />
          </Button>
          <Button
            variant={"secondary"}
            onClick={() => {
              if (!userMediaLoading) {
                setRightSidebarOpen(true);
                actions.addMediaToList(
                  "xiBiggcMsWhAVykmhsXu",
                  mediaId.toString(),
                );
              }
            }}
          >
            <HugeiconsIcon icon={AddSquareIcon} strokeWidth={2} />
          </Button>
        </CardContent>
      </Card>
    </>
  );
}
