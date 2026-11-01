"use client";

import { useMediaActions } from "@/hooks/useMediaActions";
import { SmilePlusIcon, StarIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import EmojiPicker from "emoji-picker-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { FieldLabel } from "../ui/field";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

interface RatingSystemProps {
  mediaId: string;
  mediaType: "movie" | "tv";
  mediaEmoji?: string | null;
  mediaRating?: number | null;
}

export default function RatingSystem({
  mediaId,
  mediaType,
  mediaEmoji,
  mediaRating,
}: RatingSystemProps) {
  const actions = useMediaActions();
  const identity = { tmdbId: mediaId, mediaType };

  const currentActiveRating = mediaRating || 0;
  const [hover, setHover] = useState<number>(0);

  const handleRating = async (currentRating: number) => {
    // If the clicked star is already the active rating, reset it to 0
    const nextRating =
      currentRating === currentActiveRating ? 0 : currentRating;

    await actions.saveDetails(identity, { rating: nextRating });
  };

  return (
    <div className="flex items-center gap-1">
      <FieldLabel className="mr-3">Rate</FieldLabel>
      <div className="flex items-center">
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= (hover || currentActiveRating);

          return (
            <Button
              key={index}
              onClick={() => handleRating(starValue)}
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(0)}
              variant={"ghost"}
              className="cursor-pointer px-0.5 transition-transform duration-150 hover:scale-105 hover:bg-transparent! focus:outline-none active:scale-95"
            >
              <HugeiconsIcon
                icon={StarIcon}
                size={24}
                className={`text-foreground transition-all duration-300 ${
                  isFilled
                    ? "fill-current stroke-0"
                    : "fill-transparent stroke-[1.5]"
                }`}
                strokeWidth={2}
              />
            </Button>
          );
        })}
      </div>
      <CustomEmojiPicker
        onChange={async (emoji) =>
          await actions.saveDetails(identity, { emoji: emoji })
        }
        mediaEmoji={mediaEmoji}
      />
    </div>
  );
}

export function CustomEmojiPicker({
  onChange,
  mediaEmoji,
}: {
  onChange: (emoji: string) => void;
  mediaEmoji?: string | null;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="flex items-center justify-center"
        >
          {mediaEmoji ? (
            <p className="text-lg">{mediaEmoji}</p>
          ) : (
            <HugeiconsIcon icon={SmilePlusIcon} strokeWidth={2} />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full border-none bg-transparent p-0 shadow-none">
        <EmojiPicker
          height={400}
          searchPlaceHolder="How was it?"
          previewConfig={{
            showPreview: false,
          }}
          onEmojiClick={(emojiData) => {
            onChange(emojiData.emoji);
            setIsOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
