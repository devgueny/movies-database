"use client";

import { CloseButton } from "@/components/sidebar/right-sidebar/close-button";
import { TypographyH4 } from "@/components/typography/TypographyH4";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Spinner } from "@/components/ui/spinner";
import { useMediaActions } from "@/hooks/useMediaActions";
import { useUserLists } from "@/hooks/useUserMedia";
import { cn } from "@/lib/utils";
import type { UserListMedia } from "@/types/user";
import { Check, List, Plus } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect } from "react";
import { toast } from "sonner";
import { CreateListDialog } from "./create-list-dialog";

interface AddToListPopoverProps {
  mediaId: string;
  title: string;
  posterPath: string | null;
  mediaType: "movie" | "tv";
  /** Optional: pass the lists this media already belongs to so we can show check marks. */
  existingListIds?: string[];
}

export function AddToList({
  mediaId,
  title,
  posterPath,
  mediaType,
  existingListIds = [],
}: AddToListPopoverProps) {
  const { lists, loading: listsLoading } = useUserLists();
  const { createList, addToList, removeFromList, loading, error } =
    useMediaActions();

  console.log(mediaType);

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

  async function handleToggle(listId: string) {
    if (existingListIds.includes(listId)) {
      await removeFromList(listId, mediaId);
    } else {
      await addToList(listId, mediaId, { title, posterPath, mediaType });
    }
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <CloseButton />
      <TypographyH4>Add to list</TypographyH4>
      <CreateListDialog onCreate={createList} loading={loading} />
      {listsLoading ? (
        <div className="flex items-center justify-center py-4">
          <Spinner />
        </div>
      ) : lists.length === 0 ? (
        <p className="text-muted-foreground px-2 py-3 text-center text-sm">
          No lists yet — create one first.
        </p>
      ) : (
        <>
          {lists.map((list) => {
            const added = existingListIds.includes(list.id);
            return (
              <Card
                key={list.id}
                onClick={() => handleToggle(list.id)}
                className={cn(
                  "hover:bg-accent flex w-full cursor-pointer items-center gap-2 p-2 text-sm transition-colors",
                  loading && "disabled:cursor-not-allowed disabled:opacity-50",
                )}
              >
                <CardHeader className="flex w-full items-center justify-between py-2">
                  <div className="flex items-center justify-center">
                    <span className="truncate text-left">{list.name}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {list.mediaCount}
                  </span>
                </CardHeader>
              </Card>
            );
          })}
        </>
      )}
    </div>
  );
}

// For Potential right click action:
{
  /* <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <HugeiconsIcon icon={Plus} className="h-4 w-4" />
          Add to list
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-1" align="end">
        {listsLoading ? (
          <div className="flex items-center justify-center py-4">
            <Spinner />
          </div>
        ) : lists.length === 0 ? (
          <p className="text-muted-foreground px-2 py-3 text-center text-sm">
            No lists yet — create one first.
          </p>
        ) : (
          <ul>
            {lists.map((list) => {
              const added = existingListIds.includes(list.id);
              return (
                <li key={list.id}>
                  <button
                    disabled={loading}
                    onClick={() => handleToggle(list.id)}
                    className="hover:bg-accent flex w-full items-center gap-2 rounded px-2 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <HugeiconsIcon
                      icon={Check}
                      className={`h-4 w-4 shrink-0 ${added ? "text-primary opacity-100" : "opacity-0"}`}
                    />
                    <span className="flex-1 truncate text-left">
                      {list.name}
                    </span>
                    <span className="text-muted-foreground shrink-0 text-xs">
                      {list.mediaCount}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover> */
}
