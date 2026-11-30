import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-xs tracking-[0.4em] text-accent uppercase">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-gradient-silver sm:text-5xl">{title}</h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-7 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow ${className}`}>
      {children}
    </div>
  );
}
