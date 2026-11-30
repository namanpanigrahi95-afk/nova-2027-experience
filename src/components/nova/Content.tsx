import { useState } from "react";
import { Calendar, MapPin, Clock, Sparkles, Box, Film, Cpu, Mail, Phone, Instagram } from "lucide-react";
import { Section, GlassCard } from "./Section";
import { Logo } from "./Navbar";

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Where motion meets imagination">
      <div className="grid gap-10 lg:grid-cols-2">
        <p className="text-lg leading-relaxed text-muted-foreground">NOVA 2027 gathers the world's boldest motion designers, 3D artists and creative technologists for an immersive celebration of what's next. Expect live renders, projection-mapped stages and conversations that reshape the craft.</p>
        <div className="grid grid-cols-3 gap-4">
          {[["60+", "Speakers"], ["3", "Days"], ["2K", "Creators"]].map(([n, l]) => (
            <GlassCard key={l} className="text-center"><div className="font-display text-3xl font-bold text-gradient-brand">{n}</div><div className="mt-1 text-sm text-muted-foreground">{l}</div></GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Details() {
  const items = [
    { icon: Calendar, t: "Date", d: "March 18–20, 2027" },
    { icon: Clock, t: "Time", d: "10:00 AM – 11:00 PM daily" },
    { icon: MapPin, t: "Venue", d: "Halo Pavilion, Berlin" },
  ];
  return (
    <Section id="details" eyebrow="02 · Event Details" title="Mark your calendar">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map(({ icon: I, t, d }) => (
          <GlassCard key={t}><I className="size-7 text-accent" /><h3 className="mt-5 font-display text-sm tracking-widest text-silver uppercase">{t}</h3><p className="mt-2 text-xl font-medium">{d}</p></GlassCard>
        ))}
      </div>
    </Section>
  );
}

export function Highlights() {
  const items = [
    { icon: Box, t: "Live 3D Stage", d: "Watch artists sculpt worlds in real time on a 30m LED wall." },
    { icon: Film, t: "Motion Showcase", d: "A curated screening of the year's most daring motion work." },
    { icon: Cpu, t: "AI & Real-Time Labs", d: "Hands-on workshops in generative tools and game engines." },
    { icon: Sparkles, t: "Afterglow Night", d: "Projection-mapped closing party with audiovisual sets." },
  ];
  return (
    <Section id="highlights" eyebrow="03 · Highlights" title="Moments you won't forget">
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map(({ icon: I, t, d }) => (
          <GlassCard key={t} className="group">
            <div className="grid size-12 place-items-center rounded-xl bg-gradient-brand shadow-glow transition-transform duration-500 group-hover:rotate-12"><I className="size-6 text-primary-foreground" /></div>
            <h3 className="mt-5 font-display text-xl font-bold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

export function Rsvp() {
  const [sent, setSent] = useState(false);
  const field = "w-full rounded-xl border border-input bg-muted/60 px-4 py-3 outline-hidden transition focus:border-primary focus:shadow-glow";
  return (
    <Section id="rsvp" eyebrow="04 · RSVP" title="Reserve your place">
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
      <Section id="contact" eyebrow="05 · Contact" title="Get in touch">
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
