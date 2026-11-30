// Builds optimised images (AVIF + WebP, responsive widths), the logo/favicon set and compressed videos.
// Output: public/img, public/video, public/icons  +  tools/media-manifest.json (read by build.mjs)
import sharp from "sharp";
import ffmpeg from "ffmpeg-static";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(fs.readFileSync(path.join(root, "tools/images.json"), "utf8"));
const out = (...p) => path.join(root, "public", ...p);
for (const d of ["img", "video", "icons"]) fs.mkdirSync(out(d), { recursive: true });

const manifest = { images: {}, videos: {} };
const DEFAULT_W = [400, 640, 960, 1280];

for (const im of cfg.images) {
  const src = path.isAbsolute(im.src) ? im.src : path.join(root, im.src);
  if (!fs.existsSync(src)) { console.warn("missing", im.src); continue; }
  const base = sharp(src).rotate();
  const meta = await base.metadata();
  const widths = (im.widths || DEFAULT_W).filter((w) => w <= meta.width);
  if (!widths.length || widths.at(-1) < meta.width && widths.length < 4) widths.push(meta.width);
  const uniq = [...new Set(widths)].sort((a, b) => a - b);
  const jpg = out("img", `${im.slug}.jpg`);
  if (fs.existsSync(jpg) && uniq.every((w) => fs.existsSync(out("img", `${im.slug}-${w}.webp`)))) { manifest.images[im.slug] = { w: meta.width, h: meta.height, widths: uniq, alt: im.alt }; continue; }
  // HD clean-up: local contrast (CLAHE), a touch of colour and brightness; posters stay untouched
  const master = im.raw ? await sharp(src).rotate().toBuffer()
    : await sharp(src).rotate().clahe({ width: 96, height: 96, maxSlope: 2 }).modulate({ saturation: 1.07, brightness: 1.02 }).toBuffer();
  const sharpen = (s) => (im.raw ? s : s.sharpen({ sigma: 0.7, m1: 0.6, m2: 2 }));
  for (const w of uniq) {
    const avif = out("img", `${im.slug}-${w}.avif`), webp = out("img", `${im.slug}-${w}.webp`);
    await sharpen(sharp(master).resize({ width: w, kernel: "lanczos3" })).avif({ quality: 52, effort: 6 }).toFile(avif);
    await sharpen(sharp(master).resize({ width: w, kernel: "lanczos3" })).webp({ quality: 74, effort: 6 }).toFile(webp);
  }
  // one JPEG for Open Graph / schema (crawlers that skip WebP)
  await sharpen(sharp(master).resize({ width: Math.min(1200, meta.width) })).jpeg({ quality: 80, mozjpeg: true }).toFile(jpg);
  manifest.images[im.slug] = { w: meta.width, h: meta.height, widths: uniq, alt: im.alt };
}

// ---- logo: black square JPG -> transparent white + ink versions, favicons
const logoSrc = path.join(root, "lakmee logo.jpg");
const { data, info } = await sharp(logoSrc).greyscale().raw().toBuffer({ resolveWithObject: true });
// crop to the wordmark area
const trim = await sharp(logoSrc).trim({ threshold: 40 }).toBuffer({ resolveWithObject: true });
const t = trim.info;
const mask = await sharp(logoSrc).extract({ left: -t.trimOffsetLeft, top: -t.trimOffsetTop, width: t.width, height: t.height })
  .greyscale().linear(1.4, -30).toColourspace("b-w").raw().toBuffer({ resolveWithObject: true });
const mk = async (rgb, file, width) => {
  const { width: w, height: h } = mask.info;
  const px = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) { px[i * 4] = rgb[0]; px[i * 4 + 1] = rgb[1]; px[i * 4 + 2] = rgb[2]; px[i * 4 + 3] = mask.data[i]; }
  await sharp(px, { raw: { width: w, height: h, channels: 4 } }).resize({ width }).png({ compressionLevel: 9, palette: true }).toFile(out("img", file));
  return { w: width, h: Math.round((h / w) * width) };
};
manifest.logo = {
  light: await mk([255, 255, 255], "lakmee-salon-ballia-logo-white.png", 360),
  dark: await mk([20, 17, 14], "lakmee-salon-ballia-logo.png", 360),
};
await sharp(logoSrc).resize(512, 512).png().toFile(out("icons", "logo-512.png"));
await sharp(logoSrc).resize(192, 192).png().toFile(out("icons", "icon-192.png"));
await sharp(logoSrc).resize(180, 180).png().toFile(out("icons", "apple-touch-icon.png"));
await sharp(logoSrc).resize(32, 32).png().toFile(out("icons", "favicon-32.png"));
// SVG favicon: monogram "L" in the brand serif look
fs.writeFileSync(out("icons", "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#14110e"/><text x="32" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-weight="700" fill="#fff">L</text><rect x="14" y="52" width="36" height="3" fill="#c9a66b"/></svg>`);

// ---- videos: H.264, ≤720p, no audio, faststart + poster
for (const v of cfg.videos) {
  const src = path.join(root, v.src);
  const mp4 = out("video", `${v.slug}.mp4`), poster = out("img", `${v.slug}-poster.webp`), posterJpg = out("img", `${v.slug}-poster.jpg`);
  if (!fs.existsSync(mp4)) execFileSync(ffmpeg, ["-y", "-ss", String(v.start), "-t", String(v.dur), "-i", src, "-an", "-vf", "scale='min(720,iw)':-2,fps=30", "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4], { stdio: "ignore" });
  if (!fs.existsSync(posterJpg)) execFileSync(ffmpeg, ["-y", "-ss", String(v.start + (v.posterAt ?? 1)), "-i", src, "-frames:v", "1", "-q:v", "3", posterJpg], { stdio: "ignore" });
  if (!fs.existsSync(poster)) await sharp(posterJpg).webp({ quality: 70 }).toFile(poster);
  const m = await sharp(posterJpg).metadata();
  manifest.videos[v.slug] = { w: m.width, h: m.height, kb: Math.round(fs.statSync(mp4).size / 1024) };
}

fs.writeFileSync(path.join(root, "tools/media-manifest.json"), JSON.stringify(manifest, null, 1));
const kb = (d) => Math.round(fs.readdirSync(out(d)).reduce((s, f) => s + fs.statSync(out(d, f)).size, 0) / 1024);
console.log(`images: ${Object.keys(manifest.images).length}, img/ ${kb("img")} KB, video/ ${kb("video")} KB`);
