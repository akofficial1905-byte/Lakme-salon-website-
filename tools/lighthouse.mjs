// Runs Lighthouse (mobile, simulated throttling) on every page and prints a score table.
// Usage: node tools/lighthouse.mjs [baseUrl]   (serve dist first: npm run serve)
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const base = process.argv[2] || "http://localhost:4321";
const routes = ["/", "/services/", "/bridal-makeup/", "/gallery/", "/offers/", "/about/", "/premium-products/", "/contact/", "/blog/",
  "/blog/best-salon-in-ballia/", "/blog/bridal-makeup-price-in-ballia/", "/blog/facials-in-ballia-o3-hydrafacial-guide/",
  "/blog/keratin-smoothening-botox-nanoplastia-ballia/", "/blog/mens-salon-ballia-grooming-guide/"];
fs.mkdirSync("lighthouse", { recursive: true });
const rows = [];
for (const r of routes) {
  const name = r === "/" ? "home" : r.replace(/\//g, "-").replace(/^-|-$/g, "");
  const out = `lighthouse/${name}.json`;
  execFileSync("npx", ["-y", "lighthouse@12.2.1", base + r, "--quiet", "--output=json", `--output-path=${out}`,
    "--only-categories=performance,accessibility,best-practices,seo", "--chrome-flags=--headless=new --no-sandbox"], { stdio: "ignore" });
  const j = JSON.parse(fs.readFileSync(out, "utf8"));
  const c = j.categories, a = j.audits;
  const s = (k) => Math.round(c[k].score * 100);
  rows.push({ page: r, Perf: s("performance"), A11y: s("accessibility"), BP: s("best-practices"), SEO: s("seo"),
    LCP: a["largest-contentful-paint"].displayValue, CLS: a["cumulative-layout-shift"].displayValue, TBT: a["total-blocking-time"].displayValue,
    fails: Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== "informative" && x.scoreDisplayMode !== "manual" && x.scoreDisplayMode !== "notApplicable").map((x) => x.id).slice(0, 6).join(", ") });
  console.log(r, rows.at(-1).Perf, rows.at(-1).A11y, rows.at(-1).BP, rows.at(-1).SEO);
}
console.table(rows);
fs.writeFileSync("lighthouse/summary.json", JSON.stringify(rows, null, 1));
