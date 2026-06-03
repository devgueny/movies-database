import Image from "next/image";

import { WatchProvider } from "@/types/tmdb";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { getCountryName, getProviderLogo } from "@/lib/utils";

interface Props {
  provider: WatchProvider;
  countries: string[];
}

export function ProviderCard({ provider, countries }: Props) {
  return (
    <Card className="overflow-hidden border-zinc-800 bg-zinc-900/50">
      <CardContent className="flex flex-col gap-3 p-3">
        <div className="flex flex-col items-center gap-2">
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
        </div>

        <div className="flex flex-wrap gap-1">
          {countries.map((country) => (
            <Badge key={country} variant="secondary" className="text-[10px]">
              {getCountryName(country)}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
