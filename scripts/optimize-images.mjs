/**
 * One-off image pipeline. Re-run with `npm run images` whenever the source
 * artwork in src/assets/source changes. Outputs are committed so the
 * production build never depends on native image tooling.
 *
 *   src/assets/source/hero-bg.jpg  -> src/assets/hero/hero-{w}.{avif,webp}
 *   src/assets/source/logo.png     -> src/assets/logo-mark.webp (96px, 2x of 48px)
 *                                   -> public/favicon-*.png, apple-touch-icon.png
 *                                   -> public/og-image.jpg (1200x630 social card)
 */
import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (p) => path.join(root, "src/assets/source", p);
const out = (p) => path.join(root, p);

await mkdir(out("src/assets/hero"), { recursive: true });

// ── Hero: responsive AVIF + WebP ────────────────────────────────────────────
const HERO_WIDTHS = [640, 1024, 1600, 1920];
for (const w of HERO_WIDTHS) {
  const base = sharp(src("hero-bg.jpg")).resize({ width: w });
  await base.clone().avif({ quality: 50, effort: 6 }).toFile(out(`src/assets/hero/hero-${w}.avif`));
  await base.clone().webp({ quality: 68, effort: 6 }).toFile(out(`src/assets/hero/hero-${w}.webp`));
}

// ── Logo mark for the UI (rendered at 40–48px) ─────────────────────────────
await sharp(src("logo.png")).resize(96, 96).webp({ quality: 90 }).toFile(out("src/assets/logo-mark.webp"));

// ── Icons ──────────────────────────────────────────────────────────────────
const png = (size, file) =>
  sharp(src("logo.png")).resize(size, size).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(out(file));
await png(180, "public/apple-touch-icon.png");
await png(192, "public/favicon-192.png");
await png(512, "public/favicon-512.png");
await png(32, "public/favicon-32.png");

// ── Open Graph / social share card (1200×630) ──────────────────────────────
const W = 1200;
const H = 630;
const heroLayer = await sharp(src("hero-bg.jpg"))
  .resize(W, H, { fit: "cover", position: "right" })
  .toBuffer();
const logoB64 = (await sharp(src("logo.png")).resize(112, 112).png().toBuffer()).toString("base64");
const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0b1530" stop-opacity="1"/>
      <stop offset="0.55" stop-color="#0b1530" stop-opacity="0.92"/>
      <stop offset="1" stop-color="#0b1530" stop-opacity="0.25"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <rect x="72" y="560" width="96" height="4" rx="2" fill="#5fd0c7"/>
  <image href="data:image/png;base64,${logoB64}" x="72" y="84" width="88" height="88"/>
  <text x="72" y="270" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#5fd0c7" letter-spacing="6" font-weight="600">MASIRA &amp; CO CONSULTING LTD</text>
  <text x="72" y="350" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" fill="#ffffff" font-weight="700">Integrated consulting</text>
  <text x="72" y="425" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="64" fill="#ffffff" font-weight="700">for ambitious businesses.</text>
  <text x="72" y="500" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="26" fill="#c6d3e1">Strategy · HR · Finance · ICT · Marketing — Nairobi, Kenya</text>
</svg>`);
await sharp(heroLayer)
  .composite([{ input: overlay }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out("public/og-image.jpg"));

// Report
const files = [
  ...HERO_WIDTHS.flatMap((w) => [`src/assets/hero/hero-${w}.avif`, `src/assets/hero/hero-${w}.webp`]),
  "src/assets/logo-mark.webp",
  "public/og-image.jpg",
  "public/favicon-512.png",
];
for (const f of files) {
  const { length } = await readFile(out(f));
  console.log(`${(length / 1024).toFixed(1).padStart(7)} KB  ${f}`);
}
