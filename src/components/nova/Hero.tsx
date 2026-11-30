import { lazy, Suspense, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const HeroScene = lazy(() => import("./HeroScene"));

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[5%] top-1/4 size-[40rem] animate-pulse rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute -left-40 bottom-0 size-[30rem] rounded-full bg-accent/15 blur-3xl" />
      </div>
      <div className="absolute inset-0">{mounted && <Suspense fallback={null}><HeroScene /></Suspense>}</div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,var(--background)_15%,transparent_65%)]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="animate-rise font-display text-xs tracking-[0.5em] text-accent uppercase">You are invited</p>
          <h1 className="mt-5 animate-rise font-display text-6xl font-black leading-none text-gradient-silver [animation-delay:.1s] sm:text-8xl">
            NOVA <span className="text-gradient-brand">2027</span>
          </h1>
          <p className="mt-5 animate-rise font-display text-xl font-medium [animation-delay:.2s] sm:text-2xl">Experience the Future of Creativity</p>
          <p className="mt-4 max-w-lg animate-rise text-lg leading-relaxed text-muted-foreground [animation-delay:.3s]">An extraordinary evening of technology, design, innovation and unforgettable experiences.</p>
          <p className="mt-6 inline-flex animate-rise flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-border px-5 py-2 text-sm glass [animation-delay:.4s]">
            <span>23 January 2027</span><span className="text-primary">|</span><span>5 PM onwards</span><span className="text-primary">|</span><span>Mumbai</span>
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-4 [animation-delay:.5s]">
            <button onClick={go("rsvp")} className="rounded-full bg-gradient-brand px-9 py-4 font-semibold text-primary-foreground shadow-glow transition hover:scale-105 hover:brightness-110">Register Now</button>
            <button onClick={go("details")} className="rounded-full border border-silver/40 px-9 py-4 font-semibold glass transition hover:border-accent hover:text-accent">Explore Event</button>
          </div>
        </div>
      </div>

      <button onClick={go("about")} aria-label="Scroll down" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.3em] text-muted-foreground uppercase">
        <span className="flex h-10 w-6 justify-center rounded-full border border-silver/50 pt-2"><span className="size-1.5 animate-bounce rounded-full bg-accent" /></span>
        <ChevronDown className="size-4 animate-bounce" />
      </button>
    </section>
  );
}
