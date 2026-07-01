/**
 * Helpers for working with the TMDB /watch/providers response.
 *
 * If you already have a `WatchProvidersResponse` type defined elsewhere
 * (e.g. alongside your `getWatchProviders` function), delete the types
 * below and import yours instead — just make sure the shape matches.
 */

export type ProviderType = "flatrate" | "rent" | "buy" | "free" | "ads";

export interface ProviderPrice {
  amount: number;
  currency: string;
  /** Pre-formatted display string, e.g. "$3.99". */
  formatted?: string;
}

export interface TmdbWatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
  display_priority: number;
  /**
   * Not provided by TMDB's /watch/providers endpoint. Populate this yourself
   * (e.g. from a separate pricing source keyed by provider_id + country) if
   * you want rent/buy prices to show up — it's only rendered when present.
   */
  price?: ProviderPrice;
}

export interface CountryWatchOptions {
  link: string;
  flatrate?: TmdbWatchProvider[];
  rent?: TmdbWatchProvider[];
  buy?: TmdbWatchProvider[];
  free?: TmdbWatchProvider[];
  ads?: TmdbWatchProvider[];
}

export interface WatchProvidersResponse {
  id: number;
  results: Record<string, CountryWatchOptions>;
}

export const PROVIDER_TYPE_LABELS: Record<ProviderType, string> = {
  flatrate: "Stream",
  rent: "Rent",
  buy: "Buy",
  free: "Free",
  ads: "Free with ads",
};

const DEFAULT_TYPES: ProviderType[] = [
  "flatrate",
  "free",
  "ads",
  "rent",
  "buy",
];

/** Builds a TMDB image URL for a provider logo. */
export function getProviderLogoUrl(
  logoPath: string,
  size: "w45" | "w92" | "w154" = "w92",
) {
  return `https://image.tmdb.org/t/p/${size}${logoPath}`;
}

/** Converts an ISO 3166-1 country code ("US", "FR"...) to a flag emoji. */
export function countryCodeToFlag(countryCode: string) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

let regionNames: Intl.DisplayNames | null = null;
function getRegionNames() {
  if (!regionNames) {
    regionNames = new Intl.DisplayNames(["en"], { type: "region" });
  }
  return regionNames;
}

/** Converts a country code to a human-readable name ("US" -> "United States"). */
export function getCountryName(countryCode: string) {
  try {
    return getRegionNames().of(countryCode) ?? countryCode;
  } catch {
    return countryCode;
  }
}

export interface ServiceCountryEntry {
  code: string;
  name: string;
  link: string;
  types: ProviderType[];
}

export interface ProviderWithAvailability extends TmdbWatchProvider {
  countries: ServiceCountryEntry[];
}

/**
 * Inverts the TMDB response: instead of country -> providers, returns
 * provider -> countries it's available in (with the offer type per country).
 */
export function groupByService(
  data: WatchProvidersResponse,
  types: ProviderType[] = DEFAULT_TYPES,
): ProviderWithAvailability[] {
  const map = new Map<number, ProviderWithAvailability>();

  for (const [code, countryData] of Object.entries(data.results)) {
    for (const type of types) {
      const providers = countryData[type];
      if (!providers?.length) continue;

      for (const provider of providers) {
        let entry = map.get(provider.provider_id);
        if (!entry) {
          entry = { ...provider, countries: [] };
          map.set(provider.provider_id, entry);
        }

        let country = entry.countries.find((c) => c.code === code);
        if (!country) {
          country = {
            code,
            name: getCountryName(code),
            link: countryData.link,
            types: [],
          };
          entry.countries.push(country);
        }
        if (!country.types.includes(type)) country.types.push(type);
      }
    }
  }

  return Array.from(map.values())
    .map((entry) => ({
      ...entry,
      countries: entry.countries.sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => a.display_priority - b.display_priority);
}

export interface CountryOption {
  code: string;
  name: string;
}

/** Returns every country this title has any availability data for, A-Z. */
export function getAvailableCountries(
  data: WatchProvidersResponse,
): CountryOption[] {
  return Object.keys(data.results)
    .map((code) => ({ code, name: getCountryName(code) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Returns the raw per-type provider lists for one country, if any. */
export function getCountryAvailability(
  data: WatchProvidersResponse,
  countryCode: string,
): CountryWatchOptions | undefined {
  return data.results[countryCode];
}
