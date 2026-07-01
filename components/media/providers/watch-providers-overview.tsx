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

const PLACEHOLDER_QUOTES = [
  "Type your Oscar-winning insights here...",
  "Write your review before Rotten Tomatoes ruins it...",
  "Drop your hot takes and cinematography rants here...",
  "Document exactly why you are crying at 2:00 AM here...",
  "Type your 'if they don't get together I'm suing' rants here...",
  "Insert your emotional baggage caused by Season 4 here...",
  "List all the reasons they should have just called the police...",
  "Track the plot holes before you forget them...",
  "Type your conspiracy theories about the ending here...",
  "Future viral review goes here...",
];

export function WatchProvidersOverview({
  providers,
  userCountry,
  catalog,
}: {
  providers: WatchProvidersResponse;
  /** ISO 3166-1 code to preselect on the "By country" tab, e.g. "US". */
  userCountry?: string;
  catalog: ProviderCatalogEntry[];
}) {
  const { rightSidebarOpen, setRightSidebarOpen, setContent } =
    useRightSidebarOpen();

  const [placeholder, setPlaceholder] = useState("Type your notes here...");

  useEffect(() => {
    // Pick a random quote only on the client side after mounting
    const randomIndex = Math.floor(Math.random() * PLACEHOLDER_QUOTES.length);
    setPlaceholder(PLACEHOLDER_QUOTES[randomIndex]);
  }, []);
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
        <Field className="flex-1">
          <FieldLabel htmlFor="notes">Notes</FieldLabel>
          <Textarea id="notes" className="h-full" placeholder={placeholder} />
        </Field>
        <RatingSystem />
      </div>
    );
  return null;
}
