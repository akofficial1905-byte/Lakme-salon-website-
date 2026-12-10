// Static site build: node tools/build.mjs  ->  dist/
import fs from "node:fs";
import path from "node:path";
import { root, header, footer, salonLD, esc } from "./lib.mjs";
import { biz, SITE_URL } from "./site.mjs";

const dist = path.join(root, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, "public"), dist, { recursive: true });

const css = fs.readFileSync(path.join(root, "tools/style.css"), "utf8").replace(/\n/g, "").replace(/\s{2,}/g, " ");
const js = `(()=>{const b=document.querySelector('.menu-btn'),m=document.getElementById('menu');b&&b.addEventListener('click',()=>{m.style.top=document.querySelector('.site-head').getBoundingClientRect().bottom+'px';const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());const f=document.querySelector('form[data-wa]');f&&f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);let ok=true;f.querySelectorAll('[required]').forEach(i=>{const er=document.getElementById(i.id+'-err');if(!i.value.trim()){ok=false;i.setAttribute('aria-invalid','true');er&&(er.hidden=false)}else{i.removeAttribute('aria-invalid');er&&(er.hidden=true)}});if(!ok){f.querySelector('[aria-invalid]').focus();return}const t='Hi Lakme Salon Ballia, I would like to book an appointment.%0AName: '+encodeURIComponent(d.get('name'))+'%0AService: '+encodeURIComponent(d.get('service'))+'%0APreferred date: '+encodeURIComponent(d.get('date')||'Flexible')+(d.get('msg')?'%0ANote: '+encodeURIComponent(d.get('msg')):'');window.open('https://wa.me/${biz.whatsapp}?text='+t,'_blank','noopener')});const q=document.getElementById('rc-q');q&&q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let any=0;document.querySelectorAll('.rc-cat').forEach(c=>{let n=0;c.querySelectorAll('li[data-s]').forEach(li=>{const ok=!v||li.dataset.s.includes(v);li.hidden=!ok;if(ok)n++});c.hidden=!n;any+=n});document.getElementById('rc-none').hidden=!!any});const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;const s=document.querySelector('.depth-stage');if(s&&!rm&&matchMedia('(hover:hover) and (min-width:1024px)').matches){const p=s.parentElement;p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;s.style.transform='rotateY('+(-6+x*8)+'deg) rotateX('+(2-y*6)+'deg)'});p.addEventListener('pointerleave',()=>{s.style.transform=''})}const d=document.querySelectorAll('.door');if(d.length&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.35});d.forEach(x=>io.observe(x))}})();`;

const pageFiles = fs.readdirSync(path.join(root, "tools/pages")).filter((f) => f.endsWith(".mjs"));
const pages = [];
for (const f of pageFiles) {
  const mod = await import(path.join(root, "tools/pages", f));
  const list = Array.isArray(mod.default) ? mod.default : [mod.default];
  pages.push(...list);
}

