import { z } from "zod";

export const TICKETS = [
  {
    id: "standard",
    name: "Standard Pass",
    price: 499,
    benefits: "Event entry and entertainment",
  },
  {
    id: "premium",
    name: "Premium Pass",
    price: 999,
    benefits: "Standard benefits, refreshments and exhibition access",
  },
  {
    id: "vip",
    name: "VIP Pass",
    price: 1499,
    benefits: "Premium benefits, priority entry and exclusive networking access",
  },
] as const;

export type TicketId = (typeof TICKETS)[number]["id"];

export const registrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Keep your name under 100 characters.")
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Use letters, spaces, apostrophes, hyphens or full stops only."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Keep your email under 255 characters."),
  mobile: z
    .string()
    .trim()
    .max(20, "Keep your mobile number under 20 characters.")
    .regex(/^\+?[0-9\s()-]+$/, "Use only numbers, spaces, brackets, hyphens and an optional leading +.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Enter a valid mobile number with 10 to 15 digits."),
  guests: z
    .number({ error: "Enter the number of guests." })
    .int("Use a whole number of guests.")
    .min(1, "Include at least one attendee.")
    .max(20, "For more than 20 attendees, contact the event team."),
  ticketType: z.enum(["standard", "premium", "vip"], { error: "Select a ticket type." }),
  specialRequests: z.string().trim().max(500, "Keep special requests under 500 characters."),
});

export type Registration = z.infer<typeof registrationSchema>;

export function ticketById(id: TicketId) {
  return TICKETS.find((ticket) => ticket.id === id) ?? TICKETS[0];
}

export function registrationTotal(ticketType: TicketId, guests: number) {
  return ticketById(ticketType).price * guests;
}

export function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
