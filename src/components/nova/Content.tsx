import { Mail, Phone, Instagram } from "lucide-react";
import { Section, GlassCard } from "./Section";
import { Logo } from "./Navbar";

export { About } from "./About";

export { Details } from "./Details";

export { Highlights } from "./Highlights";

export { Poster } from "./Poster";

export { Rsvp } from "./Rsvp";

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
