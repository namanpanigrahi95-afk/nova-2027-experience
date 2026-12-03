import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import { Contact } from "@/components/nova/Contact";

vi.mock("@/components/nova/About", () => ({ Reveal: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("previews a demo enquiry without sending or storing personal details", async () => {
  const fetchSpy = vi.spyOn(globalThis, "fetch");
  const storageSpy = vi.spyOn(Storage.prototype, "setItem");
  render(<Contact />);
  fireEvent.change(screen.getByLabelText("Full Name"), { target: { value: "Alex Morgan" } });
  fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "alex@example.com" } });
  fireEvent.change(screen.getByLabelText("Your Message"), { target: { value: "Is the exhibition accessible?" } });
  fireEvent.click(screen.getByRole("button", { name: "Preview Enquiry" }));
  await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
  expect(fetchSpy).not.toHaveBeenCalled();
  expect(storageSpy).not.toHaveBeenCalled();
});

it("does not expose working contact or social account destinations", () => {
  render(<Contact />);
  expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
  expect(document.querySelector('a[href^="https:"]')).toBeNull();
  expect(screen.getByRole("button", { name: "Instagram placeholder — no account connected" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "LinkedIn placeholder — no account connected" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "YouTube placeholder — no account connected" })).toBeDisabled();
});