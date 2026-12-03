import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowUp, ArrowUpRight, CheckCircle2, Instagram, Linkedin, Mail, MapPin, Send, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "./About";
import { Section } from "./Section";
import { SECTIONS } from "./sections";

type Enquiry = { name: string; email: string; message: string };

export function Contact() {
  const [preview, setPreview] = useState<Enquiry | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm<Enquiry>();
  const emailEnquiry = () => {
    setPreview(null);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
      setFocus("email");
    });
  };

  return (
    <>
      <Section id="contact" eyebrow="06 · Contact" title="Let’s Connect">
        <Reveal className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">Questions about the evening? Start a conversation with NOVA.</p>
            <dl className="mt-9 space-y-7">
              <div className="flex gap-4 border-b border-border pb-7">
                <MapPin className="mt-1 size-6 shrink-0 text-accent" />
                <div><dt className="font-semibold">Event location</dt><dd className="mt-2 leading-relaxed text-muted-foreground">Andheri East, Mumbai,<br />Maharashtra, India</dd><dd className="mt-2 text-xs text-muted-foreground">Demonstration event · fictional venue</dd></div>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 size-6 shrink-0 text-accent" />
                <div className="min-w-0"><dt className="font-semibold">Email enquiries</dt><dd className="mt-2 break-all text-muted-foreground">enquiries@nova.example.invalid</dd><dd className="mt-2 text-xs text-muted-foreground">Placeholder only · not a working email address</dd>
                  <Button variant="link" onClick={emailEnquiry} className="mt-3 h-auto p-0 text-accent">Email enquiry preview <ArrowUpRight /></Button>
                </div>
              </div>
            </dl>
            <div className="mt-9">
              <h3 className="text-sm font-semibold">Social media</h3>
              <div className="mt-3 flex gap-3">
                {[{ icon: Instagram, label: "Instagram" }, { icon: Linkedin, label: "LinkedIn" }, { icon: Youtube, label: "YouTube" }].map(({ icon: Icon, label }) => (
                  <span key={label} title={`${label} — placeholder, no account connected`}>
                    <Button variant="outline" size="icon" disabled aria-label={`${label} placeholder — no account connected`} className="size-11 border-primary/30 bg-card"><Icon /></Button>
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Placeholder icons · no social accounts connected</p>
            </div>
          </div>

          <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <h3 className="font-display text-xl font-bold text-silver">Contact enquiry</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Demonstration only. Nothing is sent or saved. Please use sample details.</p>
            {preview ? (
              <div role="status" className="animate-rise mt-7 space-y-5">
                <CheckCircle2 className="size-10 text-accent" />
                <h4 className="font-display text-lg font-semibold">Enquiry preview ready</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">No enquiry or email has been sent. These details have not been stored.</p>
                <dl className="space-y-4 border-y border-border py-5 text-sm">
                  <div><dt className="text-muted-foreground">Name</dt><dd className="mt-1 break-words">{preview.name}</dd></div>
                  <div><dt className="text-muted-foreground">Email</dt><dd className="mt-1 break-all">{preview.email}</dd></div>
                  <div><dt className="text-muted-foreground">Message</dt><dd className="mt-1 whitespace-pre-wrap break-words">{preview.message}</dd></div>
                </dl>
                <Button variant="outline" onClick={() => { reset(); setPreview(null); }}>New demo enquiry</Button>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={handleSubmit(setPreview)} className="mt-7 grid gap-5">
                <label className="grid gap-2 text-sm font-medium">Full Name
                  <Input {...register("name", { validate: value => value.trim().length > 1 || "Enter your name." })} maxLength={100} placeholder="Alex Morgan" autoComplete="off" className="h-12 bg-card" aria-invalid={!!errors.name} aria-describedby={errors.name ? "enquiry-name-error" : undefined} />
                  {errors.name && <span id="enquiry-name-error" role="alert" className="text-destructive">{errors.name.message}</span>}
                </label>
                <label className="grid gap-2 text-sm font-medium">Email Address
                  <Input {...register("email", { validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || "Enter a valid email address." })} maxLength={255} type="email" placeholder="alex@example.com" autoComplete="off" className="h-12 bg-card" aria-invalid={!!errors.email} aria-describedby={errors.email ? "enquiry-email-error" : undefined} />
                  {errors.email && <span id="enquiry-email-error" role="alert" className="text-destructive">{errors.email.message}</span>}
                </label>
                <label className="grid gap-2 text-sm font-medium">Your Message
                  <Textarea {...register("message", { validate: value => value.trim().length > 0 || "Enter your enquiry." })} maxLength={2000} rows={5} placeholder="I’d like to know more about the event…" className="resize-y bg-card" aria-invalid={!!errors.message} aria-describedby={errors.message ? "enquiry-message-error" : undefined} />
                  {errors.message && <span id="enquiry-message-error" role="alert" className="text-destructive">{errors.message.message}</span>}
                </label>
                <Button type="submit" size="lg" className="h-12 bg-gradient-brand shadow-glow">Preview Enquiry <Send /></Button>
              </form>
            )}
          </div>
        </Reveal>
      </Section>

      <footer className="nova-footer relative overflow-hidden border-t border-border px-6 pb-8 pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className={`footer-particle footer-particle-${i % 4} absolute size-1 rounded-full bg-accent/40 animate-drift`} />)}
        </div>
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
            <div>
              <a href="#home" aria-label="NOVA 2027 home" className="inline-flex items-center gap-4">
                <span aria-hidden="true" className="nova-footer-logo grid size-14 place-items-center rounded-lg border border-silver/40 bg-gradient-brand font-display text-3xl font-black text-primary-foreground">N</span>
                <span className="font-display text-2xl font-black text-gradient-silver">NOVA <span className="text-accent">2027</span></span>
              </a>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">Experience the Future of Creativity.</p>
              <p className="mt-2 text-xs text-muted-foreground">23 January 2027 · Mumbai</p>
            </div>
            <nav aria-label="Footer navigation">
              <h3 className="mb-5 text-sm font-semibold text-silver">Quick navigation</h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                {[...SECTIONS, { id: "poster", label: "Digital Poster" }].map(section => <li key={section.id}><a href={`#${section.id}`} className="text-sm text-muted-foreground transition-colors hover:text-accent focus-visible:outline-accent">{section.label}</a></li>)}
              </ul>
            </nav>
          </div>
          <div className="mt-12 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm text-muted-foreground">Copyright © 2027 NOVA Events</p><p className="mt-2 text-xs text-muted-foreground">Demonstration website · contact details and social icons are placeholders.</p></div>
            <Button asChild variant="outline" className="w-fit shrink-0 border-primary/40 bg-card"><a href="#home">Back to Top <ArrowUp /></a></Button>
          </div>
        </div>
      </footer>
    </>
  );
}