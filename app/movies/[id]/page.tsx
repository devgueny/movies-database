import { MediaDisplay } from "@/components/media/media-display";
import MoviePoster from "@/components/MediaPoster";
import { TypographyH1 } from "@/components/typography/TypographyH1";
import { getMediaDetails } from "@/lib/tmdb";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function MoviePage({ params }: Props) {
  const { id } = await params;

  const movie = await getMediaDetails("movie", id);

  return <MediaDisplay media={movie} />;
}
