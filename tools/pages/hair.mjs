import { pic, crumbs, faq, media } from "../lib.mjs";
import { biz, inr, wa, prices, reviews, SITE_URL } from "../site.mjs";

const C = crumbs([["/hair-salon-ballia/", "Hair salon"]]);
const book = (t) => wa(`Hi Lakme Salon Ballia, I'd like to book: ${t}. Please share an available slot.`);
const tex = Object.fromEntries(prices.hairTexture);
const vid = (slug, label) => { const v = media.videos[slug]; return v ? `<figure class="ph" style="margin:0"><video controls muted playsinline preload="none" width="${v.w}" height="${v.h}" poster="/img/${slug}-poster.webp" aria-label="${label}" style="width:100%;height:auto;display:block"><source src="/video/${slug}.mp4" type="video/mp4"></video></figure>` : ""; };
const grid = (slugs) => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px">${slugs.filter((s) => media.images[s]).map((s) => `<a class="ph" href="/gallery/">${pic(s, { sizes: "(min-width:900px) 25vw, 50vw" })}</a>`).join("")}</div>`;
const F = faq([
  ["Which is the best hair salon in Ballia?", `Look for a salon that shows real before-and-after work, publishes prices and uses professional brands. ${biz.name} at Naya Chowk, opposite Ramlila Maidan, does haircuts, colour, keratin, smoothening, hair botox and nanoplastia for women and men, rated ${biz.rating.value}/5 from ${biz.rating.count} Google reviews.`],
  ["How much does keratin or smoothening cost in Ballia?", `On our current offer: smoothening/rebonding ${inr(tex["Rebonding / Smoothening"])}, premium keratin ${inr(tex["Premium Keratin"])}, hair botox ${inr(tex["Hair Botox"])}, nanoplastia ${inr(tex["Premium Nanoplastia"])}, Botoliss ${inr(tex["Botoliss"])} and Kera Smoothening ${inr(tex["Kera Smoothening"])}. The final price depends on hair length; we confirm it before we start.`],
  ["How much is a women's haircut?", `A haircut by a stylist is ${inr(prices.haircutOffer)} on the current offer, including consultation, wash, cut and finish. Men's haircuts start at ${inr(200)}.`],
  ["Which hair colour brands do you use?", "Schwarzkopf Igora Royal, Essensity (ammonia-free) and Paradyes Free Spirit. Ammonia-free options are available for global colour and root touch-up."],
  ["What is the difference between keratin, smoothening and hair botox?", "Smoothening makes hair straight and sleek for months. Keratin reduces frizz while keeping some natural movement. Hair botox is a repair treatment that adds shine and softness without changing the hair's shape. We'll recommend one after a free hair consultation."],
  ["How long does a smoothening or keratin treatment take?", "Usually 2–4 hours depending on hair length and thickness. Book ahead on WhatsApp so a senior stylist is free for you."],
]);

