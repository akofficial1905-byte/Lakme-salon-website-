import { pic, waBtn, callBtn, crumbs } from "../lib.mjs";
import { biz, prices, inr, wa } from "../site.mjs";

const C = crumbs([["/offers/", "Offers"]]);
const book = (what) => wa(`Hi Lakmee Salon Ballia, I'd like to book this offer: ${what}. Please share an available slot.`);
const isAir = (n) => /airbrush/i.test(n);

/** One deal card. was = regular price if known (only real figures from the salon's posters). */
const deal = ({ tag, name, items, now, was, from, badge, hot }) => `
<article class="deal${hot ? " deal-hot" : ""}">
 ${tag ? `<span class="deal-tag">${tag}</span>` : ""}${badge ? `<span class="deal-badge">${badge}</span>` : ""}
 <h3>${name}</h3>
 ${items ? `<p class="deal-items">${items}</p>` : ""}
 <p class="deal-price">${was ? `<s>${inr(was)}</s>` : ""}<span class="deal-just">${from ? "From" : "Just"}</span><b>${inr(now)}</b></p>
 ${was ? `<p class="deal-save">You save ${inr(was - now)} (${Math.round(((was - now) / was) * 100)}% off)</p>` : ""}
 <a class="btn btn-royal deal-btn" href="${book(`${name} at ${inr(now)}`)}" target="_blank" rel="noopener">Book now</a>
</article>`;

const strip = (imgs) => imgs.length ? `<div class="offer-strip">${imgs.map((i) => `<figure class="ph">${pic(i, { sizes: "(min-width:900px) 290px, 25vw" })}</figure>`).join("")}</div>` : "";
const section = (id, eyebrow, title, intro, cards, alt, imgs = []) => `
<section class="sec${alt ? " alt" : ""}" id="${id}" aria-labelledby="h-${id}"><div class="wrap">
 <div class="sec-head"><div><p class="eyebrow">${eyebrow}</p><h2 id="h-${id}">${title}</h2></div>${intro ? `<p>${intro}</p>` : ""}</div>
 ${strip(imgs)}
 <div class="deals">${cards.join("")}</div>
</div></section>`;

const bridalCards = prices.bridal.map(([n, p], i) => deal({ tag: "Bridal", name: `Bridal ${n}`, items: "Makeup, hairstyling, draping, nail paint & eyelashes", now: p, badge: isAir(n) ? "+ FREE party makeup" : "", hot: i === 3 }));
const engCards = prices.engagement.map(([n, p], i) => deal({ tag: "Engagement", name: `Engagement ${n}`, items: "Makeup, hairstyling, draping, nail paint & eyelashes", now: p, badge: isAir(n) ? "+ FREE party makeup" : "", hot: i === 0 }));
const menCards = prices.mensPackages.map((p) => deal({ tag: "Men", name: `${p.name} package`, items: p.items, now: p.offer, was: p.regular, hot: p.offer === 499 }));
const waxCards = prices.waxing.map((w, i) => deal({ tag: "Waxing", name: w.name, items: w.items, now: w.price, hot: i === 0 }));
const texCards = prices.hairTexture.map(([n, p], i) => deal({ tag: "Hair", name: n, items: "Starting price; varies with hair length", now: p, from: true, hot: i === 0 }));