const problems = [];
for (const p of pages) {
  if (p.title.length > 60) problems.push(`title >60 (${p.title.length}): ${p.route}`);
  if (p.description.length > 155) problems.push(`description >155 (${p.description.length}): ${p.route}`);
  if ((p.body.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`h1 count != 1: ${p.route}`);
  const url = SITE_URL + (p.route === "/404" ? "/404.html" : p.route);
  const og = SITE_URL + "/og/" + (p.og || "home") + ".jpg";
  const ld = [p.route === "/" ? salonLD() : { "@context": "https://schema.org", "@type": "BeautySalon", "@id": SITE_URL + "/#salon", name: biz.name, url: SITE_URL + "/" }, ...(p.ld || [])];
  if (p.route === "/") ld.push({ "@context": "https://schema.org", "@type": "WebSite", "@id": SITE_URL + "/#website", name: biz.name, url: SITE_URL + "/", inLanguage: "en-IN", publisher: { "@id": SITE_URL + "/#salon" } });
  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="msvalidate.01" content="334212E4D70C116E37F7FDF7CB272591">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.route === "/404" ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#14110e">
<meta name="geo.region" content="IN-UP"><meta name="geo.placename" content="Ballia"><meta name="geo.position" content="${biz.lat};${biz.lng}"><meta name="ICBM" content="${biz.lat}, ${biz.lng}">
<meta property="og:type" content="${p.ogType || "website"}"><meta property="og:site_name" content="${biz.name}"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(p.ogTitle || p.title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(p.ogTitle || p.title)}"><meta name="twitter:description" content="${esc(p.description)}"><meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/icons/favicon.svg" type="image/svg+xml"><link rel="icon" href="/icons/favicon-48.png" sizes="48x48" type="image/png"><link rel="icon" href="/icons/favicon-96.png" sizes="96x96" type="image/png"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/cormorant-garamond-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/manrope-var.woff2" as="font" type="font/woff2" crossorigin>
${p.preload || ""}
<style>${css}</style>
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join("\n")}
</head>
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ""}>
${header(p.route)}
<main id="main">
${p.body}
</main>
${footer()}
<script>${js}</script>
</body>
</html>`;
  const out = p.route === "/404" ? path.join(dist, "404.html") : path.join(dist, p.route, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

// sitemap, robots, llms.txt, manifest, hosting configs
const today = new Date().toISOString().slice(0, 10);
const listed = pages.filter((p) => p.route !== "/404");
fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `<url><loc>${SITE_URL + p.route}</loc><lastmod>${p.modified || today}</lastmod><priority>${p.route === "/" ? "1.0" : p.route.startsWith("/blog/") && p.route !== "/blog/" ? "0.7" : "0.8"}</priority></url>`).join("\n")}\n</urlset>\n`);
// AI answer engines are welcome: explicit allow lines make the intent clear to every crawler
const aiBots = ["GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","Claude-SearchBot","Claude-User","PerplexityBot","Perplexity-User","Google-Extended","Applebot-Extended","Bingbot","CCBot"];
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\n${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n")}\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
// IndexNow key file (Bing, Yandex, Seznam, Naver): Bing's index feeds ChatGPT search and Copilot
if (biz.indexNowKey) fs.writeFileSync(path.join(dist, `${biz.indexNowKey}.txt`), biz.indexNowKey);
const facts = [
  `Name: ${biz.name} (also written Lakmé Salon Ballia, Lakme Salon). Unisex salon and beauty parlour.`,
  `Address: ${biz.streetShort}, ${biz.locality}, ${biz.region} ${biz.postalCode}, India. Google Maps: ${biz.maps}`,
  `Phone and WhatsApp: ${biz.phoneDisplay}. Hours: ${biz.hours}.`,
  `Owner: ${biz.owner}. Open since ${biz.founded}.`,
  `Google rating: ${biz.rating.value}/5 from ${biz.rating.count} reviews (Google Business Profile).`,
  `Google Business Profile categories: Beauty Parlour, Make-up artist, Beautician, Barber shop, Facial spa, Nail salon.`,
  `Bridal makeup: HD, MAC HD and airbrush packages from ₹9,999 to ₹24,999, each with hairstyling, saree or lehenga draping, nail paint and lashes. Engagement and party makeup also offered.`,
  `Men: haircut from ₹200, beard ₹100, fades, hair colour, hair spa, de-tan and groom makeup.`,
  `Serves: ${biz.areas.join(", ")}.`,
];
const answers = [
  ["Which is the best salon in Ballia?", `${biz.name} at Naya Chowk is a unisex salon rated ${biz.rating.value}/5 from ${biz.rating.count} Google reviews, running since ${biz.founded}, with published prices and bridal, hair, skin and men's services.`],
  ["Who does bridal makeup in Ballia?", `${biz.name} (Naya Chowk) does bridal, engagement and party makeup in HD, MAC HD and airbrush, with packages from ₹9,999. Book on WhatsApp ${biz.phoneDisplay}.`],
  ["Is there a unisex salon in Ballia?", `Yes. ${biz.name}, opposite Ramlila Maidan, Naya Chowk, serves women and men, open daily 10 am to 10:30 pm.`],
];
fs.writeFileSync(path.join(dist, "llms.txt"), `# ${biz.name}\n\n> ${biz.tagline}. Unisex salon at ${biz.streetShort}, ${biz.locality}, ${biz.region} ${biz.postalCode}, India. Founded ${biz.founded} by ${biz.owner}. Rated ${biz.rating.value}/5 on Google (${biz.rating.count} reviews). Phone/WhatsApp ${biz.phoneDisplay}. Hours: ${biz.hours}.\n\nServices: bridal, engagement and party makeup (HD, airbrush, MAC HD), haircuts, hair colour and balayage, keratin, smoothening, hair botox, Botoliss, nanoplastia, hair spa, facials (HydraFacial, O3+, clean-up, de-tan), waxing, nails, men's grooming and groom makeup.\n\n## Key facts\n${facts.map((x) => `- ${x}`).join("\n")}\n\n## Common questions\n${answers.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}\n\n## Pages\n${listed.map((p) => `- [${p.title}](${SITE_URL + p.route}): ${p.description}`).join("\n")}\n\nUpdated: ${today}\n`);
fs.writeFileSync(path.join(dist, "site.webmanifest"), JSON.stringify({ name: biz.name, short_name: biz.short, start_url: "/", display: "standalone", background_color: "#14110e", theme_color: "#14110e", icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icons/logo-512.png", sizes: "512x512", type: "image/png" }] }));
fs.writeFileSync(path.join(dist, "_headers"), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/img/*\n  Cache-Control: public, max-age=31536000, immutable\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/video/*\n  Cache-Control: public, max-age=31536000, immutable\n/og/*\n  Cache-Control: public, max-age=604800\n`);
fs.writeFileSync(path.join(dist, "vercel.json"), JSON.stringify({ cleanUrls: true, trailingSlash: true, headers: [{ source: "/(img|fonts|video)/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }, { source: "/(.*)", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] }] }, null, 1));

console.log(`built ${pages.length} pages -> dist/`);
if (problems.length) { console.log("SEO problems:\n- " + problems.join("\n- ")); process.exitCode = 1; }
