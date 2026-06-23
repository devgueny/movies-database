import { DiscoverSection } from "@/components/home/discover-section";
import { Footer } from "@/components/home/footer";
import { TypographyH1 } from "@/components/typography/TypographyH1";
import {
  getAnticipatedTV,
  getPopularMovies,
  getPopularTV,
  getTrending,
  getUpcomingMovies,
} from "@/lib/tmdb";
import {
  ArrowUpRight02Icon,
  FavouriteCircleIcon,
} from "@hugeicons/core-free-icons";

export default async function DiscoverPage() {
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
          icon={FavouriteCircleIcon}
          results={popularMovies.results}
        />
        <DiscoverSection
          title="Popular Shows"
          icon={FavouriteCircleIcon}
          results={popularTV.results}
        />
        <DiscoverSection
          title="Upcoming Movies"
          icon={ArrowUpRight02Icon}
          results={upcomingMovies.results}
        />
        <DiscoverSection
          title="Upcoming Shows"
          icon={ArrowUpRight02Icon}
          results={anticipatedTV.results}
        />
      </div>
      <Footer />
    </main>
  );
}
