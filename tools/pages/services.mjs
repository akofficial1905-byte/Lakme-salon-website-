import { pic, frame, waBtn, callBtn, faq, crumbs } from "../lib.mjs";
import { biz, prices, inr, wa } from "../site.mjs";

const ask = (s) => `<a class="link" href="${wa(`Hi, what is the price for ${s}?`)}" target="_blank" rel="noopener">Ask price</a>`;
const row = (n, p) => `<li><span>${n}</span><span>${typeof p === "number" ? inr(p) : p}</span></li>`;
const C = crumbs([["/services/", "Services & prices"]]);
const F = faq([
  ["What is the price of a haircut in Ballia at your salon?", `A men's haircut is ${inr(200)} and a beard trim ${inr(100)}. Women's haircuts are running at an offer price of ${inr(499)} including consultation, wash and finish.`],
  ["Which is better: keratin, smoothening or nanoplastia?", `Smoothening (${inr(3999)}) gives the straightest result and suits very frizzy hair. Keratin (${inr(4999)}) keeps natural movement and repairs. Nanoplastia (${inr(4999)}) is formaldehyde-free and suits fine or sensitive hair. <a href="/blog/keratin-smoothening-botox-nanoplastia-ballia/">Read our full comparison</a>.`],
  ["Do you offer HydraFacial and O3+ facials in Ballia?", `Yes. We do HydraFacial, O3+ facials, clean-ups and de-tan. Your skin is checked first so we pick the right facial. <a href="/blog/facials-in-ballia-o3-hydrafacial-guide/">Which facial suits you?</a>`],
  ["How long does hair botox last?", "Usually 3 to 4 months, depending on how often you wash and which shampoo you use. We recommend a sulphate-free shampoo after the treatment."],
  ["Do I need an appointment?", `Walk-ins are welcome for cuts, waxing and clean-ups. For bridal makeup, chemical hair treatments and facials, book on WhatsApp so the right artist is free.`],
  ["Are prices the same for long hair?", "Hair treatment prices vary with hair length and density. We confirm the exact price at the free consultation, before we start."],
]);

