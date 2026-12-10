import { pic, frame, waBtn, callBtn, crumbs, faq } from "../lib.mjs";
import { biz, reviews, wa, tel } from "../site.mjs";

const A = crumbs([["/about/", "About us"]]);
const P = crumbs([["/premium-products/", "Premium products"]]);
const K = crumbs([["/contact/", "Contact & booking"]]);

const brands = {
  makeup: [
    ["M·A·C", "HD-friendly foundations and pigments that hold true colour under flash."],
    ["Huda Beauty", "Long-wear bases and dense eyeshadow palettes for bold bridal eyes."],
    ["Bobbi Brown", "Skin-first primers and creamy bases for a natural, glowing finish."],
    ["Estée Lauder", "Double Wear foundation: 24-hour, sweat- and humidity-resistant."],
    ["Charlotte Tilbury", "Airbrush Flawless base and luminous finishes for soft glam."],
    ["Temptu", "Professional airbrush system for a light, even, water-resistant base."],
    ["Lakmé", "Trusted Indian shades and everyday essentials for Indian skin tones."],
    ["PAC", "Professional pigments, lashes and setting products used by Indian MUAs."],
    ["Character", "Rich eyeshadow and highlighter palettes for party and engagement looks."],
  ],
  hair: [
    ["Moroccanoil", "Argan-oil treatments and masks for shine, softness and frizz control."],
    ["Schwarzkopf Professional", "Salon colour, Bonacure care and bond protection for coloured hair."],
    ["Beauty Garage", "Brazilian keratin and botox systems for smooth, manageable hair."],
  ],
};

