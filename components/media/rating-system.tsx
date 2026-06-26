"use client";

import { SmilePlusIcon, StarIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import EmojiPicker, { Theme } from "emoji-picker-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { FieldLabel } from "../ui/field";

interface RatingSystemProps {
  initialRating?: number;
  onRatingChange?: (rating: number) => void;
}

export default function RatingSystem({
  initialRating = 0,
  onRatingChange,
}: RatingSystemProps) {
  const [rating, setRating] = useState<number>(initialRating);
  const [hover, setHover] = useState<number>(0);

  const handleRating = (currentRating: number) => {
    // If the clicked star is already the active rating, reset it to 0
    const nextRating = currentRating === rating ? 0 : currentRating;

    setRating(nextRating);
    if (onRatingChange) {
      onRatingChange(nextRating);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <FieldLabel className="mr-3">Rate</FieldLabel>
      <div className="flex items-center">
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= (hover || rating);

          return (
            <Button
              key={index}
              onClick={() => handleRating(starValue)}
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(0)}
              variant={"ghost"}
              className="cursor-pointer px-0.5 transition-transform duration-150 hover:scale-105 hover:bg-transparent focus:outline-none active:scale-95"
            >
              <HugeiconsIcon
                icon={StarIcon}
                size={24}
                className={`text-black transition-all duration-300 ${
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
      <CustomEmojiPicker onChange={(emoji) => console.log(emoji)} />
    </div>
  );
}

export function CustomEmojiPicker({
  onChange,
}: {
  onChange: (emoji: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon">
          <HugeiconsIcon icon={SmilePlusIcon} strokeWidth={2} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full border-none bg-transparent p-0 shadow-none">
        <EmojiPicker
          height={400}
          searchPlaceHolder="How was it?"
          previewConfig={{
            showPreview: false,
          }}
          // theme={Theme.LIGHT}
          onEmojiClick={(emojiData) => {
            onChange(emojiData.emoji);
            setIsOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
