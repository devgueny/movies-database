import { DiscoverSection } from "@/components/home/discover-section";
import { Footer } from "@/components/home/footer";
import { UserName } from "@/components/home/user-name";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getTrending } from "@/lib/tmdb";
import {
  Bookmark01Icon,
  Search01Icon,
  StarsIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

export default async function HomePage() {
  const trending = await getTrending();

  return (
    <main className="relative">
      {/* Ambient background */}
      <div className="pointer-events-none absolute top-0 left-1/4 h-125 w-125 rounded-full bg-indigo-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-150 w-150 rounded-full bg-purple-600/10 blur-[160px]" />

      {/* Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-size-[4rem_4rem] opacity-50 dark:bg-[linear-gradient(to_right,#16161a_1px,transparent_1px),linear-gradient(to_bottom,#16161a_1px,transparent_1px)]" />

      {/* Purple Glow */}
      <div className="pointer-events-none absolute top-0 left-1/4 h-125 w-125 rounded-full bg-violet-500/8 blur-[160px] dark:bg-violet-600/10" />

      {/* Blue Glow */}
      <div className="pointer-events-none absolute right-0 bottom-0 h-125 w-125 rounded-full bg-sky-500/8 blur-[160px] dark:bg-purple-600/10" />

      {/* Fade */}
      <div className="pointer-events-none absolute inset-0 bg-radial-[ellipse_80%_60%_at_50%_20%] from-white/0 via-white/40 to-zinc-50 dark:bg-radial-[at_center] dark:from-transparent dark:via-[#08080a]/20 dark:to-[#08080a]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-24">
        {/* Badge */}
        <div className="mb-6 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1 text-xs font-medium tracking-widest text-indigo-400 uppercase backdrop-blur-sm">
          Free User
        </div>
        {/* Heading */}
        <h1 className="max-w-4xl text-center text-5xl leading-15 font-black tracking-tight md:text-7xl md:leading-20">
          Welcome back,
          <br />
          <span className="text-zinc-900 dark:bg-linear-to-r dark:from-white dark:via-neutral-200 dark:to-neutral-400 dark:bg-clip-text dark:text-transparent">
            <UserName />
          </span>
        </h1>
        {/* Description */}
        <p className="mt-6 max-w-2xl text-center text-lg leading-relaxed text-neutral-400">
          Discover new movies, track every episode, build watchlists, and keep
          your entire viewing history organized in one place.
        </p>
        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="h-12 px-8" asChild>
            <Link href="/discover">
              <HugeiconsIcon icon={Search01Icon} className="mr-2" size={18} />
              Discover
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-12 border-white/10 bg-white/5 px-8 backdrop-blur-sm"
            asChild
          >
            <Link href="/lists">
              <HugeiconsIcon icon={Bookmark01Icon} className="mr-2" size={18} />
              My Lists
            </Link>
          </Button>
        </div>
        {/* Stats */}
        <div className="mt-20 grid w-full max-w-4xl gap-4 md:grid-cols-3">
          <Card className="bg-white/5 ring-white/10 backdrop-blur-xl">
            <CardContent>
              <p className="text-4xl font-bold">245</p>
              <p className="mt-2 text-sm text-neutral-400">Movies Watched</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 ring-white/10 backdrop-blur-xl">
            <CardContent>
              <p className="text-4xl font-bold">38</p>
              <p className="mt-2 text-sm text-neutral-400">
                Currently Watching
              </p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 ring-white/10 backdrop-blur-xl">
            <CardContent>
              <p className="text-4xl font-bold">12</p>
              <p className="mt-2 text-sm text-neutral-400">Custom Lists</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-20">
          <DiscoverSection
            title="Trending right now"
            icon={StarsIcon}
            results={trending.results}
          />
        </div>
        <Footer />
      </div>
    </main>
  );
}