export default {
  route: "/services/",
  title: "Beauty Parlour & Salon Services in Ballia | Lakme Salon",
  description: "Price list for haircut, hair colour, keratin, smoothening, hair botox, facials, waxing, nails & men's grooming at Lakme Salon Ballia, Naya Chowk.",
  og: "services",
  ld: [C.ld, F.ld, { "@context": "https://schema.org", "@type": "OfferCatalog", name: "Lakme Salon Ballia price list", itemListElement: [...prices.hairTexture, ...prices.mens, ...prices.engagement].map(([n, p]) => ({ "@type": "Offer", price: p, priceCurrency: "INR", itemOffered: { "@type": "Service", name: n, provider: { "@id": "https://bestsalonballia.in/#salon" } } })) }],
  body: `
<section class="page-hero royal-hero"><div class="wrap ph-split">
 <div data-enter>${C.html}
  <h1>Beauty parlour &amp; salon services in <em class="gold">Ballia</em></h1>
  <p class="lede">Hair, skin, makeup, waxing, nails and men's grooming at ${biz.name}, Naya Chowk. Prices below are taken from our current menu. If you don't see a price, ask on WhatsApp and we'll send it to you.</p>
  <div class="btns"><a class="btn btn-royal" href="/price-list/">See full price list</a>${waBtn("Ask for a price")}</div>
  <ul class="chips" style="margin-top:28px" aria-label="Jump to"><li><a href="#hair">Hair</a></li><li><a href="#hair-treatments">Keratin &amp; smoothening</a></li><li><a href="#skin">Facials</a></li><li><a href="#makeup">Makeup</a></li><li><a href="#waxing">Waxing &amp; nails</a></li><li><a href="#men">Men</a></li></ul>
 </div>
 <figure class="ph r45">${pic("lakmee-salon-ballia-interior-2", { eager: true, sizes: "(min-width:900px) 480px, 100vw", alt: "Cutting stations inside Lakme Salon Ballia" })}</figure>
</div></section>

<section class="sec" id="hair" aria-labelledby="h-hair"><div class="wrap tall-small">
 <div><h2 id="h-hair">Hair salon in Ballia: haircut, colour &amp; styling</h2>
  <p>A good cut starts with how you wear your hair on a normal Tuesday, not just on the day you leave the salon. We look at your face shape, hair density and how much time you give it each morning, then cut for that. Colour follows the same rule: <strong>global colour</strong> for full coverage of greys, <strong>highlights</strong> and <strong>balayage</strong> for soft dimension that grows out without a hard line, and <strong>root touch-ups</strong> in between. We colour with professional Schwarzkopf shades.</p>
  <ul class="price-list">${row("Women's haircut (offer)", prices.haircutOffer)}${row("Men's haircut", 200)}${row("Global hair colour (men)", 1000)}${row("Global colour, highlights, balayage (women)", ask("hair colour"))}${row("Blow-dry, curls &amp; ironing", ask("blow-dry"))}${row("Hair spa", 700)}${row("Bridal &amp; party hairstyles", "Included in makeup packages")}</ul>
 </div>
 <div class="ts-side"><div class="strip" style="grid-template-columns:1fr 1fr">${frame("hair-colour-copper-layers", "r45", { sizes: "(min-width:900px) 240px, 50vw" })}${frame("hair-blowdry-curls-ballia", "r45", { sizes: "(min-width:900px) 240px, 50vw" })}</div>
 <p class="note">Hair spa uses Moroccanoil and Schwarzkopf masks matched to dry, oily or coloured hair.</p></div>
</div></section>

<section class="sec alt" id="hair-treatments" aria-labelledby="h-tex"><div class="wrap tall-small">
 ${frame("hair-smoothening-result-ballia", "r45", { sizes: "(min-width:900px) 590px, 100vw" })}
 <div class="ts-side"><div>
  <h2 id="h-tex">Keratin, smoothening &amp; hair botox in Ballia</h2>
  <p>These are the treatments Ballia asks us about most, because humidity and hard water turn hair frizzy fast. All of them smooth the cuticle; they differ in how straight the result is and how long it lasts.</p>
  <ul class="price-list">${prices.hairTexture.map(([n, p]) => row(n, p)).join("")}</ul>
  <p class="note" style="margin-top:12px">Prices are starting prices for shoulder-length hair and may vary with length. We use Beauty Garage and professional keratin systems.</p>
  <p><a class="link" href="/blog/keratin-smoothening-botox-nanoplastia-ballia/">Keratin vs smoothening vs botox: which one is for you?</a></p>
 </div></div>
</div></section>

<section class="sec" id="skin" aria-labelledby="h-skin"><div class="wrap">
 <div class="sec-head"><h2 id="h-skin">Facials &amp; skin care in Ballia: HydraFacial, O3+ &amp; de-tan</h2><p>Every facial starts with a skin check: oily, dry, sensitive, pigmented or tanned. Then we choose the facial, not the other way round.</p></div>
 <div class="grid g3">
  <div class="pkg"><h3>HydraFacial</h3><p class="muted">Cleanses, exfoliates and hydrates in one session with a vortex tip. No downtime, so it's ideal a few days before an event.</p>${ask("HydraFacial")}</div>
  <div class="pkg"><h3>O3+ facial</h3><p class="muted">Professional O3+ range for brightening, de-pigmentation or bridal glow. Popular as a pre-bridal course.</p>${ask("O3+ facial")}</div>
  <div class="pkg"><h3>Clean-up</h3><p class="muted">Deep cleanse, steam, extraction and mask. A monthly basic for clear pores.</p><span class="now" style="font-size:1.5rem">from ${inr(550)}</span></div>
  <div class="pkg"><h3>De-tan</h3><p class="muted">Lifts sun tan from face, neck, arms or full body after summer, travel or outdoor work.</p><span class="now" style="font-size:1.5rem">from ${inr(600)}</span></div>
  <div class="pkg"><h3>Gold, fruit &amp; anti-ageing facials</h3><p class="muted">Classic glow facials with massage for dull or tired skin.</p>${ask("glow facials")}</div>
  <div class="pkg"><h3>Pre-bridal skin plan</h3><p class="muted">A 4 to 8 week plan of facials, de-tan and body polishing timed to your wedding date.</p>${ask("pre-bridal package")}</div>
 </div>
 <p style="margin-top:22px"><a class="link" href="/blog/facials-in-ballia-o3-hydrafacial-guide/">Which facial is right for your skin?</a></p>
</div></section>

<section class="sec alt" id="makeup" aria-labelledby="h-mk"><div class="wrap pair">
 <div><h2 id="h-mk">Makeup artist in Ballia: party, engagement &amp; bridal</h2>
  <p>Makeup packages include hairstyling, draping, nail paint and eyelashes. Airbrush packages come with free party makeup for another function.</p>
  <ul class="price-list">${prices.engagement.map(([n, p]) => row(n, p)).join("")}${row("Party makeup", ask("party makeup"))}${row("Bridal makeup", "from " + inr(9999))}</ul>
  <p style="margin-top:18px"><a class="link" href="/bridal-makeup/">Bridal makeup in Ballia</a></p>
 </div>
 ${frame("engagement-makeup-ballia-gold-gown", "r45", { sizes: "(min-width:768px) 50vw, 100vw" })}
</div></section>

<section class="sec" id="waxing" aria-labelledby="h-wx"><div class="wrap pair">
 ${frame("nail-extensions-ballia", "r45", { sizes: "(min-width:768px) 50vw, 100vw" })}
 <div><h2 id="h-wx">Waxing, threading &amp; nail art in Ballia</h2>
  <p>Flavoured wax for everyday smoothness, argan-oil wax for sensitive or dry skin, and peel-off wax for underarms so there is less pull and redness.</p>
  <ul class="price-list">${prices.waxing.map((w) => row(`${w.name}<br><small class="muted">${w.items}</small>`, w.price)).join("")}${row("Threading, upper lip, face waxing", ask("threading"))}${row("Manicure &amp; pedicure", ask("manicure and pedicure"))}${row("Nail paint, nail art &amp; extensions", ask("nail extensions"))}</ul>
 </div>
</div></section>

<section class="sec dark" id="men" aria-labelledby="h-men"><div class="wrap tall-small">
 <div>
  <h2 id="h-men">Men's salon services in Ballia</h2>
  <p class="lede">A separate men's section with its own chair and stylist: cuts, beard design, colour, de-tan and facials, plus groom makeup for the big day.</p>
  <ul class="price-list">${prices.mens.map(([n, p]) => row(n, p)).join("")}${row("Groom makeup &amp; styling", ask("groom makeup"))}</ul>
  <p style="margin-top:18px"><a class="link" style="color:var(--gold)" href="/mens-salon-ballia/">Full men's menu &amp; prices</a></p>
 </div>
 <div class="ts-side">${frame("groom-grooming-sherwani", "r45", { sizes: "(min-width:900px) 480px, 100vw" })}</div>
</div></section>

<section class="sec" aria-labelledby="h-faq"><div class="wrap">
 <div class="sec-head"><h2 id="h-faq">Beauty parlour prices in Ballia: questions</h2></div>
 ${F.html}
</div></section>

<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px">
 <h2>Not sure which service you need?</h2>
 <p class="lede" style="margin:0 auto">Send a photo of your hair or skin on WhatsApp. We'll suggest the service and confirm the price, free.</p>
 <div class="btns" style="justify-content:center">${waBtn("Send a photo on WhatsApp")}</div>
</div></section>`,
};
