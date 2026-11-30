import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Cpu, Palette, Music, Users } from "lucide-react";

const AboutScene = lazy(() => import("./AboutScene"));

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setSeen(true); o.disconnect(); } }, { threshold: 0.15 });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, seen] as const;
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

export function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateZ(6px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`); el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-primary/50 hover:shadow-glow">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--mx)_var(--my),color-mix(in_oklab,var(--primary)_25%,transparent),transparent_60%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}

const ICON_STYLES = [
  "from-primary via-silver/70 to-accent",
  "from-accent via-silver to-primary",
  "from-silver via-primary to-silver/40",
  "from-primary/80 via-accent/80 to-silver",
];

export function Icon3D({ icon: I, i }: { icon: typeof Cpu; i: number }) {
  return (
    <div className="relative size-14 [perspective:400px]">
      <div className={`absolute inset-0 translate-x-1 translate-y-1.5 rounded-2xl bg-linear-to-br ${ICON_STYLES[i] ?? ""} opacity-40 blur-md`} />
      <div className={`relative grid size-14 place-items-center rounded-2xl border border-silver/40 bg-linear-to-br ${ICON_STYLES[i] ?? ""} shadow-glow transition-transform duration-500 [transform:rotateX(18deg)_rotateY(-18deg)] group-hover:[transform:rotateX(0)_rotateY(0)_scale(1.08)]`}>
        <div className="absolute inset-x-1.5 top-1 h-1/2 rounded-xl bg-linear-to-b from-foreground/45 to-transparent" />
        <I className="relative size-6 text-primary-foreground drop-shadow" strokeWidth={2.2} />
      </div>
    </div>
  );
}

const CARDS = [
  { icon: Cpu, t: "Innovation and Technology", d: "Discover breakthrough tools, immersive tech and ideas shaping tomorrow." },
  { icon: Palette, t: "Creative Experiences", d: "Step into interactive installations, 3D art and motion showcases." },
  { icon: Music, t: "Live Entertainment", d: "Audiovisual performances and live sets that light up the night." },
  { icon: Users, t: "Networking Opportunities", d: "Meet designers, founders and innovators who think beyond limits." },
];

export function About() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="font-display text-xs tracking-[0.4em] text-accent uppercase">01 · About the Event</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-gradient-silver sm:text-5xl">Beyond the <span className="text-gradient-brand">Ordinary</span></h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">NOVA 2027 brings together creative minds, technology enthusiasts, designers and innovators for an unforgettable evening of inspiration, entertainment and meaningful connections.</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {CARDS.map((c, i) => (
              <Reveal key={c.t} delay={150 + i * 120}>
                <TiltCard>
                  <Icon3D icon={c.icon} i={i} />
                  <h3 className="mt-5 font-display text-base font-bold">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={200} className="relative order-first h-[22rem] sm:h-[30rem] lg:order-none lg:h-[38rem]">
          <div className="absolute inset-10 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
          {mounted && <Suspense fallback={null}><AboutScene /></Suspense>}
        </Reveal>
      </div>
    </section>
  );
}
