import { useState } from "react";
import { Mail, Phone, Instagram } from "lucide-react";
import { Section, GlassCard } from "./Section";
import { Logo } from "./Navbar";

export { About } from "./About";

export { Details } from "./Details";

export { Highlights } from "./Highlights";

export { Poster } from "./Poster";

export function Rsvp() {
  const [sent, setSent] = useState(false);
  const field = "w-full rounded-xl border border-input bg-muted/60 px-4 py-3 outline-hidden transition focus:border-primary focus:shadow-glow";
  return (
    <Section id="rsvp" eyebrow="05 · RSVP" title="Reserve your place">
      <GlassCard className="mx-auto max-w-2xl hover:translate-y-0">
        {sent ? (
          <p className="py-10 text-center font-display text-xl text-gradient-brand">Thank you — your invitation is confirmed.</p>
        ) : (
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label className="grid gap-2 text-sm">Full name<input required className={field} /></label>
            <label className="grid gap-2 text-sm">Email<input required type="email" className={field} /></label>
            <label className="grid gap-2 text-sm sm:col-span-2">Pass type
              <select className={field}><option>General Pass</option><option>Creator Pass</option><option>VIP Experience</option></select>
            </label>
            <button className="mt-2 rounded-full bg-gradient-brand py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 sm:col-span-2">Confirm RSVP</button>
          </form>
        )}
      </GlassCard>
    </Section>
  );
}

export function Contact() {
  return (
    <>
      <Section id="contact" eyebrow="06 · Contact" title="Get in touch">
        <div className="grid gap-6 md:grid-cols-3">
          {[{ icon: Mail, d: "hello@nova2027.events" }, { icon: Phone, d: "+49 30 1234 5678" }, { icon: Instagram, d: "@nova2027" }].map(({ icon: I, d }) => (
            <GlassCard key={d} className="flex items-center gap-4"><I className="size-6 shrink-0 text-accent" /><span className="min-w-0 truncate">{d}</span></GlassCard>
          ))}
        </div>
      </Section>
      <footer className="border-t border-border px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row"><Logo /><p className="text-sm text-muted-foreground">© 2027 NOVA. Experience the Future of Creativity.</p></div>
      </footer>
    </>
  );
}