export default {
  route: "/hair-salon-ballia/",
  title: "Hair Salon in Ballia | Keratin, Smoothening & Colour | Lakme",
  description: `Hair salon at Naya Chowk, Ballia: keratin ${inr(tex["Premium Keratin"])}, smoothening ${inr(tex["Rebonding / Smoothening"])}, hair botox, nanoplastia, global colour, highlights and haircuts from ${inr(prices.haircutOffer)}.`,
  og: "blog-keratin-smoothening-botox-nanoplastia-ballia",
  ld: [C.ld, F.ld,
    { "@context": "https://schema.org", "@type": "Service", name: "Hair salon services in Ballia", serviceType: "Hair salon", areaServed: "Ballia, Uttar Pradesh", provider: { "@id": SITE_URL + "/#salon" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Hair treatments", itemListElement: prices.hairTexture.map(([n, p]) => ({ "@type": "Offer", name: n, price: p, priceCurrency: "INR" })) } }],
  body: `
<section class="page-hero"><div class="wrap pair" style="align-items:center">
 <div data-enter>${C.html}
  <h1>Hair salon in Ballia: keratin, smoothening &amp; colour</h1>
  <p class="lede">Haircuts, global colour, highlights, keratin, smoothening, hair botox and nanoplastia at our salon in Naya Chowk, opposite Ramlila Maidan. Prices are listed openly, and every treatment starts with a free hair consultation.</p>
  <div class="btns"><a class="btn btn-wa" href="${book("a hair consultation")}" target="_blank" rel="noopener">Book on WhatsApp</a><a class="btn btn-ghost" href="/price-list/#texture">Full hair price list</a></div>
 </div>
 <figure class="ph" style="margin:0">${pic("hair-smoothening-result-ballia", { eager: true, sizes: "(min-width:900px) 45vw, 100vw" })}</figure>
</div></section>

<section class="sec" aria-labelledby="h-tex"><div class="wrap">
 <div class="sec-head"><h2 id="h-tex">Keratin, smoothening &amp; hair botox prices in Ballia</h2><p>Current offer prices. The final price depends on hair length and is confirmed before we start.</p></div>
 <dl class="dl">${prices.hairTexture.map(([n, p]) => `<dt>${n}</dt><dd><b>${inr(p)}</b> · <a class="link" href="${book(n)}" target="_blank" rel="noopener">Book</a></dd>`).join("")}</dl>
</div></section>

<section class="sec alt" aria-labelledby="h-res"><div class="wrap">
 <div class="sec-head"><h2 id="h-res">Smoothening &amp; keratin results</h2><a class="link" href="/gallery/">See the full gallery</a></div>
 ${grid(["hair-smoothening-sleek-ballia", "hair-keratin-ash-straight", "hair-straightening-result-ballia", "hair-blowdry-curls-ballia"])}
</div></section>

<section class="sec" aria-labelledby="h-col"><div class="wrap">
 <div class="sec-head"><h2 id="h-col">Hair colour, highlights &amp; balayage in Ballia</h2><p>Global colour, root touch-up, highlights and balayage with Schwarzkopf and ammonia-free options.</p></div>
 ${grid(["hair-colour-copper-balayage-ballia", "hair-colour-caramel-waves-ballia", "hair-colour-burgundy-ballia", "hair-colour-ash-brown-waves", "hair-colour-copper-red-ballia", "hair-colour-caramel-balayage-curls", "hair-colour-red-streaks", "hair-colour-copper-bob"])}
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:22px;max-width:820px">${vid("hair-colour-reveal-ballia", "Hair colour reveal video")}${vid("hair-colour-caramel-balayage-reel", "Caramel balayage reel")}${vid("hair-colour-red-streaks-reel", "Red streaks reel")}</div>
</div></section>

<section class="sec alt" aria-labelledby="h-cut"><div class="wrap pair" style="align-items:center">
 <div><h2 id="h-cut">Haircuts &amp; styling for women and men</h2>
  <p>Women's haircut by a stylist ${inr(prices.haircutOffer)}, including consultation, wash, cut and finish. Blow-dry, curls, ironing and party up-styles are on the <a class="link" href="/price-list/">price list</a>. Men have a separate section with haircuts from ${inr(200)}: see the <a class="link" href="/mens-salon-ballia/">men's salon</a>.</p>
  <blockquote style="margin:20px 0 0;font:500 1.3rem/1.35 var(--serif);font-style:italic">“${reviews[2].text}”</blockquote><p class="muted">${reviews[2].name} · Google review</p></div>
 <figure class="ph" style="margin:0">${pic("hair-styling-at-work", { sizes: "(min-width:900px) 45vw, 100vw" })}</figure>
</div></section>

<section class="sec"><div class="wrap"><div class="sec-head"><h2>Hair salon in Ballia: questions</h2></div>${F.html}</div></section>

<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px"><h2>Not sure which treatment suits your hair?</h2><p class="lede" style="margin:0 auto">Send a photo of your hair on WhatsApp and we'll suggest the right treatment and price, or visit us at Naya Chowk.</p><div class="btns" style="justify-content:center"><a class="btn btn-wa" href="${book("a hair consultation")}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn btn-gold" href="${biz.maps}" target="_blank" rel="noopener">Get directions</a></div></div></section>`,
};
