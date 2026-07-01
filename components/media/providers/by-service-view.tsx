"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProviderLogo } from "./provider-logo";
import {
  countryCodeToFlag,
  type ProviderType,
  type ProviderWithAvailability,
} from "@/lib/watch-providers";

const TYPE_FILTERS: { value: ProviderType | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "flatrate", label: "Stream" },
  { value: "free", label: "Free" },
  { value: "rent", label: "Rent" },
  { value: "buy", label: "Buy" },
];

export function ByServiceView({
  providers,
  subscribedIds = [],
  subscribedOnly = false,
}: {
  providers: ProviderWithAvailability[];
  subscribedIds?: number[];
  subscribedOnly?: boolean;
}) {
  const [typeFilter, setTypeFilter] = useState<ProviderType | "all">("all");

  const filtered = providers
    .filter(
      (provider) =>
        !subscribedOnly || subscribedIds.includes(provider.provider_id),
    )
    .map((provider) => ({
      ...provider,
      countries:
        typeFilter === "all"
          ? provider.countries
          : provider.countries.filter((c) => c.types.includes(typeFilter)),
    }))
    .filter((provider) => provider.countries.length > 0);

  if (providers.length === 0) {
    return (
      <p className="text-muted-foreground py-10 text-center text-sm">
        No streaming availability found for this title.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {TYPE_FILTERS.map((filter) => (
          <Button
            key={filter.value}
            size="sm"
            variant={typeFilter === filter.value ? "default" : "outline"}
            onClick={() => setTypeFilter(filter.value)}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground py-6 text-sm">
          {subscribedOnly
            ? "None of your services have this title."
            : "Nothing matches this filter for this title."}
        </p>
      ) : (
        <div className="grid gap-3">
          {filtered.map((provider) => (
            <ProviderCard
              key={provider.provider_id}
              provider={provider}
              subscribed={subscribedIds.includes(provider.provider_id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ProviderCard({
  provider,
  subscribed,
}: {
  provider: ProviderWithAvailability;
  subscribed: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const visibleCount = 8;
  const countries = expanded
    ? provider.countries
    : provider.countries.slice(0, visibleCount);
  const remaining = provider.countries.length - visibleCount;

  return (
    <Card>
      <CardHeader className="flex items-center gap-3 space-y-0 pb-3">
        <ProviderLogo
          logoPath={provider.logo_path}
          name={provider.provider_name}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">
              {provider.provider_name}
            </CardTitle>
            {subscribed && (
              <Badge className="px-1.5 font-normal" variant="default">
                Subscribed
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-xs">
            Available in {provider.countries.length}{" "}
            {provider.countries.length === 1 ? "country" : "countries"}
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-1.5">
          {countries.map((country) => (
            <Badge
              key={country.code}
              variant="secondary"
              className="gap-1 font-normal"
            >
              <span>{countryCodeToFlag(country.code)}</span>
              <span>{country.name}</span>
            </Badge>
          ))}
        </div>
        {remaining > 0 && (
          <Button
            variant="link"
            size="sm"
            className="mt-1 h-auto px-0 text-xs"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Show less" : `+${remaining} more`}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
