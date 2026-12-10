import { pic, frame, waBtn, callBtn, icon, faq, media } from "../lib.mjs";
import { biz, reviews, prices, inr, wa, offersNow } from "../site.mjs";

const hero = media.images["bridal-makeup-ballia-hero"];
const preload = `<link rel="preload" as="image" type="image/avif" imagesrcset="${hero.widths.map((w) => `/img/bridal-makeup-ballia-hero-${w}.avif ${w}w`).join(", ")}" imagesizes="(min-width:1024px) 520px, 100vw" fetchpriority="high">`;

const F = faq([
  ["Which is the best salon in Ballia for bridal makeup?", `${biz.name} at Naya Chowk is rated ${biz.rating.value}/5 on Google by ${biz.rating.count} clients and has done bridal makeup in Ballia since ${biz.founded}. Bridal packages run from ${inr(9999)} (Classic Cream) to ${inr(24999)} (Signature), with HD, MAC HD and airbrush options; every package includes hairstyling, draping, nail paint and lashes.`],
  ["Is Lakme Salon Ballia a unisex salon?", "Yes. We have separate sections for women and men, with haircuts, beard styling, hair colour, de-tan, facials and groom makeup for men."],
  ["What are your timings?", `We are open ${biz.hours}, including Sundays. Walk-ins are welcome; for bridal makeup, keratin or smoothening please book ahead on WhatsApp.`],
  ["How much does engagement makeup cost in Ballia?", `Our engagement makeup starts at ${inr(6999)} for Classic Cream makeup and goes up to ${inr(18999)} for Signature makeup. Airbrush packages come with free party makeup.`],
  ["Do you do keratin, smoothening and hair botox?", `Yes. Rebonding or smoothening starts at ${inr(3999)}, hair botox and premium keratin at ${inr(4999)}, Botoliss at ${inr(5999)}. The final price depends on hair length.`],
  ["Which brands do you use?", `For makeup we use brands such as M·A·C, Huda Beauty, Bobbi Brown, Estée Lauder, Lakmé, PAC, Character and Temptu airbrush. For hair we use Moroccanoil, Schwarzkopf Professional and Beauty Garage. <a href="/premium-products/">See why these matter</a>.`],
  ["Where exactly is the salon?", `${biz.street}, ${biz.locality}, ${biz.region} ${biz.postalCode}. We are opposite Ramlila Maidan at Naya Chowk.`],
  ["How do I book an appointment?", `Message us on WhatsApp or call ${biz.phoneDisplay}. Consultation is free.`],
]);

const services = [
  ["bride-makeup-ballia-03", "Bridal & engagement makeup", "HD, MAC HD and airbrush looks that last through the pheras and the photos.", "/bridal-makeup/"],
  ["hair-colour-copper-red-ballia", "Haircut, colour & styling", `Precision cuts, global colour, highlights and balayage. Women's haircut offer at ${inr(prices.haircutOffer)}.`, "/services/#hair"],
  ["hair-smoothening-result-ballia", "Keratin, smoothening & botox", `Frizz-free, glossy hair from ${inr(3999)}, with Moroccanoil and Beauty Garage care.`, "/services/#hair-treatments"],
  ["bridal-makeup-closeup-gold-jewellery", "Facials & skin", "HydraFacial, O3+, clean-ups and de-tan for a clear, camera-ready glow.", "/services/#skin"],
  ["mens-skin-fade-haircut-ballia", "Men's salon", `Fades, haircut ${inr(200)}, beard ${inr(100)}, colour, hair spa and groom makeup in our men's section.`, "/mens-salon-ballia/"],
  ["nail-extensions-ballia", "Waxing & nails", `Flavoured and argan-oil waxing combos from ${inr(1050)}, nail paint and extensions.`, "/services/#waxing"],
];

