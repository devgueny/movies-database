import { UserName } from "@/components/home/user-name";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function HomePage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#08080a] text-white">
      {/* 1. Injecting a smooth custom floating animation */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `,
        }}
      />

      {/* 2. Ambient Background Glows */}
      <div className="pointer-events-none absolute top-1/4 left-1/3 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/3 bottom-1/4 h-125 w-125 translate-x-1/2 translate-y-1/2 rounded-full bg-purple-600/10 blur-[140px]" />

      {/* 3. High-Tech Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#16161a_1px,transparent_1px),linear-gradient(to_bottom,#16161a_1px,transparent_1px)] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_40%,transparent_100%)] bg-size-[4rem_4rem] opacity-60" />

      {/* 4. The Orb Centerpiece Container */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        {/* Colorful Outer Aura Behind the Orb */}
        <div className="absolute h-72 w-72 animate-pulse rounded-full bg-linear-to-tr from-purple-600 via-indigo-500 to-cyan-400 opacity-30 blur-[80px] duration-8000 md:h-96 md:w-96" />

        {/* The 3D Black Orb */}
        <div className="animate-float relative flex h-64 w-64 items-center justify-center rounded-full border border-neutral-800/30 bg-linear-to-br from-neutral-800 via-neutral-950 to-black shadow-[inset_10px_10px_25px_rgba(255,255,255,0.12),inset_-15px_-15px_30px_rgba(0,0,0,0.9),0_30px_60px_rgba(0,0,0,0.8)] md:h-80 md:w-80">
          {/* Specular Highlight Reflection (Top Left) */}
          <div className="absolute top-6 left-12 h-10 w-20 rotate-[-25deg] rounded-full bg-linear-to-b from-white/15 to-transparent blur-[1px]" />

          {/* Subtle Rim Light Reflection (Bottom Right) */}
          <div className="absolute right-16 bottom-4 h-6 w-24 rotate-15 rounded-full bg-linear-to-t from-white/5 to-transparent blur-[2px]" />

          {/* Inner Core Deepness */}
          <div className="h-[85%] w-[85%] rounded-full bg-linear-to-tl from-neutral-900/40 to-transparent blur-xs" />
        </div>
      </div>

      <div className="pointer-events-auto relative z-10 max-w-2xl px-6 text-center selection:bg-purple-500/30">
        <span className="mb-6 inline-block rounded-full border border-indigo-800/30 bg-indigo-950/40 px-3 py-1 font-mono text-xs tracking-widest text-indigo-400 uppercase backdrop-blur-sm">
          Movie App
        </span>
        <h1 className="mb-6 bg-linear-to-b from-neutral-50 via-neutral-200 to-neutral-500 bg-clip-text text-5xl font-black tracking-tighter text-transparent drop-shadow-sm md:text-7xl">
          Welcome
          <UserName />!
        </h1>
        <p className="mx-auto mb-8 max-w-md text-base leading-relaxed font-light text-neutral-400 md:text-lg">
          Your ultimate watch history, mastered. Keep track of movies and TV
          shows you love (or despise)!
        </p>
        <Button
          size={"lg"}
          variant={"secondary"}
          className="bg-neutral-50 px-8! py-6! text-black hover:bg-neutral-200"
          asChild
        >
          <Link href={"/discover"}>Explore</Link>
        </Button>
      </div>
    </main>
  );
}
