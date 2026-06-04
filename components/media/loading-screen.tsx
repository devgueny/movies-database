import { HugeiconsIcon } from "@hugeicons/react";
import { Spinner } from "../ui/spinner";
import { Popcorn } from "@hugeicons/core-free-icons";

export function LoadingScreen() {
  return (
    <div className="flex h-[85vh] flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        <svg
          className="text-accent-foreground absolute h-24 w-24 animate-spin"
          viewBox="0 0 50 50"
        >
          <circle
            className="opacity-25"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          ></circle>
          <circle
            className="opacity-100"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="30 150"
            strokeLinecap="round"
          ></circle>
        </svg>

        <div className="animate-jiggle text-6xl">
          <HugeiconsIcon icon={Popcorn} size={36} strokeWidth={2} />
        </div>
      </div>

      <p className="mt-10 animate-pulse font-semibold tracking-widest">
        Popping your popcorn...
      </p>
    </div>
  );
}