const about = {
  route: "/about/",
  title: "About Lakme Salon Ballia | Rashmi Kumari, Since 2019",
  description: "Meet Lakme Salon Ballia: a unisex salon at Naya Chowk run by Rashmi Kumari since 2019. EHS hair training, makeup diploma, premium products.",
  og: "about",
  ld: [A.ld, { "@context": "https://schema.org", "@type": "AboutPage", about: { "@id": "https://bestsalonballia.in/#salon" } }, { "@context": "https://schema.org", "@type": "Person", name: biz.owner, jobTitle: "Founder & lead makeup artist", image: "https://bestsalonballia.in/img/rashmi-kumari-owner-lakmee-salon-ballia.jpg", hasCredential: { "@type": "EducationalOccupationalCredential", name: "Professional makeup artistry certificate", recognizedBy: { "@type": "Organization", name: "Triloki Prasad Academy" } }, worksFor: { "@id": "https://bestsalonballia.in/#salon" } }],
  body: `
<section class="page-hero royal-hero"><div class="wrap ph-split">
 <div data-enter>${A.html}
  <h1>About <em class="gold">${biz.name}</em></h1>
  <p class="lede">A unisex beauty salon at Naya Chowk, Ballia, opened in ${biz.founded} by ${biz.owner}. We do one thing: make people in Ballia look and feel their best for weddings, festivals and ordinary Mondays, with the same products and care you'd find in a big-city salon.</p>
 </div>
 ${frame("lakmee-salon-ballia-interior", "r43", { eager: true, sizes: "(min-width:900px) 520px, 100vw" })}
</div></section>

<section class="sec" aria-labelledby="own"><div class="wrap owner">
 <div class="pair" style="grid-template-columns:1fr 1fr;gap:16px">${frame("rashmi-kumari-owner-lakmee-salon-ballia", "r45 arch", { sizes: "(min-width:900px) 240px, 50vw" })}${frame("rashmi-kumari-makeup-training", "r45", { sizes: "(min-width:900px) 240px, 50vw" })}${frame("rashmi-kumari-ehs-hairdressing-certificate", "r11", { sizes: "(min-width:900px) 240px, 50vw" })}${frame("rashmi-kumari-certificate-ceremony", "r11", { sizes: "(min-width:900px) 240px, 50vw" })}</div>
 <div>
  <p class="eyebrow">Meet the owner</p>
  <h2 id="own" class="orn">${biz.owner}, founder &amp; lead makeup artist</h2>
  <p class="lede">${biz.owner} opened the salon in ${biz.founded} and still leads every bridal booking herself. Her focus: skin prep first, products that last a full Indian wedding day, and a look that still feels like the bride.</p>
  <ul class="creds">
   <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5"/></svg><span><b>Makeup diploma, Triloki Prasad Academy</b>Certificate of completion in professional makeup artistry from the ISO-certified Triloki Prasad Academy.</span></li>
   <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/></svg><span><b>Hairdressing certificate, Esskay Hairdressing School (EHS)</b>Cutting, colour, keratin and smoothening techniques, passed on to our hair team.</span></li>
   <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z"/></svg><span><b>Lakmé-trained service experts</b>Salon services delivered to trained standards of technique and hygiene.</span></li>
   <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span><b>Free consultation</b>Skin and hair checked before every service, at no charge.</span></li>
  </ul>
  <div class="btns"><a class="btn btn-royal" href="${wa("Hi Rashmi ma'am, I'd like to book bridal makeup for: ")}" target="_blank" rel="noopener">Book makeup with Rashmi</a></div>
 </div>
</div></section>

<section class="sec alt" aria-labelledby="st"><div class="wrap tall-small">
 ${frame("bridal-makeup-ballia-traditional", "r45", { sizes: "(min-width:900px) 590px, 100vw" })}
 <div class="ts-side"><div>
  <h2 id="st">A Naya Chowk salon for brides, families and grooms since ${biz.founded}</h2>
  <p>${biz.owner} started the salon in ${biz.founded} with a simple promise: no shortcuts on products, and honest advice even when it means a smaller bill. Today the salon has separate women's and men's sections, bridal makeup artists, and a hair team for colour and chemical treatments.</p>
  <p>${biz.rating.count} clients have rated us <strong>${biz.rating.value} out of 5 on Google</strong>, and many of them mention the owner by name.</p>
  <blockquote style="margin:20px 0 0;font:500 1.3rem/1.35 var(--serif);font-style:italic">“${reviews[3].text}”</blockquote><p class="muted">${reviews[3].name} · Google review</p>
 </div></div>
</div></section>

<section class="sec" aria-labelledby="pl"><div class="wrap">
 <div class="sec-head"><h2 id="pl">Inside the salon</h2><p>Clean stations, sanitised tools and fresh towels for every client.</p></div>
 <div class="trio">
  <figure class="ph r45">${pic("lakmee-salon-ballia-storefront", { sizes: "(min-width:900px) 480px, 100vw" })}</figure>
  <figure class="ph r11">${pic("lakmee-salon-ballia-interior-2", { sizes: "(min-width:900px) 380px, 50vw" })}</figure>
  <figure class="ph r43">${pic("hair-styling-at-work", { sizes: "(min-width:900px) 290px, 50vw" })}</figure>
 </div>
</div></section>

<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px"><h2>Come and see us at Naya Chowk</h2><p class="lede" style="margin:0 auto">${biz.hours}. Walk in, or book ahead on WhatsApp.</p><div class="btns" style="justify-content:center">${waBtn()}<a class="btn btn-ghost" href="/contact/">Get directions</a></div></div></section>`,
};

const PF = faq([
  ["Why do premium products matter for bridal makeup?", "Premium foundations are built to last 12 to 24 hours, resist sweat and humidity, and photograph without flashback or a grey cast. In Ballia's heat, that is the difference between makeup that holds through the vidaai and makeup that needs touching up after the jaimala."],
  ["Is airbrush makeup better than HD makeup?", "Airbrush (we use Temptu) is lighter and more water-resistant, so it suits summer weddings and oily skin. HD makeup with M·A·C, Huda Beauty or Estée Lauder gives fuller coverage. We pick after checking your skin."],
  ["Which keratin brand do you use?", "We use Beauty Garage keratin and botox systems, with Moroccanoil and Schwarzkopf Professional aftercare."],
  ["Can I bring my own products?", "Yes, if you have favourite products we are happy to use them, especially for sensitive skin. Tell us at the consultation."],
]);

