import { pic, crumbs, faq, media } from "../lib.mjs";
import { biz, inr, wa, prices, reviews, SITE_URL } from "../site.mjs";

const C = crumbs([["/makeup-artist-ballia/", "Makeup artist"]]);
const book = (t) => wa(`Hi Lakme Salon Ballia, I'd like to book makeup: ${t}. Please share availability for my date.`);
const minEng = Math.min(...prices.engagement.map((p) => p[1]));
const minBri = Math.min(...prices.bridal.map((p) => p[1]));
const vid = (slug, label) => { const v = media.videos[slug]; return v ? `<figure class="ph" style="margin:0"><video controls muted playsinline preload="none" width="${v.w}" height="${v.h}" poster="/img/${slug}-poster.webp" aria-label="${label}" style="width:100%;height:auto;display:block"><source src="/video/${slug}.mp4" type="video/mp4"></video></figure>` : ""; };
const grid = (slugs) => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px">${slugs.filter((s) => media.images[s]).map((s) => `<a class="ph" href="/gallery/">${pic(s, { sizes: "(min-width:900px) 25vw, 50vw" })}</a>`).join("")}</div>`;
const F = faq([
  ["Who is the best makeup artist in Ballia?", `Choose an artist whose real work you can see, who lists prices and uses professional products. At ${biz.name}, makeup is led by owner ${biz.owner}, who has run the salon at Naya Chowk since ${biz.founded}. The salon is rated ${biz.rating.value}/5 from ${biz.rating.count} Google reviews.`],
  ["How much does engagement makeup cost in Ballia?", `Engagement makeup starts at ${inr(minEng)} (Classic Cream) and goes up to ${inr(Math.max(...prices.engagement.map((p) => p[1])))} for Signature makeup, with HD and airbrush options in between. Hairstyling, draping, nails and lashes are included.`],
  ["How much is bridal makeup?", `Bridal makeup starts at ${inr(minBri)}. See the <a href="/bridal-makeup/">bridal makeup page</a> for every package and what's included.`],
  ["Do you do party makeup and saree draping?", "Yes. Party, reception, haldi and mehendi looks, saree draping and hairstyling are all done at the salon. Message us on WhatsApp with the occasion and date for a price."],
  ["What is the difference between HD and airbrush makeup?", "HD makeup uses creams and liquids for a natural, camera-ready finish. Airbrush makeup is sprayed on in fine layers, so it feels light and usually lasts longer in heat and sweat. We'll suggest one based on your skin and the event."],
  ["Do you do makeup for grooms and men?", "Yes. Groom makeup and styling is done in our men's section. See the <a href=\"/mens-salon-ballia/\">men's salon</a> page."],
]);