export default {
  route: "/offers/",
  title: "Salon Offers Ballia: Haircut ₹499, Bridal from ₹9,999",
  description: "Current offers at Lakmee Salon Ballia: women's haircut ₹499, men's packages from ₹499, waxing combos ₹1,050, bridal from ₹9,999 with free party makeup.",
  og: "offers",
  ld: [C.ld, { "@context": "https://schema.org", "@type": "OfferCatalog", name: `${biz.name} current offers`, itemListElement: [
    ...prices.bridal.map(([n, p]) => ({ "@type": "Offer", name: `Bridal ${n}`, price: p, priceCurrency: "INR" })),
    ...prices.engagement.map(([n, p]) => ({ "@type": "Offer", name: `Engagement ${n}`, price: p, priceCurrency: "INR" })),
    { "@type": "Offer", name: "Women's haircut", price: prices.haircutOffer, priceCurrency: "INR" },
    ...prices.waxing.map((w) => ({ "@type": "Offer", name: w.name, price: w.price, priceCurrency: "INR" })),
    ...prices.mensPackages.map((p) => ({ "@type": "Offer", name: `${p.name} package`, price: p.offer, priceCurrency: "INR" })),
    ...prices.hairTexture.map(([n, p]) => ({ "@type": "Offer", name: n, price: p, priceCurrency: "INR" })),
  ] }],
  body: `
<section class="page-hero"><div class="wrap">${C.html}
 <p class="eyebrow">Limited-time offers · Naya Chowk, Ballia</p>
 <h1>Salon offers in <em class="gold">Ballia</em>: book now &amp; save</h1>
 <p class="lede">Tap <strong>Book now</strong> on any offer and WhatsApp opens with that offer already typed. Mention it at the salon and the offer price is yours.</p>
 <div class="hero-deals">
  <a href="#haircut"><b>${inr(prices.haircutOffer)}</b><span>Women's haircut</span></a>
  <a href="#men"><b>${inr(499)}</b><span>Men's grooming</span></a>
  <a href="#waxing"><b>${inr(1050)}</b><span>Waxing combo</span></a>
  <a href="#bridal"><b>FREE</b><span>Party makeup with airbrush</span></a>
 </div>
 <ul class="chips" aria-label="Jump to"><li><a href="#bridal">Bridal</a></li><li><a href="#engagement">Engagement</a></li><li><a href="#haircut">Haircut</a></li><li><a href="#waxing">Waxing</a></li><li><a href="#men">Men</a></li><li><a href="#hair">Keratin &amp; smoothening</a></li></ul>
</div></section>

<section class="sec" id="haircut" aria-labelledby="h-haircut"><div class="wrap pair" style="align-items:center">
 <div><p class="eyebrow">Hair</p><h2 id="h-haircut">Women's haircut at just ${inr(prices.haircutOffer)}</h2>
  <p class="lede">Consultation, wash, precision cut and blow-dry finish by our expert stylists with premium products.</p>
  <div class="deals" style="grid-template-columns:1fr;max-width:420px">${deal({ tag: "Hair", name: "Women's haircut", items: "Consultation · wash · cut · blow-dry finish", now: prices.haircutOffer, hot: true })}</div>
 </div>
 <a class="ph" href="/img/offer-haircut-499.jpg" style="max-width:440px;justify-self:center">${pic("offer-haircut-499", { sizes: "(min-width:768px) 440px, 100vw" })}</a>
</div></section>

${section("men", "Men", `Men's grooming packages: save up to ${Math.max(...prices.mensPackages.map((p)=>Math.round(((p.regular-p.offer)/p.regular)*100)))}%`, "Our men's section packages bundle the services you book anyway, for less.", menCards, true, ["mens-skin-fade-haircut-ballia", "mens-beard-styling-ballia", "mens-undercut-styling", "groom-look-ballia-sherwani"])}
${section("waxing", "Waxing", "Waxing combos from just " + inr(1050), "Full arms, full legs and peel-off underarms in one sitting.", waxCards, false, ["bridal-nail-art-pink-glitter", "lakmee-salon-ballia-interior", "nail-extensions-glitter", "bridal-nail-art-mehndi"])}
${section("bridal", "Bridal", "Bridal makeup from " + inr(9999) + ", party makeup FREE with airbrush", "Every package includes makeup, hairstyling, draping, nail paint and eyelashes.", bridalCards, true, ["bridal-makeup-ballia-nath-closeup", "bridal-makeup-ballia-kundan", "bride-makeup-ballia-03", "bridal-makeup-ballia-red-bride"])}
${section("engagement", "Engagement", "Engagement makeup from just " + inr(6999), "Book any airbrush package and get party makeup free for another function.", engCards, false, ["engagement-makeup-ballia-soft-glam", "engagement-makeup-ballia-gold-gown", "party-makeup-ballia-pink-lehenga", "engagement-makeup-ballia-roses"])}
${section("hair", "Hair treatments", "Smoothening from " + inr(3999) + ", keratin &amp; botox from " + inr(4999), "Frizz-free, glossy hair with Beauty Garage and Moroccanoil care.", texCards, true, ["hair-smoothening-sleek-ballia", "hair-keratin-ash-straight", "hair-colour-caramel-balayage-curls", "hair-straightening-result-ballia"])}

<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px"><h2>Limited-time offers. Book your slot today</h2><p class="lede" style="margin:0 auto">Bridal and festive dates fill fastest. Send your date on WhatsApp and we'll hold it.</p><div class="btns" style="justify-content:center"><a class="btn btn-royal" href="${book("an offer from your website")}" target="_blank" rel="noopener">Book now on WhatsApp</a>${callBtn("Call the salon")}</div></div></section>`,
};
