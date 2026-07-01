"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { CreateListDialog } from "./create-list-dialog";
import { useUserLists } from "@/hooks/useUserMedia";
import { useMediaActions } from "@/hooks/useMediaActions";
import { useEffect } from "react";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { MoreHorizontalIcon, Trash } from "@hugeicons/core-free-icons";

export function ListsView({
  listHref = (id: string) => `/lists/${id}`,
}: {
  listHref?: (id: string) => string;
}) {
  const { lists, loading } = useUserLists();
  const {
    createList,
    deleteList,
    loading: mutating,
    error,
  } = useMediaActions();

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

  if (loading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-8 w-24" />
        </div>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">My lists</h2>
        <CreateListDialog onCreate={createList} loading={mutating} />
      </div>

      {lists.length === 0 ? (
        <div className="text-muted-foreground rounded-xl border border-dashed py-12 text-center">
          <p className="text-sm">No lists yet.</p>
          <p className="text-xs">
            Create one to start organising your watchlist.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {lists.map((list) => (
            <li
              key={list.id}
              className="group bg-card hover:bg-accent/50 flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors"
            >
              <Link
                href={listHref(list.id)}
                className="flex min-w-0 flex-1 flex-col gap-0.5"
              >
                <span className="truncate font-medium">{list.name}</span>
                {list.description && (
                  <span className="text-muted-foreground truncate text-xs">
                    {list.description}
                  </span>
                )}
                <span className="text-muted-foreground text-xs">
                  {list.mediaCount} {list.mediaCount === 1 ? "title" : "titles"}
                </span>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100"
                    aria-label="List options"
                  >
                    <HugeiconsIcon icon={MoreHorizontalIcon} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => deleteList(list.id)}
                    disabled={mutating}
                  >
                    <HugeiconsIcon icon={Trash} />
                    Delete list
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
