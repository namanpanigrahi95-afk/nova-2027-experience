import { useRef, type MouseEvent } from "react";
import { Reveal } from "./About";
import liveMusic from "@/assets/highlights/live-music.jpg";
import artExhibition from "@/assets/highlights/art-exhibition.jpg";
import techShowcase from "@/assets/highlights/tech-showcase.jpg";
import networking from "@/assets/highlights/networking.jpg";
import food from "@/assets/highlights/food-refreshments.jpg";
import photo from "@/assets/highlights/photo-experience.jpg";

const ITEMS = [
  { img: liveMusic, t: "Live Music and Entertainment", d: "Live bands and audiovisual sets that keep the energy high all evening." },
  { img: artExhibition, t: "Interactive 3D Art Exhibition", d: "Walk through glowing installations that respond to your movement." },
  { img: techShowcase, t: "Technology Showcase", d: "Try immersive demos and the tools shaping tomorrow's creative work." },
  { img: networking, t: "Creative Networking", d: "Meet designers, founders and innovators in a relaxed lounge setting." },
  { img: food, t: "Food and Refreshments", d: "Curated bites and signature mocktails served throughout the night." },
  { img: photo, t: "Exclusive Photo Experience", d: "Step into the neon light tunnel and take home a striking portrait." },
];

function HighlightCard({ img, t, d, n }: { img: string; t: string; d: string; n: number }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <article ref={ref} tabIndex={0} onMouseMove={move} onMouseLeave={leave}
      className="group relative overflow-hidden rounded-3xl border border-primary/30 bg-card outline-hidden backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-accent/70 hover:shadow-glow focus-visible:border-accent/70 focus-visible:shadow-glow motion-reduce:transform-none!">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={img} alt={t} width={960} height={720} loading="lazy" decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="font-display text-[0.65rem] tracking-[0.35em] text-accent">{String(n).padStart(2, "0")}</p>
        <h3 className="mt-2 font-display text-lg leading-snug font-bold">{t}</h3>
        <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100">
          <p className="overflow-hidden text-sm leading-relaxed text-muted-foreground"><span className="block pt-2">{d}</span></p>
        </div>
        <div className="mt-4 h-px w-10 bg-gradient-brand transition-[width] duration-500 group-hover:w-full group-focus-visible:w-full" />
      </div>
    </article>
  );
}

export function Highlights() {
  return (
    <section id="highlights" className="relative scroll-mt-24 overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute -right-40 top-32 size-[30rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="font-display text-xs tracking-[0.4em] text-accent uppercase">03 · Highlights</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-gradient-silver sm:text-5xl">An Experience Worth <span className="text-gradient-brand">Remembering</span></h2>
          <p className="mt-5 text-lg text-muted-foreground">Six reasons the evening will stay with you long after the lights go down.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, i) => (
            <Reveal key={it.t} delay={(i % 3) * 120}>
              <HighlightCard {...it} n={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
