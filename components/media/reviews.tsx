import { getReviews } from "@/lib/tmdb";
import { Section } from "../Section";
import {
  MessageMultiple01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { formatReviewDate } from "@/lib/utils";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";

export async function Reviews({
  mediaId,
  isMovie,
}: {
  mediaId: string;
  isMovie: boolean;
}) {
  const reviews = await getReviews(isMovie ? "movie" : "tv", mediaId);

  if (reviews.results.length != 0)
    return (
      <Section title="Reviews" icon={MessageMultiple01Icon}>
        <Carousel
          opts={{
            align: "start",
          }}
        >
          <CarouselContent className="p-0.5">
            {reviews.results.map((review) => (
              <CarouselItem key={review.id} className="basis-1/3">
                <Card className="flex h-full flex-col gap-2">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <Avatar size="default">
                      <AvatarImage
                        src={
                          review.author_details.avatar_path
                            ? review.author_details.avatar_path.startsWith(
                                "/https",
                              )
                              ? review.author_details.avatar_path.slice(1)
                              : `https://image.tmdb.org/t/p/w185${review.author_details.avatar_path}`
                            : undefined
                        }
                      />
                      <AvatarFallback>
                        <HugeiconsIcon icon={UserCircleIcon} />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <CardTitle>{review.author}</CardTitle>
                      <CardDescription>
                        {formatReviewDate(review.updated_at)}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent
                    className="line-clamp-4 flex-1"
                    dangerouslySetInnerHTML={{
                      __html: review.content,
                    }}
                  ></CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </Section>
    );
}
