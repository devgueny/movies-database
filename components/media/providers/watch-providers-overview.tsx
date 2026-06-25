"use client";

import { WatchProvidersResponse } from "@/lib/watch-providers";
import { WatchProvidersExplorer } from "./watch-providers-explorer";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { TypographyH4 } from "@/components/typography/TypographyH4";

export function WatchProvidersOverview({
  providers,
  userCountry,
}: {
  providers: WatchProvidersResponse;
  /** ISO 3166-1 code to preselect on the "By country" tab, e.g. "US". */
  userCountry?: string;
}) {
  const { rightSidebarOpen, setRightSidebarOpen, setContent } =
    useRightSidebarOpen();
  if (!rightSidebarOpen)
    return (
      <div
        className="flex w-1/4 shrink-0 cursor-pointer flex-col gap-4"
        onClick={() => {
          setContent(
            <WatchProvidersExplorer
              data={providers}
              defaultCountry={userCountry}
            />,
          );
          setRightSidebarOpen(!rightSidebarOpen);
        }}
      >
        <TypographyH4>Where to Watch</TypographyH4>
        <div className="bg-accent h-full w-full rounded-3xl"></div>
      </div>
    );
}
