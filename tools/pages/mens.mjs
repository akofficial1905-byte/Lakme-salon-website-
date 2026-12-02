import { pic, frame, crumbs, faq, menuHTML, media, icon } from "../lib.mjs";
import { biz, inr, wa, prices, reviews, SITE_URL } from "../site.mjs";
import { menMenu } from "../menu.mjs";

const C = crumbs([["/mens-salon-ballia/", "Men's salon"]]);
const M = menuHTML(menMenu, "men");
const book = (t) => wa(`Hi Lakme Salon Ballia, I'd like to book (men): ${t}. Please share an available slot.`);
const vid = (slug, label) => { const v = media.videos[slug]; return v ? `<figure class="m-reel"><video controls muted playsinline preload="none" width="${v.w}" height="${v.h}" poster="/img/${slug}-poster.webp" aria-label="${label}"><source src="/video/${slug}.mp4" type="video/mp4"></video></figure>` : ""; };
const F = faq([
  ["Is there a men's salon in Ballia near Naya Chowk?", `Yes. ${biz.name} at Naya Chowk, opposite Ramlila Maidan, has a separate men's section for haircuts, fades, beard grooming, colour, hair spa, de-tan and groom makeup.`],
  ["How much is a men's haircut in Ballia?", `A haircut by a stylist is ${inr(250)} on our menu and ${inr(200)} on the current offer. A senior stylist cut is ${inr(300)}. Every cut includes consultation, shampoo, conditioning and blow-dry with styling products.`],
  ["How much does beard trimming cost?", `A beard trim is ${inr(260)} on the menu (${inr(100)} on offer), trim, shape and wash ${inr(330)}, and the full trim, shape, wash and styling ${inr(500)}. A beard spa is ${inr(760)}.`],
  ["Do you colour beards and grey hair for men?", `Yes. Global hair colour is ${inr(800)}, beard colour ${inr(380)}, and ammonia-free options start at ${inr(860)} for global colour. Beard & moustache colour with henna and amla is ${inr(600)}.`],
  ["Do you do hair smoothening for men?", `Yes. Men's straightening/smoothening is ${inr(2400)} and cysteine kera-smooth is ${inr(3300)}.`],
  ["Do you offer groom packages?", "Yes. Grooms usually book a de-tan or facial 1–2 weeks before, a final haircut and beard line-up a few days before, and groom makeup and styling on the day. Ask on WhatsApp for a groom package."],
]);
const pkgs = prices.mensPackages.map((p) => `<article class="deal m-deal"><span class="deal-tag">Package</span><h3>${p.name}</h3><p class="deal-items">${p.items}</p><p class="deal-price"><s>${inr(p.regular)}</s><span class="deal-just">Just</span><b>${inr(p.offer)}</b></p><p class="deal-save">You save ${inr(p.regular - p.offer)}</p><a class="btn deal-btn m-btn" href="${book(`${p.name} package at ${inr(p.offer)}`)}" target="_blank" rel="noopener">Book now</a></article>`).join("");
const heroImg = media.images["mens-skin-fade-haircut-ballia"];