const products = {
  route: "/premium-products/",
  title: "Premium Makeup & Hair Brands | Best Makeup Salon Ballia",
  description: "Why Lakme Salon Ballia uses M·A·C, Huda Beauty, Bobbi Brown, Estée Lauder, Temptu airbrush, Moroccanoil & Schwarzkopf for longer-lasting results.",
  og: "products",
  ld: [P.ld, PF.ld],
  body: `
<section class="page-hero"><div class="wrap ph-split">
 <div data-enter>${P.html}
  <h1>Premium makeup &amp; hair products we use in Ballia</h1>
  <p class="lede">Makeup only lasts as long as the products under it. That's why ${biz.name} works with international professional brands, the same ones used in metro salons, so your look survives heat, tears, dancing and a hundred photos.</p>
  <div class="btns">${waBtn("Ask about a product", "Hi, which products do you use for ")}</div>
 </div>
 ${frame("bridal-eye-makeup-closeup-ballia", "r45", { eager: true, sizes: "(min-width:900px) 480px, 100vw" })}
</div></section>

<section class="sec" aria-labelledby="mk"><div class="wrap">
 <div class="sec-head"><h2 id="mk">Makeup brands in our kit</h2><p>Chosen for long wear, true colour on camera, and shades that suit Indian skin.</p></div>
 <ul class="brands" style="padding:0;margin:0">${brands.makeup.map(([b, d]) => `<li>${b}<small>${d}</small></li>`).join("")}</ul>
</div></section>

<section class="sec alt" aria-labelledby="hr"><div class="wrap pair" style="align-items:center">
 <div><h2 id="hr">Hair care &amp; treatment brands</h2>
  <ul class="brands" style="padding:0;margin:0;grid-template-columns:1fr">${brands.hair.map(([b, d]) => `<li>${b}<small>${d}</small></li>`).join("")}</ul></div>
 ${frame("hair-colour-caramel-waves-ballia", "r45", { sizes: "(min-width:768px) 50vw, 100vw" })}
</div></section>

<section class="sec" aria-labelledby="why"><div class="wrap prose" style="max-width:820px">
 <h2 id="why">Why product quality decides the best makeup salon in Ballia</h2>
 <div class="answer"><p><strong>Short answer:</strong> professional, long-wear products hold up to 12–24 hours, resist sweat and humidity, and don't flash back in photos. Budget products can crease, oxidise (turn orange) or look grey under flash within a few hours.</p></div>
 <h3>1. It lasts through a long Indian wedding</h3><p>Weddings in Ballia run from morning rituals to late-night vidaai. Long-wear bases such as Estée Lauder Double Wear and Huda Beauty's foundations are built for that length of day.</p>
 <h3>2. It looks right on camera</h3><p>HD formulas from M·A·C and Bobbi Brown use finely milled pigments that look smooth in 4K video and don't create a white cast under flash.</p>
 <h3>3. It's kinder to your skin</h3><p>Professional brands are dermatologically tested and easier to remove fully, which matters when you're wearing makeup several days in a row.</p>
 <h3>4. Hair treatments are safer</h3><p>Branded keratin and botox systems (Beauty Garage) and aftercare (Moroccanoil, Schwarzkopf Professional) give predictable results and protect the hair while it's being straightened.</p>
 <p>See the results in our <a href="/gallery/">gallery</a>, compare <a href="/bridal-makeup/">bridal makeup packages</a>, or read <a href="/blog/bridal-makeup-price-in-ballia/">HD vs airbrush makeup prices in Ballia</a>.</p>
 <h2>Product questions</h2>
 ${PF.html}
 <p class="note">Brand names are trademarks of their respective owners and are mentioned only to describe the products we use. ${biz.name} is not affiliated with these brands.</p>
</div></section>`,
};

