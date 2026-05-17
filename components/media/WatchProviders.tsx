import Image from "next/image";
import Link from "next/link";

import { WatchProvidersResponse, WatchProvider } from "@/types/tmdb";

import { Card, CardContent } from "@/components/ui/card";

import { getCountryName, getProviderLogo } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface Props {
  providers: WatchProvidersResponse;
}

export function WatchProviders({ providers }: Props) {
  const countries = Object.entries(providers.results);

  if (countries.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-xl font-semibold">Where to Watch</h3>

      <Tabs defaultValue={countries[0][0]} className="w-full">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0">
          {countries.map(([code]) => (
            <TabsTrigger key={code} value={code}>
              {getCountryName(code)}
            </TabsTrigger>
          ))}
        </TabsList>

        {countries.map(([code, country]) => (
          <TabsContent key={code} value={code} className="mt-6">
            <div className="flex flex-col gap-6">
              {country.flatrate && (
                <ProviderRow title="Streaming" providers={country.flatrate} />
              )}

              {country.free && (
                <ProviderRow title="Free" providers={country.free} />
              )}

              {country.ads && (
                <ProviderRow title="With Ads" providers={country.ads} />
              )}

              {country.rent && (
                <ProviderRow title="Rent" providers={country.rent} />
              )}

              {country.buy && (
                <ProviderRow title="Buy" providers={country.buy} />
              )}

              <Link
                href={country.link}
                target="_blank"
                className="text-sm text-zinc-400 underline"
              >
                View on TMDB
              </Link>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function ProviderRow({
  title,
  providers,
}: {
  title: string;
  providers: WatchProvider[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-medium text-zinc-300">{title}</h4>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
        {providers.map((provider) => (
          <ProviderCard key={provider.provider_id} provider={provider} />
        ))}
      </div>
    </div>
  );
}

function ProviderCard({ provider }: { provider: WatchProvider }) {
  return (
    <Card className="overflow-hidden border-zinc-800 bg-zinc-900/50">
      <CardContent className="flex flex-col items-center gap-2 p-3">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl">
          <Image
            src={getProviderLogo(provider.logo_path)}
            alt={provider.provider_name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>

        <p className="line-clamp-2 text-center text-xs font-medium">
          {provider.provider_name}
        </p>
      </CardContent>
    </Card>
  );
}
