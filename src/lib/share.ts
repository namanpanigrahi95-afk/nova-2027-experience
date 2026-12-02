export type ShareData = { title: string; text: string; url: string };
export type ShareEnv = {
  share?: ((data: ShareData) => Promise<void>) | undefined;
  copy?: ((text: string) => Promise<void>) | undefined;
};
export type ShareResult = "shared" | "cancelled" | "copied" | "unavailable";

/** Native share sheet where the browser has one; otherwise copy the link. */
export async function shareOrCopy(data: ShareData, env: ShareEnv): Promise<ShareResult> {
  if (env.share) {
    try {
      await env.share(data);
      return "shared";
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return "cancelled";
    }
  }
  if (env.copy) {
    try {
      await env.copy(data.url);
      return "copied";
    } catch {
      return "unavailable";
    }
  }
  return "unavailable";
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
