/**
 * Builds web-ready assets from the original photographs in /images.
 * - Responsive WebP variants  -> public/img/<folder>/<name>-<width>.webp
 * - Transparent logo crops    -> public/brand/*.png (derived from images/COMPANY LOGO.jpeg)
 * - Social share image + icons
 * Originals in /images are never modified. Already-generated files are skipped.
 */
import sharp from "sharp";
import { readdir, mkdir, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "images");
const OUT = path.join(ROOT, "public", "img");
const BRAND = path.join(ROOT, "public", "brand");
const WIDTHS = [480, 800, 1200];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function newer(src, out) {
  if (!existsSync(out)) return true;
  return (await stat(src)).mtimeMs > (await stat(out)).mtimeMs;
}

async function photos() {
  const manifest = {};
  for (const dir of await readdir(SRC, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const folder = slug(dir.name);
    await mkdir(path.join(OUT, folder), { recursive: true });
    for (const file of await readdir(path.join(SRC, dir.name))) {
      if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
      const src = path.join(SRC, dir.name, file);
      const name = slug(path.parse(file).name);
      const meta = await sharp(src).rotate().metadata();
      const w = meta.autoOrient?.width ?? meta.width;
      const h = meta.autoOrient?.height ?? meta.height;
      manifest[`${folder}/${name}`] = { width: w, height: h };
      for (const width of WIDTHS) {
        const out = path.join(OUT, folder, `${name}-${width}.webp`);
        if (!(await newer(src, out))) continue;
        await sharp(src).rotate().resize({ width: Math.min(width, w), withoutEnlargement: true })
          .webp({ quality: 78, effort: 5 }).toFile(out);
      }
    }
  }
  await writeFile(path.join(ROOT, "src", "data", "image-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  return manifest;
}

/** Turn the beige-background JPEG logo into transparent PNGs (green and cream). */
async function brand() {
  const src = path.join(SRC, "COMPANY LOGO.jpeg");
  if (!existsSync(src)) return;
  await mkdir(BRAND, { recursive: true });
  if (existsSync(path.join(BRAND, "logo-full-green.png")) && !(await newer(src, path.join(BRAND, "logo-full-green.png")))) return;

  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const lum = (i) => 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  // sample background from corners, ink from darkest pixels
  const bg = (lum(0) + lum((width - 1) * 3) + lum((height - 1) * width * 3)) / 3;
  let ink = 255;
  for (let i = 0; i < data.length; i += 3) ink = Math.min(ink, lum(i));
  const alpha = Buffer.alloc(width * height);
  for (let p = 0, i = 0; p < width * height; p++, i += 3) {
    let t = (bg - lum(i)) / (bg - ink);
    t = Math.min(1, Math.max(0, (t - 0.12) / 0.7));
    alpha[p] = Math.round(t * t * (3 - 2 * t) * 255);
  }
  const bbox = (y0, y1) => {
    let x0 = width, x1 = 0, ya = height, yb = 0;
    for (let y = y0; y < y1; y++) for (let x = 0; x < width; x++) {
      if (alpha[y * width + x] > 120) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
    }
    const pad = 6;
    return { left: Math.max(0, x0 - pad), top: Math.max(0, ya - pad), width: Math.min(width, x1 + pad) - Math.max(0, x0 - pad), height: Math.min(height, yb + pad) - Math.max(0, ya - pad) };
  };
  const colours = { green: [31, 77, 54], cream: [241, 235, 222] };
  const make = async (name, rgb, region) => {
    const buf = Buffer.alloc(width * height * 4);
    for (let p = 0; p < width * height; p++) { buf[p * 4] = rgb[0]; buf[p * 4 + 1] = rgb[1]; buf[p * 4 + 2] = rgb[2]; buf[p * 4 + 3] = alpha[p]; }
    await sharp(buf, { raw: { width, height, channels: 4 } }).extract(region).png({ compressionLevel: 9 }).toFile(path.join(BRAND, name));
  };
  const full = bbox(0, height);
  const emblem = bbox(0, Math.round(height * 0.61)); // herringbone square + plank, above the wordmark
  for (const [c, rgb] of Object.entries(colours)) {
    await make(`logo-full-${c}.png`, rgb, full);
    await make(`logo-emblem-${c}.png`, rgb, emblem);
  }
  // Icons: emblem on brand green
  const emblemCream = await sharp(path.join(BRAND, "logo-emblem-cream.png")).resize(360, 360, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const iconBuf = await sharp({ create: { width: 512, height: 512, channels: 4, background: "#1c3f2e" } })
    .composite([{ input: emblemCream, gravity: "center" }]).png().toBuffer();
  await sharp(iconBuf).toFile(path.join(ROOT, "public", "icon-512.png"));
  await sharp(iconBuf).resize(180, 180).png().toFile(path.join(ROOT, "public", "apple-touch-icon.png"));
  await sharp(iconBuf).resize(48, 48).png().toFile(path.join(ROOT, "public", "favicon-48.png"));
  // Open Graph image: photo on the right, logo on cream on the left
  const photo = await sharp(path.join(SRC, "Engineered", "E7.jpeg")).rotate().resize(600, 630, { fit: "cover", position: "centre" }).toBuffer();
  const logo = await sharp(path.join(BRAND, "logo-full-green.png")).resize(420, 420, { fit: "inside" }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#efe8da" } })
    .composite([{ input: photo, left: 600, top: 0 }, { input: logo, left: 90, top: 105 }])
    .jpeg({ quality: 85 }).toFile(path.join(ROOT, "public", "og-image.jpg"));
}

const m = await photos();
await brand();
console.log(`images: ${Object.keys(m).length} photos processed`);
