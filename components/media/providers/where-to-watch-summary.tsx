"use client";

import { useMemo } from "react";
import { ProviderLogo } from "./provider-logo";
import {
  getCountryAvailability,
  type WatchProvidersResponse,
} from "@/lib/watch-providers";

const TYPE_PRIORITY = ["flatrate", "free", "ads", "rent", "buy"] as const;

export function WhereToWatchSummary({
  data,
  country = "US",
  max = 3,
}: {
  data: WatchProvidersResponse;
  country?: string;
  max?: number;
}) {
  const countryData = getCountryAvailability(data, country);

  const topProviders = useMemo(() => {
    if (!countryData) return [];
    const seen = new Map<
      number,
      {
        provider_id: number;
        provider_name: string;
        logo_path: string;
        display_priority: number;
      }
    >();
    for (const type of TYPE_PRIORITY) {
      for (const provider of countryData[type] ?? []) {
        if (!seen.has(provider.provider_id))
          seen.set(provider.provider_id, provider);
      }
    }
    return Array.from(seen.values())
      .sort((a, b) => a.display_priority - b.display_priority)
      .slice(0, max);
  }, [countryData, max]);

  if (!countryData || topProviders.length === 0) {
    return (
      <div className="flex w-full items-center justify-center rounded-3xl p-4 text-center text-sm">
        Not available to stream in your region
      </div>
    );
  }

  const remaining =
    Object.keys(countryData).filter((k) => k !== "link").length > 0
      ? new Set(
          TYPE_PRIORITY.flatMap(
            (t) => countryData[t]?.map((p) => p.provider_id) ?? [],
          ),
        ).size - topProviders.length
      : 0;

  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-3">
        {topProviders.map((provider) => (
          <ProviderLogo
            key={provider.provider_id}
            logoPath={provider.logo_path}
            name={provider.provider_name}
            size={48}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-medium">
          {topProviders.map((p) => p.provider_name).join(", ")}
        </span>
        <span className="text-muted-foreground text-xs">
          {remaining > 0 ? `+${remaining} more · ` : ""}View all options
        </span>
      </div>
    </div>
  );
}
