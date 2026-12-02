/**
 * Generates web-ready brand assets from the source logo.
 * Run with: npm run brand:assets
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "public/brand/source/ayn_logo.png");
const OUT = path.join(ROOT, "public/brand");
const APP = path.join(ROOT, "src/app");
const INK = { r: 23, g: 22, b: 19, alpha: 1 };

async function trimmed(): Promise<Buffer> {
  return sharp(SOURCE).trim({ threshold: 4 }).png().toBuffer();
}

async function markAtHeight(src: Buffer, height: number, file: string) {
  await sharp(src).resize({ height }).webp({ quality: 90, alphaQuality: 100 }).toFile(file);
}

async function iconOnInk(src: Buffer, size: number, file: string, markRatio = 0.72) {
  const mark = await sharp(src).resize({ height: Math.round(size * markRatio) }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toFile(file);
}

async function ogImage(src: Buffer, file: string) {
  const mark = await sharp(src).resize({ height: 460 }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: INK } })
    .composite([{ input: mark, left: 760, top: 85 }])
    .png()
    .toFile(file);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const src = await trimmed();
  const meta = await sharp(src).metadata();
  console.log(`trimmed mark: ${meta.width}x${meta.height}`);
  await markAtHeight(src, 960, path.join(OUT, "ayn-mark.webp"));
  await markAtHeight(src, 192, path.join(OUT, "ayn-mark-sm.webp"));
  await iconOnInk(src, 512, path.join(APP, "icon.png"));
  await iconOnInk(src, 180, path.join(APP, "apple-icon.png"));
  await ogImage(src, path.join(APP, "opengraph-image.png"));
  const small = await sharp(path.join(OUT, "ayn-mark.webp")).metadata();
  console.log(`ayn-mark.webp: ${small.width}x${small.height}`);
}

main().catch((err: unknown) => {
  console.error("brand asset generation failed:", err);
  process.exit(1);
});
