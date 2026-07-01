"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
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
import { cn } from "@/lib/utils";
import { ProviderLogo } from "./provider-logo";
import { HugeiconsIcon } from "@hugeicons/react";
import { Check, Tick02Icon } from "@hugeicons/core-free-icons";
import { ProviderCatalogEntry } from "@/lib/tmdb-provider-catalog";

export function SubscriptionPicker({
  catalog,
  subscribedIds,
  onToggle,
}: {
  catalog: ProviderCatalogEntry[];
  subscribedIds: number[];
  onToggle: (providerId: number) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          My services
          {subscribedIds.length > 0 && (
            <Badge variant="secondary" className="px-1.5 font-normal">
              {subscribedIds.length}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="end">
        <Command>
          <CommandInput placeholder="Search a service..." />
          <CommandList>
            <CommandEmpty>No service found.</CommandEmpty>
            <CommandGroup>
              {catalog.map((provider) => {
                const checked = subscribedIds.includes(provider.provider_id);
                return (
                  <CommandItem
                    key={provider.provider_id}
                    value={provider.provider_name}
                    onSelect={() => onToggle(provider.provider_id)}
                    className="gap-2"
                  >
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      strokeWidth={2}
                      className={cn(
                        "h-4 w-4",
                        checked ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <ProviderLogo
                      logoPath={provider.logo_path}
                      name={provider.provider_name}
                      size={20}
                    />
                    {provider.provider_name}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
