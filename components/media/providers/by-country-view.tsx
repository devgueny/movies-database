"use client";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  countryCodeToFlag,
  getAvailableCountries,
  getCountryAvailability,
  PROVIDER_TYPE_LABELS,
  type ProviderType,
  type WatchProvidersResponse,
} from "@/lib/watch-providers";
import { Check, ChevronDown } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMemo, useState } from "react";
import { ProviderLogo } from "./provider-logo";
import Link from "next/link";

const SECTION_ORDER: ProviderType[] = [
  "flatrate",
  "free",
  "ads",
  "rent",
  "buy",
];

export function ByCountryView({
  data,
  defaultCountry,
}: {
  data: WatchProvidersResponse;
  /** ISO 3166-1 code to preselect, e.g. "US". Falls back to the first available country. */
  defaultCountry?: string;
}) {
  const countries = useMemo(() => getAvailableCountries(data), [data]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(
    defaultCountry && data.results[defaultCountry]
      ? defaultCountry
      : countries[0]?.code,
  );

  const availability = selected
    ? getCountryAvailability(data, selected)
    : undefined;
  const selectedCountry = countries.find((c) => c.code === selected);

  if (countries.length === 0) {
    return (
      <p className="text-muted-foreground py-10 text-center text-sm">
        No streaming availability found for this title.
      </p>
    );
  }

  console.log({
    defaultCountry,
    countries,
    hasCountryData: defaultCountry ? !!data.results[defaultCountry] : false,
  });

  return (
    <div className="space-y-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between sm:w-64"
          >
            <span className="flex items-center gap-2 truncate">
              {selectedCountry && (
                <span>{countryCodeToFlag(selectedCountry.code)}</span>
              )}
              {selectedCountry?.name ?? "Select a country"}
            </span>
            <HugeiconsIcon
              icon={ChevronDown}
              className="h-4 w-4 shrink-0 opacity-50"
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0">
          <Command>
            <CommandInput placeholder="Search country..." />
            <CommandList>
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {countries.map((country) => (
                  <CommandItem
                    key={country.code}
                    value={country.name}
                    onSelect={() => {
                      setSelected(country.code);
                      setOpen(false);
                    }}
                  >
                    <HugeiconsIcon
                      icon={Check}
                      className={cn(
                        "mr-2 h-4 w-4",
                        selected === country.code ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <span className="mr-2">
                      {countryCodeToFlag(country.code)}
                    </span>
                    {country.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {!availability && (
        <p className="text-muted-foreground text-sm">
          This title isn&apos;t available to stream in {selectedCountry?.name}.
        </p>
      )}

      {availability && (
        <div className="space-y-5">
          {SECTION_ORDER.map((type) => {
            const providers = availability[type];
            if (!providers?.length) return null;
            return (
              <div key={type}>
                <h4 className="text-muted-foreground mb-2 text-sm font-medium">
                  {PROVIDER_TYPE_LABELS[type]}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {providers.map((provider) => (
                    <a
                      key={provider.provider_id}
                      href={availability.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-card hover:bg-accent flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors"
                    >
                      <ProviderLogo
                        logoPath={provider.logo_path}
                        name={provider.provider_name}
                        size={28}
                      />
                      {provider.provider_name}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
