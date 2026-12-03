import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Mail,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Ticket,
  User,
  Users,
} from "lucide-react";
import { GlassCard, Section } from "./Section";
import { Reveal } from "./About";
import {
  formatPrice,
  registrationSchema,
  registrationTotal,
  TICKETS,
  ticketById,
  type Registration,
} from "@/lib/registration";

const field =
  "w-full rounded-xl border border-input bg-muted/60 px-4 py-3 text-foreground outline-hidden transition placeholder:text-muted-foreground/70 focus:border-primary focus:shadow-glow aria-invalid:border-destructive";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return <p id={id} role="alert" className="text-sm text-destructive">{message}</p>;
}

export function Rsvp() {
  const [confirmation, setConfirmation] = useState<Registration | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Registration>({
    resolver: zodResolver(registrationSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      guests: 1,
      ticketType: "standard",
      specialRequests: "",
    },
  });

  const guests = watch("guests");
  const ticketType = watch("ticketType");
  const selectedTicket = ticketById(ticketType);
  const safeGuests = Number.isFinite(guests) && guests > 0 ? guests : 0;
  const total = registrationTotal(ticketType, safeGuests);

  const startAgain = () => {
    reset();
    setConfirmation(null);
  };

  return (
    <Section id="rsvp" eyebrow="05 · RSVP" title="Be Part of the Experience">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-spin-slow absolute -right-24 top-20 size-72 rounded-full border-[18px] border-primary/15 border-t-accent/45 shadow-glow sm:size-96" />
        <div className="animate-float3d absolute -left-12 bottom-16 size-28 rounded-3xl border border-accent/30 bg-accent/10 opacity-60 blur-[1px]" />
        <div className="absolute left-1/4 top-1/3 size-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <Reveal className="relative mx-auto max-w-4xl">
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-4 text-sm leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" />
          <p><strong className="font-semibold text-foreground">Demonstration only.</strong> This form shows the registration experience, but does not save or send your details and does not collect payment.</p>
        </div>

        <GlassCard className="relative overflow-hidden p-5 hover:translate-y-0 sm:p-8">
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-brand" />
          {confirmation ? (
            <div className="animate-rise py-2 text-center">
              <div className="mx-auto grid size-20 place-items-center rounded-full border border-accent/40 bg-accent/10 shadow-glow">
                <CheckCircle2 className="size-10 text-accent" />
              </div>
              <p className="mt-6 font-display text-xs tracking-[0.3em] text-accent uppercase">Demonstration confirmation</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-gradient-silver sm:text-3xl">Your registration preview is ready</h3>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Thanks, {confirmation.fullName}. No registration has been saved, no confirmation has been sent and no payment has been taken.</p>

              <dl className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                {[
                  { icon: Mail, label: "Email", value: confirmation.email },
                  { icon: Phone, label: "Mobile", value: confirmation.mobile },
                  { icon: Users, label: "Attendees", value: `${confirmation.guests} ${confirmation.guests === 1 ? "person" : "people"} (including you)` },
                  { icon: Ticket, label: "Ticket", value: `${ticketById(confirmation.ticketType).name} · ${formatPrice(ticketById(confirmation.ticketType).price)} each` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4">
                    <Icon className="mt-0.5 size-5 shrink-0 text-accent" />
                    <div className="min-w-0"><dt className="text-xs tracking-wider text-muted-foreground uppercase">{label}</dt><dd className="mt-1 break-words font-medium">{value}</dd></div>
                  </div>
                ))}
                {confirmation.specialRequests && (
                  <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 sm:col-span-2">
                    <MessageSquareText className="mt-0.5 size-5 shrink-0 text-accent" />
                    <div><dt className="text-xs tracking-wider text-muted-foreground uppercase">Special requests</dt><dd className="mt-1 whitespace-pre-wrap break-words">{confirmation.specialRequests}</dd></div>
                  </div>
                )}
              </dl>

              <div className="mt-6 rounded-2xl border border-primary/35 bg-primary/10 p-5">
                <p className="text-sm text-muted-foreground">Demonstration total</p>
                <p className="mt-1 font-display text-3xl font-black text-gradient-brand">{formatPrice(registrationTotal(confirmation.ticketType, confirmation.guests))}</p>
                <p className="mt-1 text-xs text-muted-foreground">No payment has been collected.</p>
              </div>
              <button type="button" onClick={startAgain} className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-silver/40 px-6 py-3 font-semibold transition hover:border-accent hover:shadow-glow">
                <ArrowLeft className="size-4" />Make another demo registration
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit(setConfirmation)} className="grid gap-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid content-start gap-2 text-sm font-medium">
                  <span className="inline-flex items-center gap-2"><User className="size-4 text-accent" />Full Name</span>
                  <input {...register("fullName")} autoComplete="name" maxLength={100} placeholder="Your full name" className={field} aria-invalid={!!errors.fullName} aria-describedby="fullName-error" />
                  <FieldError id="fullName-error" message={errors.fullName?.message} />
                </label>
                <label className="grid content-start gap-2 text-sm font-medium">
                  <span className="inline-flex items-center gap-2"><Mail className="size-4 text-accent" />Email Address</span>
                  <input {...register("email")} type="email" inputMode="email" autoComplete="email" maxLength={255} placeholder="you@example.com" className={field} aria-invalid={!!errors.email} aria-describedby="email-error" />
                  <FieldError id="email-error" message={errors.email?.message} />
                </label>
                <label className="grid content-start gap-2 text-sm font-medium">
                  <span className="inline-flex items-center gap-2"><Phone className="size-4 text-accent" />Mobile Number</span>
                  <input {...register("mobile")} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" className={field} aria-invalid={!!errors.mobile} aria-describedby="mobile-error" />
                  <FieldError id="mobile-error" message={errors.mobile?.message} />
                </label>
                <label className="grid content-start gap-2 text-sm font-medium">
                  <span className="inline-flex items-center gap-2"><Users className="size-4 text-accent" />Number of Guests</span>
                  <input {...register("guests", { valueAsNumber: true })} type="number" inputMode="numeric" min={1} max={20} step={1} className={field} aria-invalid={!!errors.guests} aria-describedby="guests-help guests-error" />
                  <span id="guests-help" className="text-xs font-normal text-muted-foreground">Total attendees, including you (1–20).</span>
                  <FieldError id="guests-error" message={errors.guests?.message} />
                </label>
              </div>

              <fieldset>
                <legend className="inline-flex items-center gap-2 text-sm font-medium"><Ticket className="size-4 text-accent" />Ticket Type</legend>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  {TICKETS.map((ticket) => {
                    const selected = ticketType === ticket.id;
                    return (
                      <label key={ticket.id} htmlFor={`ticket-${ticket.id}`} className={`relative cursor-pointer rounded-2xl border p-4 transition duration-300 hover:-translate-y-0.5 ${selected ? "border-primary bg-primary/10 shadow-glow" : "border-border bg-muted/35 hover:border-accent/50"}`}>
                        <input {...register("ticketType")} id={`ticket-${ticket.id}`} type="radio" value={ticket.id} className="sr-only" />
                        <span className="flex items-start justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-silver">{ticket.name}</span>
                          <span className={`grid size-5 shrink-0 place-items-center rounded-full border ${selected ? "border-primary bg-gradient-brand text-primary-foreground" : "border-input"}`}>{selected && <Check className="size-3" />}</span>
                        </span>
                        <span className="mt-2 block font-display text-2xl font-bold text-gradient-brand">{formatPrice(ticket.price)}</span>
                        <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">{ticket.benefits}</span>
                      </label>
                    );
                  })}
                </div>
                <FieldError id="ticketType-error" message={errors.ticketType?.message} />
              </fieldset>

              <label className="grid gap-2 text-sm font-medium">
                <span className="inline-flex items-center gap-2"><MessageSquareText className="size-4 text-accent" />Special Requests <span className="font-normal text-muted-foreground">(Optional)</span></span>
                <textarea {...register("specialRequests")} rows={3} maxLength={500} placeholder="Accessibility needs, dietary requirements or anything else" className={`${field} resize-y`} aria-invalid={!!errors.specialRequests} aria-describedby="specialRequests-error" />
                <FieldError id="specialRequests-error" message={errors.specialRequests?.message} />
              </label>

              <div className="flex flex-col gap-5 rounded-2xl border border-primary/30 bg-primary/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div aria-live="polite">
                  <p className="text-sm text-muted-foreground">Total for {safeGuests || 0} {safeGuests === 1 ? "attendee" : "attendees"} · {selectedTicket.name}</p>
                  <output className="mt-1 block font-display text-3xl font-black text-gradient-brand">{formatPrice(total)}</output>
                  <p className="mt-1 text-xs text-muted-foreground">{formatPrice(selectedTicket.price)} per person · no payment collected</p>
                </div>
                <button type="submit" disabled={isSubmitting} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:brightness-110 disabled:opacity-60">
                  Confirm Registration<CheckCircle2 className="size-5" />
                </button>
              </div>
            </form>
          )}
        </GlassCard>
      </Reveal>
    </Section>
  );
}
