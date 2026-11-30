import { describe, it, expect } from "vitest";
import { timeLeft, EVENT_START } from "@/lib/countdown";

describe("countdown", () => {
  it("targets 5 PM IST on 23 Jan 2027", () => {
    expect(new Date(EVENT_START).toISOString()).toBe("2027-01-23T11:30:00.000Z");
  });
  it("splits remaining time", () => {
    const now = EVENT_START - ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
    expect(timeLeft(now)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5, done: false });
  });
  it("stops at zero after start", () => {
    expect(timeLeft(EVENT_START + 1000)).toMatchObject({ days: 0, seconds: 0, done: true });
  });
});
