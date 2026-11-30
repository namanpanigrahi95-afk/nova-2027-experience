export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 [perspective:1200px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-[10%] top-[20%] size-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 -ml-[22rem] -mt-[22rem] size-[44rem] [transform-style:preserve-3d]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="absolute inset-0 animate-float3d rounded-full border border-primary/40"
              style={{ inset: `${i * 4}rem`, animationDelay: `${i * -3}s`, borderColor: i === 1 ? "var(--accent)" : undefined, opacity: 0.6 - i * 0.12 }} />
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>
      <div className="relative text-center">
        <p className="animate-rise font-display text-xs tracking-[0.5em] text-accent uppercase">You are invited · March 18–20, 2027</p>
        <h1 className="mt-6 animate-rise font-display text-6xl font-black leading-none text-gradient-silver [animation-delay:.1s] sm:text-8xl lg:text-9xl">
          NOVA <span className="text-gradient-brand">2027</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl animate-rise text-lg text-muted-foreground [animation-delay:.2s]">Experience the Future of Creativity — three days of 3D, motion and real-time artistry.</p>
        <div className="mt-10 flex animate-rise flex-wrap justify-center gap-4 [animation-delay:.3s]">
          <a href="#rsvp" className="rounded-full bg-gradient-brand px-8 py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:brightness-110">Register Now</a>
          <a href="#details" className="rounded-full border border-border px-8 py-3.5 font-semibold transition hover:border-accent hover:text-accent">Event Details</a>
        </div>
      </div>
    </section>
  );
}