const contact = {
  route: "/contact/",
  title: "Contact & Book | Lakme Salon Ballia, Naya Chowk",
  description: "Book at Lakme Salon Ballia on WhatsApp or call +91 99361 69093. Opposite Ramlila Maidan, Naya Chowk, Ballia 277001. Open daily 10 am to 10:30 pm.",
  og: "contact",
  ld: [K.ld, { "@context": "https://schema.org", "@type": "ContactPage", about: { "@id": "https://bestsalonballia.in/#salon" } }],
  body: `
<section class="page-hero"><div class="wrap">${K.html}
 <h1>Contact &amp; book at Lakme Salon Ballia</h1>
 <p class="lede">The quickest way to book is WhatsApp. Tell us the service and your preferred date, and we'll confirm a time.</p>
 <div class="btns">${waBtn()}${callBtn()}</div>
</div></section>

<section class="sec" aria-labelledby="det"><div class="wrap pair">
 <div>
  <h2 id="det">Salon near you: find us at Naya Chowk, Ballia</h2>
  <p class="type-moment" style="font-size:clamp(2.2rem,6vw,4rem)"><a href="${biz.maps}" target="_blank" rel="noopener">Opposite Ramlila Maidan</a></p>
  <dl class="dl">
   <dt>Name</dt><dd>${biz.name}</dd>
   <dt>Address</dt><dd>${biz.street}, ${biz.locality}, ${biz.region} ${biz.postalCode}</dd>
   <dt>Phone</dt><dd><a href="${tel}">${biz.phoneDisplay}</a></dd>
   <dt>WhatsApp</dt><dd><a href="${wa()}" target="_blank" rel="noopener">${biz.phoneDisplay}</a></dd>
   <dt>Hours</dt><dd>${biz.hours}</dd>
   <dt>Instagram</dt><dd><a href="${biz.instagram}" target="_blank" rel="noopener">@lakmeesalonballia</a></dd>
  </dl>
  <div class="btns"><a class="btn" href="${biz.maps}" target="_blank" rel="noopener">Get directions</a><a class="btn btn-ghost" href="${biz.reviewUrl}" target="_blank" rel="noopener">Write a Google review</a></div>
 </div>
 <div>
  <iframe class="map" title="Map showing ${biz.name} at Naya Chowk, Ballia" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Lakme%20Salon%20Ballia%2C%20Naya%20Chowk%2C%20Ballia&ll=${biz.lat},${biz.lng}&z=17&output=embed" width="600" height="450"></iframe>
 </div>
</div></section>

<section class="sec alt" aria-labelledby="bk"><div class="wrap pair">
 <div>
  <h2 id="bk">Request an appointment</h2>
  <p>Fill this in and it opens WhatsApp with your message ready to send. Nothing is stored on this website.</p>
  <form class="form" data-wa novalidate>
   <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required aria-describedby="f-name-err"><p class="hint" id="f-name-err" hidden>Please enter your name.</p></div>
   <div class="field"><label for="f-service">Service</label><select id="f-service" name="service" required aria-describedby="f-service-err"><option value="">Choose a service</option><option>Bridal makeup</option><option>Engagement / party makeup</option><option>Haircut / styling</option><option>Hair colour</option><option>Keratin / smoothening / botox / nanoplastia</option><option>Facial / clean-up / de-tan</option><option>Waxing / threading</option><option>Nails</option><option>Men's grooming</option><option>Groom makeup</option></select><p class="hint" id="f-service-err" hidden>Please choose a service.</p></div>
   <div class="field"><label for="f-date">Preferred date</label><input id="f-date" name="date" type="date"></div>
   <div class="field"><label for="f-msg">Anything we should know? (optional)</label><textarea id="f-msg" name="msg"></textarea></div>
   <button class="btn btn-wa" type="submit">Send on WhatsApp</button>
  </form>
 </div>
 ${frame("lakmee-salon-ballia-storefront", "r43", { sizes: "(min-width:768px) 50vw, 100vw" })}
</div></section>

<section class="sec" aria-labelledby="ar"><div class="wrap"><h2 id="ar">Areas we serve around Ballia</h2><p class="lede">Clients visit us from ${biz.areas.join(", ")}. Ask on WhatsApp if you need a venue visit for bridal makeup.</p></div></section>`,
};

const notFound = {
  route: "/404",
  title: "Page not found | Lakme Salon Ballia",
  description: "This page doesn't exist. Browse our services, bridal makeup, offers or contact Lakme Salon Ballia.",
  og: "home",
  body: `<section class="sec"><div class="wrap" style="max-width:760px"><p class="eyebrow">Error 404</p><h1>This page has moved or never existed</h1><p class="lede">Try one of these instead:</p><ul class="chips" style="margin-top:20px"><li><a href="/">Home</a></li><li><a href="/services/">Services &amp; prices</a></li><li><a href="/bridal-makeup/">Bridal makeup</a></li><li><a href="/offers/">Offers</a></li><li><a href="/contact/">Contact</a></li></ul><div class="btns">${waBtn()}</div></div></section>`,
};

export default [about, products, contact, notFound];
