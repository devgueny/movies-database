"use client";

import { useRouter, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";

export default function SearchInput({
  initialQuery,
}: {
  initialQuery: string;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (term: string) => {
    const params = new URLSearchParams();
    if (term) {
      params.set("q", term);
    } else {
      params.delete("q");
    }
    // Updates the URL, which triggers the Server Component to re-fetch data
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <Input
      placeholder="Search movies, shows, and people..."
      defaultValue={initialQuery}
      onChange={(e) => handleSearch(e.target.value)}
      autoFocus
    />
  );
}
