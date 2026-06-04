import { Footer } from "@/components/home/footer";
import { SearchCard } from "@/components/search/search-card";
import SearchInput from "@/components/search/search-input";
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { getTrending, searchMulti } from "@/lib/tmdb";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.q?.trim() ?? "";

  const data = query ? await searchMulti(query) : await getTrending();

  return (
    <>
      <div className="flex flex-col gap-4">
        <TypographyH1 className="mb-2">Search</TypographyH1>
        <SearchInput initialQuery={resolvedParams.q || ""} />

        <div className="mt-4 grid grid-cols-7 gap-4">
          {data.results?.map((item) => (
            <SearchCard key={`${item.media_type}-${item.id}`} item={item} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
