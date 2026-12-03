import { describe, expect, it } from "vitest";
import { registrationSchema, registrationTotal } from "@/lib/registration";

const validRegistration = {
  fullName: "Naman Sharma",
  email: "naman@example.com",
  mobile: "+91 98765 43210",
  guests: 2,
  ticketType: "standard",
  specialRequests: "",
} as const;

describe("registration pricing", () => {
  it("charges ₹499 per attendee for a Standard Pass", () => {
    expect(registrationTotal("standard", 2)).toBe(998);
  });

  it("charges ₹999 per attendee for a Premium Pass", () => {
    expect(registrationTotal("premium", 3)).toBe(2997);
  });

  it("charges ₹1,499 per attendee for a VIP Pass", () => {
    expect(registrationTotal("vip", 2)).toBe(2998);
  });
});

describe("registration validation", () => {
  it("accepts valid registration details", () => {
    expect(registrationSchema.safeParse(validRegistration).success).toBe(true);
  });

  it("rejects fractional or zero attendees", () => {
    expect(registrationSchema.safeParse({ ...validRegistration, guests: 1.5 }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...validRegistration, guests: 0 }).success).toBe(false);
  });

  it("rejects an invalid mobile number", () => {
    expect(registrationSchema.safeParse({ ...validRegistration, mobile: "12345" }).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(registrationSchema.safeParse({ ...validRegistration, email: "not-an-email" }).success).toBe(false);
  });
});
