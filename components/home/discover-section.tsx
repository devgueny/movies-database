import MediaCard from "@/components/MediaCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { DisplayMedia } from "@/types/tmdb";
import { IconSvgElement } from "@hugeicons/react";
import { Section } from "../Section";

export function DiscoverSection({
  title,
  icon,
  results,
}: {
  title: string;
  icon: IconSvgElement;
  results: DisplayMedia[];
}) {
  return (
    <Section title={title} icon={icon}>
      <Carousel
        opts={{
          align: "start",
          slidesToScroll: 2,
          loop: true,
        }}
        className="relative w-full"
      >
        <CarouselContent>
          {/* <div className="grid grid-rows-1 gap-4"> */}
          {results.slice(0, 16).map((media, index) => (
            <CarouselItem
              key={media.id}
              className="basis-1/2 pl-4 lg:basis-1/7"
            >
              <MediaCard media={media} priority={index < 4} />
            </CarouselItem>
          ))}
          {/* </div> */}
        </CarouselContent>
      </Carousel>
    </Section>
  );
}