export default {
  route: "/mens-salon-ballia/",
  title: "Best Men's Salon in Ballia | Haircut ₹200 | Lakme Salon",
  description: "Men's salon at Naya Chowk, Ballia: haircut from ₹200, fades, beard trim & styling, hair colour, hair spa, de-tan and groom makeup. Full men's price list.",
  og: "blog-mens-salon-ballia-grooming-guide",
  bodyClass: "theme-men",
  preload: heroImg ? `<link rel="preload" as="image" type="image/avif" imagesrcset="${heroImg.widths.map((w) => `/img/mens-skin-fade-haircut-ballia-${w}.avif ${w}w`).join(", ")}" imagesizes="(min-width:1024px) 460px, 100vw" fetchpriority="high">` : "",
  ld: [C.ld, F.ld,
    { "@context": "https://schema.org", "@type": "Service", name: "Men's salon services in Ballia", serviceType: "Men's grooming", areaServed: "Ballia, Uttar Pradesh", provider: { "@id": SITE_URL + "/#salon" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Men's menu", itemListElement: menMenu.flatMap((g) => g.items.filter((i) => i[1] || i[2]?.offer).map(([n, p, o]) => ({ "@type": "Offer", name: n, price: o?.offer ?? p, priceCurrency: "INR" }))) } }],
  body: `
<section class="m-hero"><div class="wrap m-hero-in">
 <div data-enter>${C.html}
  <p class="m-eyebrow">Men's section · Naya Chowk, Ballia</p>
  <h1>Best men's salon in Ballia: haircut, fade &amp; beard</h1>
  <p class="lede">A separate men's section with its own chair and stylist. Haircut from <strong>${inr(200)}</strong>, beard from <strong>${inr(100)}</strong>, plus colour, hair spa, de-tan and groom makeup, all at fixed menu prices.</p>
  <div class="btns"><a class="btn m-btn" href="${book("a haircut")}" target="_blank" rel="noopener">${icon.wa}Book a haircut</a><a class="btn btn-ghost" href="#menu">See men's prices</a></div>
  <ul class="m-stats"><li><b>${inr(200)}</b><span>Haircut (offer)</span></li><li><b>${inr(100)}</b><span>Beard trim (offer)</span></li><li><b>${inr(499)}</b><span>Grooming package</span></li></ul>
 </div>
 <div class="m-hero-pics">
  <figure class="ph m-main">${pic("mens-skin-fade-haircut-ballia", { eager: true, sizes: "(min-width:1024px) 460px, 100vw" })}</figure>
  <figure class="ph m-side">${pic("mens-beard-styling-ballia", { sizes: "(min-width:1024px) 260px, 50vw" })}</figure>
 </div>
</div></section>

<section class="sec m-sec" aria-labelledby="m-looks"><div class="wrap">
 <div class="sec-head"><h2 id="m-looks">Men's haircut &amp; beard styles in Ballia</h2><a class="link" href="/gallery/#men">More men's looks</a></div>
 <div class="m-grid">
  ${["mens-side-fade-haircut", "mens-undercut-styling", "mens-haircut-styling-ballia", "mens-beard-grooming-ballia", "groom-look-ballia-sherwani", "mens-facial-ballia", "groom-makeup-ballia-ivory-sherwani", "kids-haircut-ballia"].filter((s) => media.images[s]).map((s) => `<a class="ph" href="/gallery/#men">${pic(s, { sizes: "(min-width:900px) 25vw, 50vw" })}</a>`).join("")}
 </div>
</div></section>

<section class="sec m-dark" aria-labelledby="m-pk"><div class="wrap">
 <div class="sec-head"><h2 id="m-pk">Men's grooming packages: save up to ${Math.max(...prices.mensPackages.map((p) => Math.round(((p.regular - p.offer) / p.regular) * 100)))}%</h2><p>Bundle the services you book anyway, for less. Ask which packages are running this week.</p></div>
 <div class="deals">${pkgs}</div>
</div></section>

<div id="menu"></div>
<section class="page-hero m-menu-hero" style="padding:44px 0 28px"><div class="wrap">
 <h2 style="margin:0 0 8px">Men's salon price list in Ballia</h2>
 <div class="who-switch" role="group" aria-label="Choose menu"><a href="/price-list/">Women's menu</a><a href="/mens-salon-ballia/#menu" aria-current="page">Men's menu</a></div>
 <div class="rc-search"><label for="rc-q" class="sr-only">Search men's services</label><input id="rc-q" type="search" placeholder="Search: fade, beard, colour, spa…" autocomplete="off"><p id="rc-none" class="note" hidden>No service matches. <a href="${wa("Hi, do you offer ")}" target="_blank" rel="noopener">Ask us on WhatsApp</a></p></div>
</div></section>
${M.nav}
<section class="sec" style="padding-top:40px" aria-label="Men's price list"><div class="wrap rc-grid">${M.cats}
 <p class="note" style="grid-column:1/-1">Prices in Indian rupees from our men's menu. Green badges are current offers.</p>
</div></section>

<section class="sec m-dark" aria-labelledby="m-vid"><div class="wrap">
 <div class="sec-head"><h2 id="m-vid">Men's haircut &amp; beard videos</h2><a class="link" style="color:var(--m-accent)" href="${biz.instagram}" target="_blank" rel="noopener">Follow on Instagram</a></div>
 <div class="m-reels">${vid("mens-skin-fade-reel", "Skin fade haircut reel")}${vid("mens-beard-grooming-reel", "Beard grooming reel")}</div>
</div></section>

<section class="sec m-sec" aria-labelledby="m-rev"><div class="wrap pair" style="align-items:center">
 <div><h2 id="m-rev">What our men's clients say</h2>
  <blockquote class="m-quote">“${reviews[4].text}”</blockquote><p class="muted">${reviews[4].name} · Google review</p>
  <p style="margin-top:18px"><a class="link" href="/blog/mens-salon-ballia-grooming-guide/">Men's grooming guide: face shapes, beards &amp; groom prep</a></p></div>
 ${frame("mens-section-lakmee-salon-ballia", "r11", { sizes: "(min-width:768px) 50vw, 100vw" })}
</div></section>

<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>Men's salon in Ballia: questions</h2></div>${F.html}</div></section>

<section class="sec m-band"><div class="wrap" style="text-align:center;max-width:820px"><h2>Walk in, or skip the wait</h2><p class="lede" style="margin:0 auto">Book your slot on WhatsApp and we'll have the chair ready.</p><div class="btns" style="justify-content:center"><a class="btn m-btn" href="${book("a slot")}" target="_blank" rel="noopener">${icon.wa}Book on WhatsApp</a><a class="btn btn-ghost" href="tel:${biz.phoneE164}">${icon.phone}Call ${biz.phoneDisplay}</a></div></div></section>`,
};