export default {
  route: "/",
  title: "Best Salon in Ballia | Lakme Salon: Makeup, Hair, Skin",
  description: "Best salon in Ballia at Naya Chowk: bridal makeup artist, hair, keratin, facials & men's grooming. Unisex beauty parlour, 4.8★ on Google.",
  og: "home",
  preload,
  ld: [F.ld],
  body: `
<section class="hero" aria-labelledby="h1">
 <div class="wrap hero-in">
  <div data-enter>
   <p class="eyebrow">Unisex salon · Naya Chowk, Ballia · Since ${biz.founded}</p>
   <h1 id="h1"><em class="gold">Best salon in Ballia</em> for bridal makeup, hair &amp; skin</h1>
   <p class="lede">${biz.name} is where Ballia's brides, grooms and regulars come for HD and airbrush makeup, keratin and colour, facials and sharp men's cuts, done with premium products and free consultation.</p>
   <div class="btns"><a class="btn btn-royal" href="${wa("Hi, I'd like to book makeup for my function on: ")}" target="_blank" rel="noopener">Book your makeup now</a>${waBtn("WhatsApp us")}</div>
   <ul class="figures">
    <li><b>${biz.founded}</b><span>Serving Ballia since</span></li>
    <li><b>${biz.rating.value}★</b><span>Google rating</span></li>
    <li><b>${biz.rating.count}</b><span>Google reviews</span></li>
    <li><b>2</b><span>Sections: women &amp; men</span></li>
   </ul>
  </div>
  <div class="depth" aria-hidden="false">
   <div class="depth-stage">
    <figure class="ph ph-main arch">${pic("bridal-makeup-ballia-hero", { eager: true, sizes: "(min-width:1024px) 520px, 100vw" })}</figure>
    <figure class="ph r45 float f1">${pic("hair-colour-caramel-waves-ballia", { sizes: "240px" })}</figure>
    <figure class="ph r45 float f2">${pic("groom-makeup-ballia", { sizes: "240px" })}</figure>
   </div>
  </div>
 </div>
</section>

<section class="sec" style="padding:36px 0" aria-label="Explore">
 <div class="wrap explore">
  ${[
    ["/bridal-makeup/", "Bridal makeup", `from ${inr(9999)}`, `<path d="M4 18h16M6 18l-2-9 5 4 3-7 3 7 5-4-2 9"/><circle cx="12" cy="4" r="1"/>`],
    ["/price-list/", "Price list", "Full women's menu", `<path d="M7 3h10v18l-5-3-5 3z"/><path d="M10 8h4M10 12h4"/>`],
    ["/offers/", "Offers", "Running now", `<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>`],
    ["/services/#hair-treatments", "Keratin & hair", `from ${inr(3999)}`, `<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>`],
    ["/services/#skin", "Facials & skin", `from ${inr(550)}`, `<path d="M12 21c-4-3-8-6-8-11a8 8 0 0 1 16 0c0 5-4 8-8 11z"/><path d="M12 8c-2 2-2 5 0 7 2-2 2-5 0-7z"/>`],
    ["/mens-salon-ballia/", "Men & grooms", `haircut ${inr(200)}`, `<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`],
  ].map(([h, t, s, d]) => `<a href="${h}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg><span>${t}<br><small>${s}</small></span></a>`).join("")}
 </div>
</section>

<section class="sec dark" aria-labelledby="offers-now" style="padding:64px 0">
 <div class="wrap">
  <div class="sec-head"><h2 id="offers-now">Salon offers in Ballia running now</h2><a class="btn btn-royal" href="${wa("Hi, I'd like to book makeup for my function on: ")}" target="_blank" rel="noopener">Book your makeup now</a></div>
  <div class="offer-cards">${offersNow.map((o) => `<div class="offer-card"><span class="tag">${o.tag}</span><b><a href="${o.href}">${o.title}</a></b><small>${o.text}</small><a class="btn btn-royal" style="margin-top:auto;min-height:44px;padding:10px 14px" href="${wa(`Hi Lakme Salon Ballia, I'd like to book this offer: ${o.title}. Please share an available slot.`)}" target="_blank" rel="noopener">Book now</a></div>`).join("")}</div>
 </div>
</section>

<section class="sec" aria-labelledby="svc">
 <div class="wrap">
  <div class="sec-head"><h2 id="svc">Unisex salon services in Ballia: hair, skin, makeup &amp; men</h2><p>From a quick beard line-up to a full bridal day, every service starts with a free consultation and ends with a look you can wear out the door.</p></div>
  <div class="grid g3">
   ${services.map(([img, t, d, href]) => `<a class="card" href="${href}">${frame(img, "r45", { sizes: "(min-width:768px) 33vw, 100vw" })}<h3>${t}</h3><p>${d}</p><span class="link">Prices &amp; details</span></a>`).join("")}
  </div>
 </div>
</section>

<section class="sec alt" aria-labelledby="bridal">
 <div class="wrap tall-small">
  <a class="ph r45" href="/bridal-makeup/" aria-label="Bridal makeup in Ballia">${pic("bridal-makeup-ballia-red-lehenga", { sizes: "(min-width:900px) 590px, 100vw" })}</a>
  <div class="ts-side">
   <div>
    <p class="eyebrow">Bridal &amp; engagement</p>
    <h2 id="bridal">Best makeup artist in Ballia for bridal &amp; engagement looks</h2>
    <p class="lede">Long-wear HD and airbrush bases, lashes that hold through tears, and draping that survives the dance floor. Bridal packages start at <strong>${inr(9999)}</strong>, engagement at <strong>${inr(6999)}</strong>, and every airbrush package adds <strong>free party makeup</strong>.</p>
    <ul class="price-list" style="margin:18px 0 22px">
     ${prices.bridal.filter((_, i) => [0, 1, 3, 6].includes(i)).map(([n, p]) => `<li><span>Bridal ${n}</span><span>${inr(p)}</span></li>`).join("")}
    </ul>
    <a class="link" href="/bridal-makeup/">See all bridal &amp; engagement packages</a>
   </div>
   <a class="ph r11" href="/gallery/#bridal" aria-label="Bridal gallery">${pic("bridal-hairstyle-roses-bun", { sizes: "(min-width:900px) 300px, 60vw" })}</a>
  </div>
 </div>
</section>

<section class="sec" aria-labelledby="ba">
 <div class="wrap">
  <div class="sec-head"><h2 id="ba">Makeup before &amp; after at our Ballia salon</h2><p>Real clients, same light, same day. Skin prep, colour correction and soft-glam eyes do the work, not filters.</p></div>
  <div class="ba">
   <a class="ph r34" href="/gallery/#before-after">${pic("makeup-before-after-ballia", { sizes: "(min-width:768px) 50vw, 100vw" })}</a>
   <a class="ph r34" href="/gallery/#before-after">${pic("makeup-before-after-ballia-2", { sizes: "(min-width:768px) 50vw, 100vw" })}</a>
  </div>
 </div>
</section>

<section class="sec dark" aria-labelledby="why">
 <div class="wrap why-grid">
  <a class="why-photo" href="/about/" aria-label="Meet owner ${biz.owner}">${frame("rashmi-kumari-owner-lakmee-salon-ballia", "r45 arch", { sizes: "(min-width:900px) 420px, 100vw" })}<span class="why-cap">${biz.owner}<small>Founder &amp; lead makeup artist</small></span></a>
  <div>
   <div class="sec-head" style="display:block;margin-bottom:28px"><h2 id="why">Why we are rated the best beauty parlour in Ballia</h2><p style="margin-top:14px">Owner ${biz.owner} built the salon in ${biz.founded} around one rule: use the products and techniques you would want on your own wedding day.</p></div>
   <div class="grid g2 why-points">
    <div><h3>EHS-trained hair team</h3><p class="muted">Cutting, colour and chemical services by stylists trained at Esskay Hairdressing School.</p></div>
    <div><h3>Makeup diploma</h3><p class="muted">Makeup diploma from Triloki Prasad Academy, with Lakmé-trained service experts.</p></div>
    <div><h3>Premium products only</h3><p class="muted">M·A·C, Huda Beauty, Bobbi Brown, Estée Lauder, Temptu airbrush, Moroccanoil, Schwarzkopf. <a class="link" style="color:var(--gold)" href="/premium-products/">Why it matters</a></p></div>
    <div><h3>Free consultation</h3><p class="muted">Skin and hair checked first, so you only pay for what will work.</p></div>
   </div>
   <p style="margin-top:8px"><a class="link" style="color:var(--gold)" href="/about/">Meet Rashmi &amp; the team</a></p>
  </div>
 </div>
</section>

<section class="sec" aria-labelledby="rev" style="background:var(--ink-2);color:var(--on-dark)">
 <div class="wrap">
  <div class="sec-head">
   <div class="rating-big"><b>${biz.rating.value}</b><div><span class="stars" aria-hidden="true">★★★★★</span><h2 id="rev" style="font-size:clamp(1.8rem,4vw,2.6rem);margin:6px 0 0">Lakme Salon Ballia reviews</h2></div></div>
   <p style="color:var(--on-dark-muted)">${biz.rating.count} Google reviews. <a class="link" style="color:var(--gold)" href="${biz.maps}" target="_blank" rel="noopener">Read them on Google</a></p>
   <div class="btns"><a class="btn btn-gold" href="${biz.reviewUrl}" target="_blank" rel="noopener">★ Write a Google review</a></div>
  </div>
  <div class="reviews">
   ${reviews.slice(0, 6).map((r) => `<figure class="review"><span class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span><blockquote>“${r.text}”</blockquote><figcaption>${r.name} · Google review</figcaption></figure>`).join("")}
  </div>
 </div>
</section>

<section class="sec" id="visit" aria-labelledby="vis">
 <div class="wrap visit">
  <div class="door">${frame("lakmee-salon-ballia-storefront", "r43", { sizes: "(min-width:900px) 600px, 100vw" })}</div>
  <div>
   <h2 id="vis">Visit the salon at Naya Chowk, Ballia</h2>
   <p class="type-moment"><a href="${biz.maps}" target="_blank" rel="noopener">Naya Chowk, Ballia</a></p>
   <dl class="dl">
    <dt>Address</dt><dd>${biz.street}, ${biz.locality}, ${biz.region} ${biz.postalCode}</dd>
    <dt>Hours</dt><dd>${biz.hours}</dd>
    <dt>Phone</dt><dd><a href="tel:${biz.phoneE164}">${biz.phoneDisplay}</a> (call or WhatsApp)</dd>
    <dt>Serving</dt><dd>${biz.areas.slice(0, 10).join(", ")} and nearby</dd>
   </dl>
   <iframe class="map" style="margin-top:22px" title="Map showing ${biz.name} at Naya Chowk, Ballia" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Lakme%20Salon%20Ballia%2C%20Naya%20Chowk%2C%20Ballia&ll=${biz.lat},${biz.lng}&z=17&output=embed" width="600" height="450"></iframe>
   <div class="btns"><a class="btn" href="${biz.maps}" target="_blank" rel="noopener">Get directions</a><a class="btn btn-ghost" href="${biz.reviewUrl}" target="_blank" rel="noopener">Write a Google review</a></div>
   <p style="margin-top:14px"><a class="link" href="/contact/">Booking form and full contact details</a></p>
  </div>
 </div>
</section>

<section class="sec alt" aria-labelledby="faq">
 <div class="wrap">
  <div class="sec-head"><h2 id="faq">Salon in Ballia: questions people ask</h2><p>Still unsure? <a class="link" href="${wa("Hi, I have a question about your services.")}" target="_blank" rel="noopener">Ask us on WhatsApp</a></p></div>
  ${F.html}
 </div>
</section>

<section class="sec band" aria-labelledby="close">
 <div class="wrap" style="max-width:860px;text-align:center">
  <h2 id="close">Your next look starts with a free consultation</h2>
  <p class="lede" style="margin:0 auto">Tell us the date and the occasion. We'll suggest the look, the products and the price, before you sit in the chair.</p>
  <div class="btns" style="justify-content:center">${waBtn("Book on WhatsApp")}${callBtn("Call the salon")}</div>
 </div>
</section>`,
};
