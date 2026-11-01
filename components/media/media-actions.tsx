"use client";

import { Button } from "@/components/ui/button";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { useMediaActions } from "@/hooks/useMediaActions";
import { useMediaItem } from "@/hooks/useUserMedia";
import { auth } from "@/lib/firebase";
import {
  AddSquareIcon,
  Bookmark02Icon,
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
import { AddToList } from "./lists/add-to-list";
import { CreateListDialog } from "./lists/create-list-dialog";

type Props = {
  mediaId: number;
  youtubeUrl: string | null;
  title: string;
  posterPath: string | null;
  mediaType: "movie" | "tv";
};

export function MediaActions({
  mediaId,
  youtubeUrl,
  title,
  posterPath,
  mediaType,
}: Props) {
  const actions = useMediaActions();
  const identity = { tmdbId: mediaId.toString(), mediaType };
  const { media, loading, error } = useMediaItem(identity);
  const { rightSidebarOpen, setRightSidebarOpen, setContent } =
    useRightSidebarOpen();
  const [currentUser] = useAuthState(auth);

  const router = useRouter();

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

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
              if (!loading) {
                if (currentUser) {
                  actions.markWatched(
                    { ...identity, title, posterPath },
                    !media?.watched,
                  );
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
              if (!loading) {
                setRightSidebarOpen(!rightSidebarOpen);
                setContent(
                  <AddToList
                    mediaId={mediaId.toString()}
                    title={title}
                    mediaType={mediaType}
                    posterPath={posterPath}
                  />,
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