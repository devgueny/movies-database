"use client";

import { useMemo, useState } from "react";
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
import { ProviderCatalogEntry } from "@/lib/tmdb-provider-catalog";
import { useSubscribedProviders } from "@/lib/subscribed-providers";
import { SubscriptionPicker } from "./subscription-picker";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function WatchProvidersExplorer({
  data,
  defaultCountry,
  catalog,
}: {
  data: WatchProvidersResponse;
  /** ISO 3166-1 code to preselect on the "By country" tab, e.g. "US". */
  defaultCountry?: string;
  /**
   * Full list of providers for the viewer's region, used to populate the
   * subscription picker. Fetch once with `getProviderCatalog` and cache it —
   * it's the same for every title.
   */
  catalog: ProviderCatalogEntry[];
}) {
  const providers = useMemo(() => groupByService(data), [data]);
  const { subscribedIds, toggle } = useSubscribedProviders();
  const [subscribedOnly, setSubscribedOnly] = useState(false);

  return (
    <div className="h-full">
      <CloseButton />
      <Tabs defaultValue="by-country" className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="by-country">By country</TabsTrigger>
            <TabsTrigger value="by-service">By service</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Switch
                id="subscribed-only"
                checked={subscribedOnly}
                onCheckedChange={setSubscribedOnly}
              />
              <Label htmlFor="subscribed-only" className="text-sm font-normal">
                My services only
              </Label>
            </div>
            <SubscriptionPicker
              catalog={catalog}
              subscribedIds={subscribedIds}
              onToggle={toggle}
            />
          </div>
        </div>

        <TabsContent value="by-country" className="mt-4">
          <ByCountryView
            data={data}
            defaultCountry={defaultCountry}
            subscribedIds={subscribedIds}
            subscribedOnly={subscribedOnly}
          />
        </TabsContent>
        <TabsContent value="by-service" className="mt-4">
          <ByServiceView
            providers={providers}
            subscribedIds={subscribedIds}
            subscribedOnly={subscribedOnly}
          />
        </TabsContent>
      </Tabs>
      <Separator className="my-2 mt-4" />
      <p className="text-muted-foreground pb-4 text-xs">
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
    </div>
  );
}
