import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Download, Share2 } from "lucide-react";
import { Reveal } from "./About";
import posterBg from "@/assets/poster/poster-bg.jpg";
import { drawPoster, POSTER_CTA, POSTER_H, POSTER_TEXT, POSTER_W } from "@/lib/poster";
import { downloadBlob, shareOrCopy } from "@/lib/share";

const T = POSTER_TEXT;
const POSTER_LABEL = `Event poster: ${T.title} ${T.year}. ${T.tagline}. ${T.date}, ${T.time}, ${T.place}. ${T.fee}.`;

// fixed positions so the server and the browser render the same markup
const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${((i * 37) % 116) - 8}%`,
  top: `${((i * 53) % 104) - 2}%`,
  size: 3 + (i % 4) * 2,
  z: ((i % 5) - 2) * 45,
  dx: `${((i % 3) - 1) * 14}px`,
  dy: `${-10 - (i % 4) * 8}px`,
  dur: `${6 + (i % 5) * 1.5}s`,
  delay: `${-(i % 7) * 0.9}s`,
  blue: i % 3 === 0,
}));

export function Poster() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const blob = useRef<Blob | null>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const img = new Image();
      img.src = posterBg;
      await Promise.all([
        img.decode(),
        document.fonts.load('900 100px "Orbitron"', "NOVA 2027"),
        document.fonts.load('700 40px "Orbitron"'),
        document.fonts.load('500 40px "Orbitron"'),
        document.fonts.load('500 40px "Inter"', T.time),
        document.fonts.load('600 40px "Inter"', T.fee),
      ].map((p) => Promise.resolve(p).catch(() => undefined)));
      const el = canvas.current;
      const ctx = el?.getContext("2d");
      if (cancelled || !el || !ctx) return;
      drawPoster(ctx, img);
      el.toBlob((b) => {
        if (cancelled || !b) return;
        blob.current = b;
        setReady(true);
      }, "image/png");
    })();
    return () => { cancelled = true; };
  }, []);

  const move = (e: MouseEvent) => {
    const el = tilt.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${-y * 12}deg) rotateY(${x * 16}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { if (tilt.current) tilt.current.style.transform = ""; };

  const download = () => {
    if (!blob.current) return;
    downloadBlob(blob.current, "nova-2027-poster.png");
    setStatus("Poster saved as a PNG image.");
  };

  const share = async () => {
    const url = `${window.location.origin}/`;
    const result = await shareOrCopy(
      { title: `${T.title} ${T.year} – ${T.tagline}`, text: `Join me at NOVA 2027: ${T.date}, ${T.time}, ${T.place}.`, url },
      {
        share: typeof navigator.share === "function" ? (d) => navigator.share(d) : undefined,
        copy: navigator.clipboard ? (t) => navigator.clipboard.writeText(t) : undefined,
      },
    );
    setStatus(result === "copied" ? "Link copied. Paste it anywhere to share." : result === "unavailable" ? `Copy this link to share: ${url}` : "");
  };

  const btn = "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-semibold transition hover:scale-105 disabled:cursor-wait disabled:opacity-60 disabled:hover:scale-100";

  return (
    <section id="poster" className="relative scroll-mt-24 overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute -left-40 top-24 size-[32rem] rounded-full bg-primary/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="font-display text-xs tracking-[0.4em] text-accent uppercase">04 · Digital Poster</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-gradient-silver sm:text-5xl">Take the invite <span className="text-gradient-brand">with you</span></h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">Save the official NOVA 2027 poster and post it to your Instagram Story or WhatsApp status. It is sized 9:16, so it fills a phone screen edge to edge.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button type="button" onClick={download} disabled={!ready} className={`${btn} bg-gradient-brand text-primary-foreground shadow-glow hover:brightness-110`}>
              <Download className="size-5" />Download Poster as PNG
            </button>
            <button type="button" onClick={share} className={`${btn} border border-silver/40 bg-card text-foreground backdrop-blur-md hover:border-accent hover:shadow-glow`}>
              <Share2 className="size-5" />Share Event
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm break-all text-accent">{status}</p>
        </Reveal>

        <Reveal delay={150}>
          <div onMouseMove={move} onMouseLeave={leave} className="mx-auto w-full max-w-[22rem] px-4 py-6 [perspective:1200px]">
            <div ref={tilt} className="relative transition-transform duration-300 ease-out [transform-style:preserve-3d] motion-reduce:transform-none!">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-brand opacity-25 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-primary/40 shadow-glow">
                <canvas ref={canvas} width={POSTER_W} height={POSTER_H} role="img" aria-label={POSTER_LABEL} data-ready={ready || undefined}
                  className="block aspect-[9/16] w-full bg-background" />
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="animate-sheen absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-foreground/25 to-transparent" />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,30%),color-mix(in_oklab,var(--foreground)_18%,transparent),transparent_45%)]" />
                <button type="button" aria-label="Register Now" onClick={() => document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" })}
                  className="absolute rounded-full outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                  style={{ left: `${(POSTER_CTA.x / POSTER_W) * 100}%`, top: `${(POSTER_CTA.y / POSTER_H) * 100}%`, width: `${(POSTER_CTA.w / POSTER_W) * 100}%`, height: `${(POSTER_CTA.h / POSTER_H) * 100}%` }} />
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
                {PARTICLES.map((p, i) => (
                  <span key={i} className={`animate-drift absolute rounded-full ${p.blue ? "bg-accent" : "bg-primary"} shadow-glow`}
                    style={{ left: p.left, top: p.top, width: p.size, height: p.size, transform: `translateZ(${p.z}px)`, animationDuration: p.dur, animationDelay: p.delay, "--dx": p.dx, "--dy": p.dy } as CSSProperties} />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
