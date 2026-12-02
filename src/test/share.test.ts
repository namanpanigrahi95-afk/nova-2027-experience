import { describe, expect, it, vi } from "vitest";
import { shareOrCopy } from "@/lib/share";

const data = { title: "NOVA 2027", text: "Join me", url: "https://example.com/" };

describe("shareOrCopy", () => {
  it("uses native sharing where supported", async () => {
    const share = vi.fn(async () => {});
    const copy = vi.fn(async () => {});
    expect(await shareOrCopy(data, { share, copy })).toBe("shared");
    expect(share).toHaveBeenCalledWith(data);
    expect(copy).not.toHaveBeenCalled();
  });

  it("falls back to copying the link when native sharing is missing", async () => {
    const copy = vi.fn(async () => {});
    expect(await shareOrCopy(data, { copy })).toBe("copied");
    expect(copy).toHaveBeenCalledWith(data.url);
  });

  it("does not copy when the visitor closes the share sheet", async () => {
    const share = vi.fn(async () => { throw Object.assign(new Error("x"), { name: "AbortError" }); });
    const copy = vi.fn(async () => {});
    expect(await shareOrCopy(data, { share, copy })).toBe("cancelled");
    expect(copy).not.toHaveBeenCalled();
  });

  it("copies the link when native sharing fails", async () => {
    const share = vi.fn(async () => { throw new Error("blocked"); });
    const copy = vi.fn(async () => {});
    expect(await shareOrCopy(data, { share, copy })).toBe("copied");
  });
});
