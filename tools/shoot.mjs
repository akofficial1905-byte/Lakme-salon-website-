// Screenshots every page at 390 and 1440, scrolls to trigger lazy images,
// and reports console errors, horizontal overflow, broken images/links, small tap targets.
// Usage: node tools/shoot.mjs [baseUrl]
import { chromium } from "playwright";
import fs from "node:fs";

const base = process.argv[2] || "http://localhost:4321";
const routes = ["/", "/services/", "/bridal-makeup/", "/gallery/", "/offers/", "/about/", "/premium-products/", "/contact/", "/price-list/", "/mens-salon-ballia/", "/blog/",
  "/blog/best-salon-in-ballia/", "/blog/bridal-makeup-price-in-ballia/", "/blog/facials-in-ballia-o3-hydrafacial-guide/",
  "/blog/keratin-smoothening-botox-nanoplastia-ballia/", "/blog/mens-salon-ballia-grooming-guide/", "/404.html"];
fs.mkdirSync("shots", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const report = [];
const links = new Set();
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  for (const r of routes) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(base + r, { waitUntil: "load" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); });
    await page.waitForTimeout(700);
    const info = await page.evaluate(() => {
      const vis = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && b.width > 0 && b.height > 0; };
      const imgs = [...document.images].filter(vis);
      const small = [...document.querySelectorAll("a,button,summary,input,select,textarea")].filter(vis).filter((e) => !e.closest("p,li,dd,td,.crumbs,.prose")).filter((e) => e.getBoundingClientRect().height < 40).map((e) => (e.textContent || e.name || "").trim().slice(0, 30));
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        broken: imgs.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.currentSrc || i.src),
        h1: document.querySelectorAll("h1").length,
        height: document.body.scrollHeight,
        small,
        links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
      };
    });
    info.links.forEach((l) => links.add(l.split("#")[0]));
    const name = (r === "/" ? "home" : r.replace(/\//g, "-").replace(/^-|-$/g, "").replace(".html", "")) + "-" + w;
    await page.screenshot({ path: `shots/${name}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    report.push({ page: r, w, overflow: info.overflow, broken: info.broken.length, h1: info.h1, height: info.height, errors: errors.length, smallTargets: info.small.slice(0, 4).join(" | ") });
    await page.close();
  }
  await ctx.close();
}
// internal link check
const bad = [];
for (const l of links) { const res = await fetch(base + l); if (!res.ok) bad.push(`${l} -> ${res.status}`); }
await browser.close();
console.table(report);
console.log("internal links checked:", links.size, "broken:", bad.length ? bad : "none");
