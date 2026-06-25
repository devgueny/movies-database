"use client";

import { useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ByCountryView } from "./by-country-view";
import { ByServiceView } from "./by-service-view";
import {
  groupByService,
  type WatchProvidersResponse,
} from "@/lib/watch-providers";
import { TypographyH4 } from "@/components/typography/TypographyH4";
import { CloseButton } from "@/components/sidebar/right-sidebar/close-button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function WatchProvidersExplorer({
  data,
  defaultCountry,
}: {
  data: WatchProvidersResponse;
  /** ISO 3166-1 code to preselect on the "By country" tab, e.g. "US". */
  defaultCountry?: string;
}) {
  const providers = useMemo(() => groupByService(data), [data]);

  return (
    <>
      <CloseButton />
      <TypographyH4>Where to Watch</TypographyH4>
      <Tabs defaultValue="by-country" className="mt-4 w-full">
        <TabsList>
          <TabsTrigger value="by-country">By country</TabsTrigger>
          <TabsTrigger value="by-service">By service</TabsTrigger>
        </TabsList>
        <TabsContent value="by-country" className="mt-4">
          <ByCountryView data={data} defaultCountry={defaultCountry} />
        </TabsContent>
        <TabsContent value="by-service" className="mt-4">
          <ByServiceView providers={providers} />
        </TabsContent>
      </Tabs>
      <Separator className="my-2 mt-4" />
      <p className="text-muted-foreground text-xs">
        Streaming availability data provided by{" "}
        <Link
          href="https://www.justwatch.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          JustWatch
        </Link>{" "}
        via{" "}
        <Link
          href="https://www.themoviedb.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          TMDB
        </Link>
        .
      </p>
    </>
  );
}
