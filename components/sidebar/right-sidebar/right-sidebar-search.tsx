import MediaCardSearch from "@/components/media-card-search";
import { TypographyH4 } from "@/components/typography/TypographyH4";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRightSidebarOpen } from "@/context/right-sidebar-open-context";
import { getTrending, searchMulti } from "@/lib/tmdb";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useState } from "react";

export function RightSidebarSearch() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState<{ results?: any[] }>({ results: [] });
  const [loading, setLoading] = useState(false);

  const { setRightSidebarOpen } = useRightSidebarOpen();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Assuming searchMulti and getTrending are either Client-safe fetches
        // or Next.js Server Actions ('use server')
        const res = query.trim()
          ? await searchMulti(query.trim())
          : await getTrending();

        setData(res || { results: [] });
      } catch (error) {
        console.error("Error fetching TMDB data:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce: Wait 300ms after the user stops typing before making the API call
    const delayDebounceFn = setTimeout(() => {
      fetchData();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="flex flex-col gap-4">
      <Button
        onClick={() => setRightSidebarOpen(false)}
        size={"icon-sm"}
        variant="ghost"
        className="absolute top-4 right-5"
      >
        <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
      </Button>
      <TypographyH4>Search</TypographyH4>
      <Input
        placeholder="Search movies, shows, and people..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />

      <div className="mt-4 grid grid-cols-1 gap-4">
        {loading ? (
          <></>
        ) : (
          data.results?.map((item) => (
            <MediaCardSearch
              key={`${item.media_type}-${item.id}`}
              media={item}
            />
          ))
        )}

        {!loading && data.results?.length === 0 && query.trim() && (
          <p className="text-muted-foreground text-sm">No results found.</p>
        )}
      </div>
    </div>
  );
}
