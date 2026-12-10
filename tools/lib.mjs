import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { biz, wa, tel, SITE_URL, offersNow } from "./site.mjs";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const media = JSON.parse(fs.readFileSync(path.join(root, "tools/media-manifest.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export { esc };

/** Responsive <picture>. sizes defaults to full width on phones. eager=true for the LCP image. */
export function pic(slug, { sizes = "(min-width:1024px) 33vw, 100vw", eager = false, cls = "", alt, ratio } = {}) {
  const m = media.images[slug];
  if (!m) throw new Error("unknown image " + slug);
  const set = (ext) => m.widths.map((w) => `/img/${slug}-${w}.${ext} ${w}w`).join(", ");
  const w = m.widths.at(-1), h = Math.round((m.h / m.w) * w);
  const mid = m.widths.find((x) => x >= 640) || w;
  return `<picture><source type="image/avif" srcset="${set("avif")}" sizes="${sizes}"><source type="image/webp" srcset="${set("webp")}" sizes="${sizes}"><img src="/img/${slug}-${mid}.webp" alt="${esc(alt ?? m.alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'}${cls ? ` class="${cls}"` : ""}></picture>`;
}
/** Framed photo with aspect ratio class (r45, r11, r34, r43). */
export const frame = (slug, ratio = "r45", opts = {}) => `<figure class="ph ${ratio}">${pic(slug, opts)}</figure>`;

export const icon = {
  wa: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  star: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z"/></svg>`,
  users: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 20"/></svg>`,
};

export const waBtn = (label = "Book on WhatsApp", text, cls = "") => `<a class="btn btn-wa ${cls}" href="${wa(text)}" target="_blank" rel="noopener">${icon.wa}${label}</a>`;
export const callBtn = (label = `Call ${biz.phoneDisplay}`, cls = "btn-ghost") => `<a class="btn ${cls}" href="${tel}">${icon.phone}${label}</a>`;

export const NAV = [
  ["/services/", "Services"],
  ["/price-list/", "Price list"],
  ["/bridal-makeup/", "Bridal makeup"],
  ["/gallery/", "Gallery"],
  ["/offers/", "Offers"],
  ["/about/", "About"],
  ["/blog/", "Blog"],
  ["/contact/", "Contact"],
];

export function header(route) {
  const L = media.logo.light;
  const links = NAV.map(([href, t]) => `<a href="${href}"${route === href ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar"><div class="wrap"><div class="tb-info"><span>${icon.pin}Opp. Ramlila Maidan, Naya Chowk, Ballia</span><span>${icon.clock}${biz.hoursShort}</span><span>${icon.phone}<a href="${tel}">${biz.phoneDisplay}</a></span></div><a class="tb-offer" href="/offers/"><b>Offer</b>${offersNow[0].title} · ${offersNow[2].title} →</a></div></div>
<header class="site-head"><div class="wrap head-in">
<a class="brand" href="/" aria-label="${biz.name} home"><img src="/img/lakmee-salon-ballia-logo-white.png" alt="${biz.name} logo" width="${L.w}" height="${L.h}"></a>
<div class="gswitch" role="group" aria-label="Browse for"><a href="/price-list/"${route === "/price-list/" ? ' aria-current="page"' : ""}>Women</a><a href="/mens-salon-ballia/"${route === "/mens-salon-ballia/" ? ' aria-current="page"' : ""}>Men</a></div>
<nav class="nav" aria-label="Main">${links}</nav>
<a class="btn btn-gold head-cta" href="${wa("Hi, I would like to book makeup for my function on: ")}" target="_blank" rel="noopener">Book makeup now</a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span aria-hidden="true"></span>Menu</button>
</div>
<nav class="menu" id="menu" aria-label="Mobile">${`<a href="/">Home</a>` + NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="/hair-salon-ballia/">Hair salon</a><a href="/makeup-artist-ballia/">Makeup artist</a><a href="/mens-salon-ballia/">Men's salon &amp; prices</a><a href="/premium-products/">Premium products</a><div class="btns">${waBtn()}${callBtn("Call now", "btn-gold")}</div></nav>
</header>`;
}

export function footer() {
  return `<footer class="site-foot"><div class="wrap">
<div class="foot-grid">
<div><img src="/img/lakmee-salon-ballia-logo-white.png" alt="${biz.name}" width="180" height="${Math.round(media.logo.light.h / 2)}" loading="lazy"><p class="muted" style="margin-top:16px;max-width:34ch">${biz.tagline}. Run by ${biz.owner} since ${biz.founded}. Walk-ins welcome; appointments recommended for bridal and hair treatments.</p></div>
<div><p class="foot-h">Visit</p><address style="font-style:normal" class="muted"><strong style="color:var(--on-dark)">${biz.name}</strong><br>${biz.street},<br>${biz.locality}, ${biz.region} ${biz.postalCode}</address><p style="margin-top:10px"><a href="${biz.maps}" target="_blank" rel="noopener">Get directions →</a></p></div>
<div><p class="foot-h">Hours &amp; contact</p><ul><li class="muted">${biz.hours}</li><li><a href="${tel}">${biz.phoneDisplay}</a></li><li><a href="${wa()}" target="_blank" rel="noopener">WhatsApp us</a></li><li><a href="${biz.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${biz.youtube}" target="_blank" rel="noopener">YouTube</a></li><li><a href="${biz.maps}" target="_blank" rel="noopener">Google reviews</a></li><li><a href="${biz.reviewUrl}" target="_blank" rel="noopener">Write a review</a></li></ul></div>
<div><p class="foot-h">Explore</p><ul>${[["/services/", "Services & price list"], ["/bridal-makeup/", "Bridal & engagement makeup"], ["/makeup-artist-ballia/", "Makeup artist in Ballia"], ["/hair-salon-ballia/", "Hair salon: keratin & colour"], ["/premium-products/", "Premium products"], ["/offers/", "Offers"], ["/gallery/", "Gallery"], ["/blog/", "Beauty blog"], ["/about/", "About us"], ["/contact/", "Contact & booking"]].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
</div>
<div class="foot-base"><span>© <span data-year>2026</span> ${biz.name}. All rights reserved.</span><span>Brand names mentioned belong to their respective owners.</span></div>
</div></footer>
<nav class="actionbar" aria-label="Quick contact"><a class="ab-call" href="${tel}">${icon.phone}Call</a><a class="ab-wa" href="${wa()}" target="_blank" rel="noopener">${icon.wa}WhatsApp</a></nav>`;
}

export function crumbs(items) {
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([h, t], i) => ` / ${i === items.length - 1 ? `<span aria-current="page">${t}</span>` : `<a href="${h}">${t}</a>`}`).join("")}</nav>`;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["/", "Home"], ...items].map(([h, t], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: SITE_URL + h })) };
  return { html, ld };
}

export function faq(items) {
  const html = `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
  const strip = (s) => s.replace(/<[^>]+>/g, "");
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) };
  return { html, ld };
}

