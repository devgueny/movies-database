import Image from "next/image";
import { getProviderLogoUrl } from "@/lib/watch-providers";

export function ProviderLogo({
  logoPath,
  name,
  size = 40,
}: {
  logoPath: string;
  name: string;
  size?: number;
}) {
  return (
    <div
      className="ring-border shrink-0 overflow-hidden rounded-lg ring-1 select-none"
      style={{ width: size, height: size }}
    >
      <Image
        src={getProviderLogoUrl(logoPath, "w92")}
        alt={name}
        width={size}
        height={size}
        className="h-full w-full object-cover"
        draggable="false"
        unoptimized
      />
    </div>
  );
}
