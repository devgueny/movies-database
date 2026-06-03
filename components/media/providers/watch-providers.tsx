"use client";

import { useMemo, useState } from "react";

import { WatchProvidersResponse } from "@/types/tmdb";

import { groupProviders } from "@/lib/watch-providers";
import { getCountryName } from "@/lib/utils";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ProviderSection } from "./provider-section";

interface Props {
  providers: WatchProvidersResponse;
}

export function WatchProviders({ providers }: Props) {
  const countries = Object.keys(providers.results);

  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  const grouped = useMemo(
    () => groupProviders(providers, selectedCountry),
    [providers, selectedCountry],
  );

  if (!countries.length) {
    return null;
  }

  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-xl font-semibold">Where to Watch</h3>

      <Select value={selectedCountry} onValueChange={setSelectedCountry}>
        <SelectTrigger className="w-60">
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          {countries.map((country) => (
            <SelectItem key={country} value={country}>
              {getCountryName(country)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Tabs defaultValue="streaming">
        <TabsList>
          <TabsTrigger value="streaming">Streaming</TabsTrigger>

          <TabsTrigger value="free">Free</TabsTrigger>

          <TabsTrigger value="rent">Rent / Buy</TabsTrigger>
        </TabsList>

        <TabsContent value="streaming" className="mt-6">
          <ProviderSection
            title={`Streaming in ${getCountryName(selectedCountry)}`}
            providers={grouped.streaming}
          />
        </TabsContent>

        <TabsContent value="free" className="mt-6">
          <ProviderSection
            title={`Free in ${getCountryName(selectedCountry)}`}
            providers={grouped.free}
          />
        </TabsContent>

        <TabsContent value="rent" className="mt-6">
          <ProviderSection
            title={`Rent / Buy in ${getCountryName(selectedCountry)}`}
            providers={grouped.rent}
          />
        </TabsContent>
      </Tabs>
    </section>
  );
}
