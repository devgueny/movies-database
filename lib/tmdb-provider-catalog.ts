import { tmdbFetch } from "@/lib/tmdb";
import { MediaType } from "@/types/tmdb";

export interface ProviderCatalogEntry {
  provider_id: number;
  provider_name: string;
  logo_path: string;
  display_priorities?: Record<string, number>;
}

interface ProviderCatalogResponse {
  results: ProviderCatalogEntry[];
}

/**
 * Fetches every provider TMDB knows about for a given region — this is the
 * "list all services" endpoint, distinct from the per-title one you already
 * have. Use it to populate the subscription picker once (cache it, it
 * barely changes), not per movie/show.
 */
export async function getProviderCatalog(type: MediaType, region = "US") {
  const data = await tmdbFetch<ProviderCatalogResponse>(
    `/watch/providers/${type}?watch_region=${region}`,
  );

  return data.results.sort((a, b) => {
    const pa = a.display_priorities?.[region] ?? 999;
    const pb = b.display_priorities?.[region] ?? 999;
    return pa - pb;
  });
}
