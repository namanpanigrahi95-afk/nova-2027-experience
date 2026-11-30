import { lazy, Suspense, useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Ticket, Shirt } from "lucide-react";
import { timeLeft } from "@/lib/countdown";
import { Reveal, TiltCard, Icon3D } from "./About";

const ClockScene = lazy(() => import("./ClockScene"));

function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const t = now === null ? null : timeLeft(now);
  const units = [["Days", t?.days], ["Hours", t?.hours], ["Minutes", t?.minutes], ["Seconds", t?.seconds]] as const;
  if (t?.done) return <p className="font-display text-2xl text-gradient-brand">The event has begun!</p>;
  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4" role="timer" aria-label="Countdown to NOVA 2027">
      {units.map(([l, v]) => (
        <div key={l} className="relative overflow-hidden rounded-2xl border border-border bg-card px-2 py-5 text-center backdrop-blur-md">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />
          <div key={v ?? "x"} className="animate-rise font-display text-3xl font-black tabular-nums text-gradient-silver [animation-duration:.4s] sm:text-5xl">
            {v === undefined ? "--" : String(v).padStart(2, "0")}
          </div>
          <div className="mt-2 text-[0.65rem] tracking-[0.25em] text-accent uppercase sm:text-xs">{l}</div>
        </div>
      ))}
    </div>
  );
}

const INFO = [
  { icon: CalendarDays, t: "Date", d: "Saturday, 23 January 2027" },
  { icon: Clock, t: "Time", d: "5 PM to 10 PM IST" },
  { icon: MapPin, t: "Venue", d: "NOVA Experience Centre, Andheri East, Mumbai, Maharashtra", note: "Fictional demonstration venue" },
  { icon: Ticket, t: "Entry Fee", d: "₹499 per person" },
];

export function Details() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <section id="details" className="relative scroll-mt-24 overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute -left-40 top-40 size-[30rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="font-display text-xs tracking-[0.4em] text-accent uppercase">02 · Event Details</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-gradient-silver sm:text-5xl">The countdown to <span className="text-gradient-brand">NOVA 2027</span></h2>
            <p className="mt-5 text-muted-foreground">Doors open at 5 PM IST. Every second brings us closer.</p>
            <div className="mt-8"><Countdown /></div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button onClick={() => document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full bg-gradient-brand px-9 py-4 font-semibold text-primary-foreground shadow-glow transition hover:scale-105 hover:brightness-110">Register Now</button>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Shirt className="size-4 text-accent" />Dress code: <span className="text-foreground">Smart Casual</span></span>
            </div>
          </Reveal>
          <Reveal delay={200} className="relative h-80 sm:h-96 lg:h-[28rem]">
            <div className="absolute inset-12 rounded-full bg-primary/30 blur-3xl" />
            {mounted && <Suspense fallback={null}><ClockScene /></Suspense>}
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INFO.map((c, i) => (
            <Reveal key={c.t} delay={i * 120}>
              <TiltCard>
                <Icon3D icon={c.icon} i={i} />
                <h3 className="mt-5 font-display text-xs tracking-[0.3em] text-silver uppercase">{c.t}</h3>
                <p className="mt-2 font-medium leading-snug">{c.d}</p>
                {c.note && <p className="mt-2 text-xs text-muted-foreground italic">{c.note}</p>}
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
