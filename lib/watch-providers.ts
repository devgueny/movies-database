import { WatchProvider, WatchProvidersResponse } from "@/types/tmdb";

export type ProviderGroup = {
  provider: WatchProvider;
  countries: string[];
};

export type GroupedProviders = {
  streaming: ProviderGroup[];
  free: ProviderGroup[];
  rent: ProviderGroup[];
};

function addProvider(
  map: Map<number, ProviderGroup>,
  provider: WatchProvider,
  countryCode: string,
) {
  const existing = map.get(provider.provider_id);

  if (existing) {
    if (!existing.countries.includes(countryCode)) {
      existing.countries.push(countryCode);
    }
    return;
  }

  map.set(provider.provider_id, {
    provider,
    countries: [countryCode],
  });
}

export function groupProviders(
  providers: WatchProvidersResponse,
  selectedCountry: string,
): GroupedProviders {
  const streaming = new Map<number, ProviderGroup>();
  const free = new Map<number, ProviderGroup>();
  const rent = new Map<number, ProviderGroup>();

  Object.entries(providers.results).forEach(([countryCode, country]) => {
    country.flatrate?.forEach((provider) =>
      addProvider(streaming, provider, countryCode),
    );

    country.ads?.forEach((provider) =>
      addProvider(streaming, provider, countryCode),
    );

    country.free?.forEach((provider) =>
      addProvider(free, provider, countryCode),
    );

    country.rent?.forEach((provider) =>
      addProvider(rent, provider, countryCode),
    );

    country.buy?.forEach((provider) =>
      addProvider(rent, provider, countryCode),
    );
  });

  const selected = providers.results[selectedCountry];

  return {
    streaming: Array.from(streaming.values()).filter((item) =>
      selected?.flatrate?.some(
        (p) => p.provider_id === item.provider.provider_id,
      ),
    ),

    free: Array.from(free.values()).filter((item) =>
      selected?.free?.some((p) => p.provider_id === item.provider.provider_id),
    ),

    rent: Array.from(rent.values()).filter(
      (item) =>
        selected?.rent?.some(
          (p) => p.provider_id === item.provider.provider_id,
        ) ||
        selected?.buy?.some((p) => p.provider_id === item.provider.provider_id),
    ),
  };
}