export function salonLD() {
  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "HairSalon"],
    "@id": SITE_URL + "/#salon",
    name: biz.name,
    alternateName: biz.alternateName,
    description: "Unisex salon in Ballia for bridal, engagement and party makeup, haircuts, hair colour, keratin, smoothening, hair botox, facials, waxing, nails and men's grooming.",
    url: SITE_URL + "/",
    telephone: biz.phoneE164,
    image: [SITE_URL + "/img/bridal-makeup-ballia-hero.jpg", SITE_URL + "/img/lakmee-salon-ballia-storefront.jpg", SITE_URL + "/img/lakmee-salon-ballia-interior.jpg"],
    logo: SITE_URL + "/icons/logo-512.png",
    priceRange: "₹100 – ₹19,000",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Card",
    foundingDate: biz.founded,
    founder: { "@type": "Person", name: biz.owner },
    address: { "@type": "PostalAddress", streetAddress: biz.street, addressLocality: biz.locality, addressRegion: biz.region, postalCode: biz.postalCode, addressCountry: biz.country },
    geo: { "@type": "GeoCoordinates", latitude: biz.lat, longitude: biz.lng },
    hasMap: biz.maps,
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "20:00" }],
    areaServed: biz.areas.map((a) => ({ "@type": "Place", name: a + (a.includes("Ballia") ? "" : ", Ballia") })),
    sameAs: [biz.instagram, biz.youtube, biz.maps, biz.justdial, biz.facebook].filter(Boolean),
    knowsAbout: ["Bridal makeup", "HD makeup", "Airbrush makeup", "Engagement makeup", "Keratin treatment", "Hair smoothening", "Hair botox", "Nanoplastia", "Hair colour", "Balayage", "HydraFacial", "O3+ facial", "Waxing", "Nail extensions", "Men's grooming"],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Salon services", itemListElement: ["Bridal makeup", "Engagement makeup", "Party makeup", "Haircut", "Hair colour", "Keratin & smoothening", "Hair spa", "Facials", "Waxing", "Nail art & extensions", "Men's grooming", "Groom makeup"].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })) },
  };
}

/* ---------- salon menu renderer (women / men) ---------- */
import { LEN } from "./menu.mjs";
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
export function menuHTML(groups, who) {
  const book = (n) => `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(`Hi Lakme Salon Ballia, I'd like to book (${who}): ${n}. Please share an available slot.`)}`;
  const priceCell = (p, o) => {
    if (p == null && !o?.offer) return `<span class="mp-ask">Ask</span>`;
    if (p == null) return `<span class="mp-offer">${rupee(o.offer)}</span>`;
    if (typeof p === "number") return o?.offer ? `<s>${rupee(p)}</s> <span class="mp-offer">${rupee(o.offer)}</span>` : `<b>${rupee(p)}</b>`;
    return `<span class="mp-lens">${Object.entries(p).map(([k, v]) => `<span><small>${LEN[k]}</small> ${rupee(v)}</span>`).join("")}</span>`;
  };
  const nav = `<nav class="rc-nav" aria-label="${who} menu categories"><div class="wrap"><ul>${groups.map((g) => `<li><a href="#${g.id}">${g.title.split(/[,&]/)[0].trim()}</a></li>`).join("")}</ul></div></nav>`;
  const cats = groups.map((g) => `<section class="rc-cat" id="${g.id}" aria-labelledby="h-${g.id}"><h2 id="h-${g.id}">${g.title}</h2>${g.note ? `<p class="note">${g.note}</p>` : ""}<ul class="rc-list">${g.items.map(([n, p, o]) => {
    const save = o?.offer && typeof p === "number" ? `<span class="mp-save">Save ${rupee(p - o.offer)}</span>` : o?.offer && p && typeof p === "object" ? `<span class="mp-save">Offer from ${rupee(o.offer)}</span>` : o?.offer ? `<span class="mp-save">Offer</span>` : "";
    return `<li data-s="${(n + " " + g.title).toLowerCase()}"><span class="rc-n">${n}${save}</span><span class="rc-p">${priceCell(p, o)}</span><a class="rc-b" href="${book(n)}" target="_blank" rel="noopener" aria-label="Book ${n} on WhatsApp">Book</a></li>`;
  }).join("")}</ul></section>`).join("");
  return { nav, cats };
}
