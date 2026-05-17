import { DiscoverSection } from "@/components/home/DiscoverSection";
import { TypographyH1 } from "@/components/typography/TypographyH1";
import {
  getAnticipatedTV,
  getPopularMovies,
  getPopularTV,
  getTrending,
  getUpcomingMovies,
} from "@/lib/tmdb";
import { ArrowUpRight02Icon } from "@hugeicons/core-free-icons";

export default async function HomePage() {
  const trending = await getTrending();
  const popularMovies = await getPopularMovies();
  const popularTV = await getPopularTV();
  const upcomingMovies = await getUpcomingMovies();
  const anticipatedTV = await getAnticipatedTV();
  console.log(upcomingMovies);

  return (
    <main>
      <div className="grid gap-8">
        <TypographyH1>Discover Movies & TV Shows</TypographyH1>
        <DiscoverSection
          title="Trending"
          icon={ArrowUpRight02Icon}
          results={trending.results}
        />
        <DiscoverSection
          title="Popular Movies"
          icon={ArrowUpRight02Icon}
          results={popularMovies.results}
          mediaType="movie"
        />
        <DiscoverSection
          title="Popular Shows"
          icon={ArrowUpRight02Icon}
          results={popularTV.results}
          mediaType="tv"
        />
        <DiscoverSection
          title="Upcoming Movies"
          icon={ArrowUpRight02Icon}
          results={upcomingMovies.results}
          mediaType="movie"
        />
        <DiscoverSection
          title="Upcoming Shows"
          icon={ArrowUpRight02Icon}
          results={anticipatedTV.results}
          mediaType="tv"
        />
      </div>
    </main>
  );
}
