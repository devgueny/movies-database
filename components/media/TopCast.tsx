import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { CastMember, MovieDetails, TVDetails } from "@/types/tmdb";

import { Card, CardContent } from "@/components/ui/card";

import { TypographySmall } from "../typography/TypographySmall";
import { TypographyH4 } from "../typography/TypographyH4";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ImageNotFound01Icon,
  UserCircle02Icon,
} from "@hugeicons/core-free-icons";
import { Section } from "../Section";

interface Props {
  media: MovieDetails | TVDetails;
}

export function TopCast({ media }: Props) {
  const cast = media.credits?.cast?.slice(0, 12) ?? [];

  if (cast.length === 0) {
    return null;
  }

  return (
    <Section title="Top Cast" icon={UserCircle02Icon}>
      <Carousel
        opts={{
          align: "start",
        }}
      >
        <CarouselContent>
          {cast.map((person) => (
            <CarouselItem
              key={person.id}
              className="basis-1/3 sm:basis-1/4 md:basis-1/6 lg:basis-1/8"
            >
              <CastCard person={person} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Section>
  );
}

function CastCard({ person }: { person: CastMember }) {
  const imageUrl = person.profile_path
    ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
    : null;

  return (
    <Card className="rounded-none border-0! bg-transparent! p-0 ring-0!">
      <CardContent className="flex flex-col items-center gap-2 p-0">
        <div className="relative aspect-2/3 w-full overflow-hidden rounded-2xl">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={person.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 33vw, 15vw"
            />
          ) : (
            <div className="bg-input flex h-full items-center justify-center">
              <HugeiconsIcon icon={ImageNotFound01Icon} />
            </div>
          )}
        </div>

        <div className="flex flex-col items-center gap-1 pb-1 text-center">
          <TypographySmall className="line-clamp-1 font-semibold">
            {person.name}
          </TypographySmall>

          <TypographySmall className="text-muted-foreground line-clamp-1">
            {person.character}
          </TypographySmall>
        </div>
      </CardContent>
    </Card>
  );
}
