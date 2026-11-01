"use client";

import { WatchProvidersResponse } from "@/lib/watch-providers";
import { WatchProvidersExplorer } from "./watch-providers-explorer";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { TypographyH4 } from "@/components/typography/TypographyH4";
import RatingSystem from "../rating-system";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
import { useEffect, useState } from "react";
import { WhereToWatchSummary } from "./where-to-watch-summary";
import { ProviderCatalogEntry } from "@/lib/tmdb-provider-catalog";
import { Notes } from "../notes";
import { UserOpinion } from "../user-opinion";

export function WatchProvidersOverview({
  providers,
  userCountry,
  catalog,
  mediaId,
  mediaType,
}: {
  providers: WatchProvidersResponse;
  /** ISO 3166-1 code to preselect on the "By country" tab, e.g. "US". */
  userCountry?: string;
  catalog: ProviderCatalogEntry[];
  mediaId: number;
  mediaType: "movie" | "tv";
}) {
  const { rightSidebarOpen, setRightSidebarOpen, setContent } =
    useRightSidebarOpen();
  if (!rightSidebarOpen)
    return (
      <div className="flex w-1/4 shrink-0 flex-col gap-4">
        <div
          className="flex cursor-pointer flex-col gap-4"
          onClick={() => {
            setContent(
              <WatchProvidersExplorer
                data={providers}
                defaultCountry={userCountry}
                catalog={catalog}
              />,
            );
            setRightSidebarOpen(!rightSidebarOpen);
          }}
        >
          <FieldLabel>Where to Watch</FieldLabel>
          <WhereToWatchSummary data={providers} country={userCountry} />
        </div>
        <UserOpinion mediaId={mediaId} mediaType={mediaType} />
      </div>
    );
  return null;
}
