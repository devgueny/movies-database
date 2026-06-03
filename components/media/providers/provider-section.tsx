import { ProviderGroup } from "@/lib/watch-providers";

import { ProviderCard } from "./provider-card";

interface Props {
  title: string;
  providers: ProviderGroup[];
}

export function ProviderSection({ title, providers }: Props) {
  if (!providers.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-medium text-zinc-300">{title}</h4>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
        {providers.map((item) => (
          <ProviderCard
            key={item.provider.provider_id}
            provider={item.provider}
            countries={item.countries}
          />
        ))}
      </div>
    </div>
  );
}
