"use client";

import { useUserStats } from "@/hooks/useUserMedia";
import { Card, CardContent } from "../ui/card";

export function Stats() {
  const stats = useUserStats();

  return (
    <div className="mt-20 grid w-full max-w-4xl gap-4 md:grid-cols-3">
      <Card className="bg-white/5 ring-white/10 backdrop-blur-xl">
        <CardContent>
          <p className="text-4xl font-bold">
            {stats.stats ? stats.stats.mediaCount : "--"}
          </p>
          <p className="mt-2 text-sm text-neutral-400">Movies Watched</p>
        </CardContent>
      </Card>
      <Card className="bg-white/5 ring-white/10 backdrop-blur-xl">
        <CardContent>
          <p className="text-4xl font-bold">--</p>
          <p className="mt-2 text-sm text-neutral-400">Currently Watching</p>
        </CardContent>
      </Card>
      <Card className="bg-white/5 ring-white/10 backdrop-blur-xl">
        <CardContent>
          <p className="text-4xl font-bold">--</p>
          <p className="mt-2 text-sm text-neutral-400">Custom Lists</p>
        </CardContent>
      </Card>
    </div>
  );
}
