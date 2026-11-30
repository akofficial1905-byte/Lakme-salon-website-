import sharp from "sharp"; import path from "node:path";
const [src, outDir, h = "1700", cols = "3"] = process.argv.slice(2);
const m = await sharp(src).metadata(); const H = +h, C = +cols;
const n = Math.ceil(m.height / H); const outs = [];
for (let i = 0; i < n; i++) { const hh = Math.min(H, m.height - i * H); outs.push(await sharp(src).extract({ left: 0, top: i * H, width: m.width, height: hh }).extend({ bottom: H - hh, background: "#fff" }).toBuffer()); }
// group C slices side by side per sheet
for (let s = 0; s * C < n; s++) {
  const group = outs.slice(s * C, s * C + C);
  await sharp({ create: { width: m.width * C + 20 * (C - 1), height: H, channels: 3, background: "#888" } })
    .composite(group.map((b, i) => ({ input: b, left: i * (m.width + 20), top: 0 }))).jpeg({ quality: 70 }).toFile(path.join(outDir, `${path.basename(src, ".jpg")}-s${s}.jpg`));
}
console.log(m.width + "x" + m.height, "sheets:", Math.ceil(n / C));
