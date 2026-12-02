// Draws the NOVA 2027 poster on a 2D canvas. The same canvas is shown on the page and exported as PNG,
// so the downloaded image always matches what the visitor sees.
export const POSTER_W = 1080;
export const POSTER_H = 1920;
/** Register Now pill, in poster pixels; the page overlays a real button on it. */
export const POSTER_CTA = { x: 280, y: 1622, w: 520, h: 108 } as const;

export const POSTER_TEXT = {
  invite: "YOU ARE INVITED",
  title: "NOVA",
  year: "2027",
  tagline: "Experience the Future of Creativity",
  date: "23 January 2027",
  time: "5 PM – 10 PM",
  place: "Andheri East, Mumbai",
  fee: "Entry Fee: ₹499",
  cta: "Register Now",
} as const;

const PURPLE = "#a855f7";
const BLUE = "#38bdf8";
const DISPLAY = "Orbitron, sans-serif";
const BODY = "Inter, sans-serif";

function spacing(ctx: CanvasRenderingContext2D, px: number) {
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${px}px`;
}

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function metalText(ctx: CanvasRenderingContext2D, text: string, y: number, size: number, face: CanvasGradient) {
  const x = POSTER_W / 2;
  ctx.font = `900 ${size}px ${DISPLAY}`;
  for (let i = 16; i >= 1; i--) {
    ctx.fillStyle = `rgb(${18 + i * 2}, ${8 + i}, ${44 + i * 5})`;
    ctx.fillText(text, x + i * 0.5, y + i);
  }
  ctx.save();
  ctx.shadowColor = "rgba(168, 85, 247, 0.85)";
  ctx.shadowBlur = 60;
  ctx.fillStyle = face;
  ctx.fillText(text, x, y);
  ctx.restore();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.strokeText(text, x, y);
}

export function drawPoster(ctx: CanvasRenderingContext2D, bg: CanvasImageSource) {
  const W = POSTER_W, H = POSTER_H, T = POSTER_TEXT;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(bg, 0, 30, W, H);

  // darken behind the text blocks so they stay readable
  const top = ctx.createLinearGradient(0, 0, 0, 800);
  top.addColorStop(0, "rgba(3, 1, 10, 0.92)");
  top.addColorStop(0.75, "rgba(3, 1, 10, 0.55)");
  top.addColorStop(1, "rgba(3, 1, 10, 0)");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, W, 800);
  const bottom = ctx.createLinearGradient(0, 1180, 0, H);
  bottom.addColorStop(0, "rgba(3, 1, 10, 0)");
  bottom.addColorStop(0.3, "rgba(3, 1, 10, 0.8)");
  bottom.addColorStop(1, "rgba(3, 1, 10, 0.96)");
  ctx.fillStyle = bottom;
  ctx.fillRect(0, 1180, W, H - 1180);

  // neon frame
  const frame = ctx.createLinearGradient(0, 0, W, H);
  frame.addColorStop(0, PURPLE);
  frame.addColorStop(0.5, "rgba(255, 255, 255, 0.25)");
  frame.addColorStop(1, BLUE);
  ctx.save();
  ctx.shadowColor = PURPLE;
  ctx.shadowBlur = 30;
  ctx.strokeStyle = frame;
  ctx.lineWidth = 3;
  pill(ctx, 36, 36, W - 72, H - 72, 48);
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.lineJoin = "round";

  spacing(ctx, 18);
  ctx.font = `500 28px ${DISPLAY}`;
  ctx.fillStyle = BLUE;
  ctx.fillText(T.invite, W / 2 + 9, 200);

  spacing(ctx, 6);
  const chrome = ctx.createLinearGradient(0, 240, 0, 420);
  chrome.addColorStop(0, "#ffffff");
  chrome.addColorStop(0.42, "#c5c8e0");
  chrome.addColorStop(0.5, "#5d6184");
  chrome.addColorStop(0.56, "#f2f3ff");
  chrome.addColorStop(1, "#8a8eae");
  metalText(ctx, T.title, 420, 236, chrome);

  const neon = ctx.createLinearGradient(230, 0, 850, 0);
  neon.addColorStop(0, "#c084fc");
  neon.addColorStop(0.5, "#e9e6ff");
  neon.addColorStop(1, BLUE);
  metalText(ctx, T.year, 604, 176, neon);

  spacing(ctx, 1);
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
  ctx.shadowBlur = 18;
  ctx.font = `500 37px ${DISPLAY}`;
  ctx.fillStyle = "#f1f0fa";
  ctx.fillText(T.tagline, W / 2, 682);

  // details
  const rule = ctx.createLinearGradient(340, 0, 740, 0);
  rule.addColorStop(0, "rgba(168, 85, 247, 0)");
  rule.addColorStop(0.5, BLUE);
  rule.addColorStop(1, "rgba(168, 85, 247, 0)");
  ctx.fillStyle = rule;
  ctx.fillRect(340, 1278, 400, 3);

  spacing(ctx, 2);
  const silver = ctx.createLinearGradient(0, 1300, 0, 1352);
  silver.addColorStop(0, "#ffffff");
  silver.addColorStop(1, "#aeb1cc");
  ctx.font = `700 58px ${DISPLAY}`;
  ctx.fillStyle = silver;
  ctx.fillText(T.date, W / 2, 1352);

  spacing(ctx, 0);
  ctx.font = `500 44px ${BODY}`;
  ctx.fillStyle = "#e9e8f5";
  ctx.fillText(T.time, W / 2, 1424);
  ctx.fillStyle = "#b6b4cf";
  ctx.fillText(T.place, W / 2, 1488);

  ctx.font = `600 44px ${BODY}`;
  ctx.fillStyle = BLUE;
  ctx.fillText(T.fee, W / 2, 1572);
  ctx.restore();

  // Register Now
  const { x, y, w, h } = POSTER_CTA;
  const cta = ctx.createLinearGradient(x, 0, x + w, 0);
  cta.addColorStop(0, PURPLE);
  cta.addColorStop(1, BLUE);
  ctx.save();
  ctx.shadowColor = "rgba(168, 85, 247, 0.9)";
  ctx.shadowBlur = 50;
  ctx.fillStyle = cta;
  pill(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.restore();
  const gloss = ctx.createLinearGradient(0, y, 0, y + h);
  gloss.addColorStop(0, "rgba(255, 255, 255, 0.35)");
  gloss.addColorStop(0.5, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = gloss;
  pill(ctx, x, y, w, h, h / 2);
  ctx.fill();
  spacing(ctx, 2);
  ctx.font = `700 40px ${DISPLAY}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(T.cta, W / 2, y + h / 2 + 14);
  spacing(ctx, 0);
}
