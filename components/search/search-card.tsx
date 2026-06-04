import { SearchResult } from "@/types/tmdb";
import MediaCard from "../MediaCard";

export function SearchCard({ item }: { item: SearchResult }) {
  switch (item.media_type) {
    case "movie":
      return <MediaCard media={item} />;

    case "tv":
      return <MediaCard media={item} />;

    // case "person":
    //   return (
    //     <PersonCard
    //       person={item}
    //     />
    //   );
  }
}
