import { collectInk, mulberry32, pointsFromInk } from "@/lib/particles/glyphPoints";

/** Sampling canvas: 2:1, so x spans [-0.5, 0.5] and y spans [-0.25, 0.25] in word units. */
const W = 640;
const H = 320;
const FIT_W = 0.88;
const FIT_H = 0.78;

/** The site's Arabic reading face (next/font sets --font-naskh on <html>). */
function arabicFamily(): string {
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-naskh").trim();
  return family || '"Noto Naskh Arabic", serif';
}

/** Draws `text` centred and as large as fits, then samples `count` particle targets from it. */
export async function wordPoints(text: string, count: number, seed: number): Promise<Float32Array> {
  const family = arabicFamily();
  const probe = `700 200px ${family}`;
  try {
    await document.fonts.load(probe, text);
  } catch {
    // Font not ready: the fallback Arabic face still draws the word correctly.
  }

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas unavailable");

  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = probe;
  const m = ctx.measureText(text);
  const glyphH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || 200;
  const size = 200 * Math.min((W * FIT_W) / m.width, (H * FIT_H) / glyphH);

  ctx.font = `700 ${size}px ${family}`;
  const fitted = ctx.measureText(text);
  const baseline = H / 2 + (fitted.actualBoundingBoxAscent - fitted.actualBoundingBoxDescent) / 2;
  ctx.fillStyle = "#000";
  ctx.fillText(text, W / 2, baseline);

  const ink = collectInk(ctx.getImageData(0, 0, W, H).data, W, H, 2);
  return pointsFromInk(ink, W, H, count, mulberry32(seed));
}
