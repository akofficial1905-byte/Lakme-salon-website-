// Open Graph share images 1200x630: photo left, brand panel right.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/og"); fs.mkdirSync(out, { recursive: true });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const cards = [
  ["home", "bridal-makeup-ballia-hero", ["Bridal makeup, hair", "& skin salon in Ballia"], "Unisex salon · Naya Chowk · 4.8★ Google"],
  ["services", "hair-colour-copper-balayage-ballia", ["Salon services &", "price list, Ballia"], "Hair · Skin · Makeup · Waxing · Men"],
  ["bridal", "bride-makeup-ballia-05", ["Bridal makeup", "in Ballia"], "HD · MAC HD · Airbrush · from ₹9,999"],
  ["gallery", "bride-makeup-ballia-01", ["Real brides,", "real results"], "Bridal · Party · Hair · Grooms"],
  ["offers", "engagement-makeup-ballia-gold-gown", ["Salon offers", "in Ballia"], "Haircut ₹499 · Waxing combos · Free party makeup"],
  ["about", "lakmee-salon-ballia-interior", ["Since 2019 at", "Naya Chowk, Ballia"], "Run by Rashmi Kumari"],
  ["products", "bridal-eye-makeup-closeup-ballia", ["Premium makeup", "& hair brands"], "MAC · Huda · Bobbi Brown · Temptu · Moroccanoil"],
  ["contact", "lakmee-salon-ballia-storefront", ["Book your", "appointment"], "+91 99361 69093 · Open daily 10–8"],
  ["blog", "bridal-makeup-closeup-gold-jewellery", ["Beauty guides", "from Ballia"], "Bridal · Hair · Skin · Grooming"],
  ["blog-best-salon-in-ballia", "lakmee-salon-ballia-interior", ["Best salon in Ballia:", "how to choose"], "2026 guide · 8 checks · prices"],
  ["blog-bridal-makeup-price-in-ballia", "bride-makeup-ballia-04", ["Bridal makeup price", "in Ballia 2026"], "HD vs airbrush vs MAC HD"],
  ["blog-facials-in-ballia-o3-hydrafacial-guide", "bridal-makeup-closeup-gold-jewellery", ["Which facial is best?", "O3+ vs HydraFacial"], "Clean-up · De-tan · Pre-bridal plan"],
  ["blog-keratin-smoothening-botox-nanoplastia-ballia", "hair-smoothening-result-ballia", ["Keratin vs smoothening", "vs hair botox"], "Prices in Ballia, 2026"],
  ["blog-mens-salon-ballia-grooming-guide", "groom-makeup-ballia", ["Men's salon", "in Ballia"], "Haircut ₹200 · Beard ₹100 · Groom makeup"],
];
const logo = await sharp(path.join(root, "public/img/lakmee-salon-ballia-logo-white.png")).resize({ width: 300 }).toBuffer();
for (const [name, img, lines, sub] of cards) {
  const photo = await sharp(path.join(root, "public/img", img + ".jpg")).resize(520, 630, { fit: "cover", position: "attention" }).toBuffer();
  const svg = `<svg width="680" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="680" height="630" fill="#14110e"/><rect x="56" y="196" width="64" height="3" fill="#c9a66b"/>
  ${lines.map((l, i) => `<text x="56" y="${290 + i * 62}" font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="700" fill="#f7f2ea">${esc(l)}</text>`).join("")}
  <text x="56" y="${290 + lines.length * 62 + 14}" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#c9a66b">${esc(sub)}</text>
  <text x="56" y="580" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#cfc4b4">bestsalonballia.in · Call/WhatsApp 99361 69093</text></svg>`;
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#14110e" } })
    .composite([{ input: photo, left: 0, top: 0 }, { input: Buffer.from(svg), left: 520, top: 0 }, { input: logo, left: 576, top: 70 }])
    .jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, name + ".jpg"));
}
console.log("og images:", cards.length);