export default {
  route: "/makeup-artist-ballia/",
  title: `Makeup Artist in Ballia | Engagement from ${inr(minEng)} | Lakme`,
  description: `Makeup artist at Naya Chowk, Ballia: engagement from ${inr(minEng)}, HD & airbrush, party and reception looks, draping and hairstyling. Bridal from ${inr(minBri)}.`,
  og: "bridal",
  ld: [C.ld, F.ld,
    { "@context": "https://schema.org", "@type": "Service", name: "Makeup artist in Ballia", serviceType: "Makeup artist", areaServed: "Ballia, Uttar Pradesh", provider: { "@id": SITE_URL + "/#salon" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Engagement & party makeup", itemListElement: prices.engagement.map(([n, p]) => ({ "@type": "Offer", name: `Engagement: ${n}`, price: p, priceCurrency: "INR" })) } }],
  body: `
<section class="page-hero"><div class="wrap pair" style="align-items:center">
 <div data-enter>${C.html}
  <h1>Makeup artist in Ballia: party, engagement &amp; HD makeup</h1>
  <p class="lede">Engagement, reception, party, haldi and mehendi makeup with hairstyling and saree draping, at our salon in Naya Chowk, opposite Ramlila Maidan. Engagement makeup from <strong>${inr(minEng)}</strong>; bridal from <strong>${inr(minBri)}</strong>.</p>
  <div class="btns"><a class="btn btn-wa" href="${book("party / engagement makeup")}" target="_blank" rel="noopener">Check my date on WhatsApp</a><a class="btn btn-ghost" href="/bridal-makeup/">Bridal makeup packages</a></div>
 </div>
 <figure class="ph" style="margin:0">${pic("engagement-makeup-ballia-soft-glam", { eager: true, sizes: "(min-width:900px) 45vw, 100vw" })}</figure>
</div></section>

<section class="sec" aria-labelledby="mk-p"><div class="wrap">
 <div class="sec-head"><h2 id="mk-p">Engagement &amp; party makeup prices in Ballia</h2><p>Hairstyling, draping, nails and lashes included. Prices from the salon's current menu.</p></div>
 <dl class="dl">${prices.engagement.map(([n, p]) => `<dt>${n}</dt><dd><b>${inr(p)}</b> · <a class="link" href="${book(`${n} (engagement)`)}" target="_blank" rel="noopener">Book</a></dd>`).join("")}</dl>
</div></section>

<section class="sec alt" aria-labelledby="mk-l"><div class="wrap">
 <div class="sec-head"><h2 id="mk-l">Party, engagement &amp; reception looks</h2><a class="link" href="/gallery/">See the full gallery</a></div>
 ${grid(["engagement-makeup-ballia-gold-gown", "party-makeup-ballia-teal", "reception-makeup-ballia-purple", "engagement-makeup-ballia-pink", "party-makeup-ballia-saree-curls", "engagement-makeup-ballia-blue-lehenga", "party-makeup-ballia-golden-lehenga", "party-makeup-ballia-pink-saree"])}
</div></section>

<section class="sec" aria-labelledby="mk-ba"><div class="wrap">
 <div class="sec-head"><h2 id="mk-ba">Before &amp; after</h2></div>
 ${grid(["makeup-before-after-ballia", "makeup-before-after-ballia-2", "bridal-eye-makeup-closeup-ballia", "bridal-hairstyle-flowers"])}
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:22px;max-width:560px">${vid("bridal-makeup-reveal-reel", "Makeup reveal reel")}${vid("bridal-entry-ballia", "Bridal entry video")}</div>
</div></section>

<section class="sec alt" aria-labelledby="mk-who"><div class="wrap pair" style="align-items:center">
 <div><h2 id="mk-who">Makeup by ${biz.owner} and team</h2>
  <p>${biz.owner} has run ${biz.name} since ${biz.founded} and leads the makeup team for brides, engagements and parties. Clients regularly mention how long the makeup lasts.</p>
  <blockquote style="margin:20px 0 0;font:500 1.3rem/1.35 var(--serif);font-style:italic">“${reviews[1].text}”</blockquote><p class="muted">${reviews[1].name} · Google review</p>
  <blockquote style="margin:20px 0 0;font:500 1.3rem/1.35 var(--serif);font-style:italic">“${reviews[5].text}”</blockquote><p class="muted">${reviews[5].name} · Google review</p></div>
 <figure class="ph" style="margin:0">${pic("rashmi-kumari-makeup-training", { sizes: "(min-width:900px) 45vw, 100vw" })}</figure>
</div></section>

<section class="sec"><div class="wrap"><div class="sec-head"><h2>Makeup artist in Ballia: questions</h2></div>${F.html}</div></section>

<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px"><h2>Tell us the occasion and the date</h2><p class="lede" style="margin:0 auto">We'll suggest the look and confirm the price on WhatsApp. Wedding-season dates fill up early.</p><div class="btns" style="justify-content:center"><a class="btn btn-wa" href="${book("makeup for my event")}" target="_blank" rel="noopener">Book on WhatsApp</a><a class="btn btn-gold" href="${biz.reviewUrl}" target="_blank" rel="noopener">★ Review your makeup on Google</a></div></div></section>`,
};
