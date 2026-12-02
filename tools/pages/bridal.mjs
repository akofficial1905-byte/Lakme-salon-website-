import { pic, frame, waBtn, callBtn, faq, crumbs } from "../lib.mjs";
import { biz, prices, inr, wa, reviews } from "../site.mjs";

const C = crumbs([["/bridal-makeup/", "Bridal makeup"]]);
const F = faq([
  ["What is the price of bridal makeup in Ballia?", `Bridal makeup at Lakme Salon Ballia costs ${inr(9999)} (Classic Cream), ${inr(11999)} (MAC HD), ${inr(15999)} (Glam), ${inr(17999)} (Ultimate Airbrush), ${inr(19999)} (HD Airbrush), ${inr(21999)} (Glam Airbrush) and ${inr(24999)} (Signature). Engagement packages run from ${inr(6999)} to ${inr(18999)}.`],
  ["HD makeup or airbrush makeup: which is better for a bride?", "Airbrush gives the lightest, most even finish and lasts longest in heat and humidity, which makes it a popular choice for summer weddings. HD makeup (with brushes and sponges) gives fuller coverage and a little more glow. Both photograph well; we decide after a skin check."],
  ["How early should I book my bridal makeup?", "Book 1 to 3 months before the wedding, earlier for peak lagan dates (November–February and April–June). A trial and pre-bridal facials are best 2 to 4 weeks before."],
  ["What is included in your makeup packages?", "Every package includes hairstyling, saree or dupatta draping, nail paint and eyelashes. Airbrush packages also include free party makeup for another function."],
  ["Do you do groom makeup?", "Yes. Groom makeup covers skin prep, a light matte base that doesn't look made-up, beard shaping and hairstyling."],
  ["Which products do you use for bridal makeup?", `We use M·A·C, Huda Beauty, Bobbi Brown, Estée Lauder, Charlotte Tilbury, Lakmé, PAC and Character, with Temptu for airbrush. <a href="/premium-products/">See our product list</a>.`],
]);

export default {
  route: "/bridal-makeup/",
  title: "Best Bridal Makeup Artist in Ballia | Lakme Salon",
  description: "Bridal, engagement & party makeup in Ballia. HD, MAC HD and airbrush packages from ₹6,999 with hairstyling & draping. Free party makeup with airbrush.",
  og: "bridal",
  ld: [C.ld, F.ld, { "@context": "https://schema.org", "@type": "Service", name: "Bridal makeup in Ballia", serviceType: "Bridal makeup", provider: { "@id": "https://bestsalonballia.in/#salon" }, areaServed: "Ballia, Uttar Pradesh", offers: prices.engagement.map(([n, p]) => ({ "@type": "Offer", name: n, price: p, priceCurrency: "INR" })) }],
  body: `
<section class="hero"><div class="wrap hero-in">
 <div data-enter>${C.html.replace('class="crumbs"', 'class="crumbs" style="color:var(--on-dark-muted)"')}
  <p class="eyebrow">Bridal · Engagement · Party · Groom</p>
  <h1>Best <em class="gold">bridal makeup artist</em> in Ballia</h1>
  <p class="lede">HD, MAC HD and airbrush bridal makeup by ${biz.name}'s artists, led by owner ${biz.owner}. Skin prep that holds in Ballia's heat, lashes that survive the vidaai, and draping that stays put through every ritual.</p>
  <div class="btns"><a class="btn btn-royal" href="${wa("Hi, I'd like to book bridal makeup for my wedding on: ")}" target="_blank" rel="noopener">Book your bridal makeup now</a>${callBtn()}</div>
 </div>
 <div class="depth"><div class="depth-stage">
  <figure class="ph ph-main arch">${pic("bride-makeup-ballia-05", { eager: true, sizes: "(min-width:1024px) 520px, 100vw" })}</figure>
  <figure class="ph r45 float f1">${pic("bridal-braid-roses", { sizes: "240px" })}</figure>
  <figure class="ph r45 float f2">${pic("bridal-mehndi-jewellery-detail", { sizes: "240px" })}</figure>
 </div></div>
</div></section>

<section class="sec" aria-labelledby="pk"><div class="wrap">
 <div class="sec-head"><h2 id="pk">Bridal &amp; engagement makeup price in Ballia</h2><p>All packages include hairstyling, draping, nail paint and eyelashes. Book any airbrush package and get party makeup free for another function.</p></div>
 <div class="pair" style="margin-bottom:40px">
  <div><h3>Bridal (wedding day)</h3><ul class="price-list">${prices.bridal.map(([n, p]) => `<li><span>${n}</span><span>${inr(p)}</span></li>`).join("")}</ul></div>
  <div><h3>Engagement</h3><ul class="price-list">${prices.engagement.map(([n, p]) => `<li><span>${n}</span><span>${inr(p)}</span></li>`).join("")}</ul></div>
 </div>
 <div class="pair">
  <a class="ph" href="/img/offer-bridal-packages.jpg" style="border:1px solid var(--line);max-width:420px">${pic("offer-bridal-packages", { sizes: "(min-width:768px) 420px, 100vw" })}</a>
  <div>
   <h3>Which base is right for you?</h3>
   <p><strong>Classic Cream</strong> suits normal to dry skin and a soft, natural finish. <strong>MAC HD</strong> gives full coverage that photographs crisp under studio lights. <strong>Airbrush</strong> sprays a weightless, sweat-resistant layer: the choice for summer weddings and long days. <strong>Glam</strong> and <strong>Signature</strong> add cut-crease or smokey eyes, glitter, and our most detailed finish.</p>
   <p><a class="link" href="/blog/bridal-makeup-price-in-ballia/">HD vs airbrush vs MAC: full price guide</a></p>
  </div>
 </div>
</div></section>

<section class="sec alt" aria-labelledby="lk"><div class="wrap">
 <div class="sec-head"><h2 id="lk">Bridal makeup photos from our Ballia salon</h2><a class="link" href="/gallery/#bridal">See the full bridal gallery</a></div>
 <div class="trio">
  <a class="ph r45" href="/gallery/#bridal">${pic("bride-makeup-ballia-01", { sizes: "(min-width:900px) 480px, 100vw" })}</a>
  <a class="ph r11" href="/gallery/#bridal">${pic("bridal-makeup-ballia-smile", { sizes: "(min-width:900px) 380px, 50vw" })}</a>
  <a class="ph r43" href="/gallery/#bridal">${pic("bridal-eye-makeup-closeup-ballia", { sizes: "(min-width:900px) 290px, 50vw" })}</a>
 </div>
</div></section>

<section class="sec" aria-labelledby="st"><div class="wrap pair">
 <div>
  <h2 id="st">How to book bridal makeup in Ballia</h2>
  <ol class="prose" style="padding-left:1.2em">
   <li><strong>Free consultation.</strong> Share your outfit, jewellery and venue on WhatsApp or visit the salon. We check your skin and suggest the base.</li>
   <li><strong>Pre-bridal care.</strong> Facials, de-tan and hair spa timed over the weeks before, so the base sits on calm, hydrated skin.</li>
   <li><strong>Trial (optional).</strong> Try the look and the hairstyle, and adjust colours to your lehenga.</li>
   <li><strong>The day.</strong> Makeup, hair, draping, lashes and nails, with touch-up tips for the evening.</li>
  </ol>
  <div class="btns">${waBtn("Start my consultation", "Hi, I'd like a free bridal makeup consultation.")}</div>
 </div>
 ${frame("bridal-makeup-ballia-studio-portrait", "r45", { sizes: "(min-width:768px) 50vw, 100vw" })}
</div></section>

<section class="sec dark" aria-labelledby="eng"><div class="wrap">
 <div class="sec-head"><h2 id="eng">Engagement &amp; party makeup in Ballia</h2><p>Softer bases, curls and colour that match lighter outfits.</p></div>
 <div class="strip">
  ${["engagement-makeup-ballia-gold-lehenga", "party-makeup-ballia-teal", "engagement-makeup-ballia-blue-lehenga", "party-makeup-ballia-red-gown"].map((s) => `<a class="ph r45" href="/gallery/#party">${pic(s, { sizes: "(min-width:900px) 290px, 50vw" })}</a>`).join("")}
 </div>
</div></section>

<section class="sec" aria-labelledby="gr"><div class="wrap pair">
 ${frame("groom-makeup-ballia", "r45", { sizes: "(min-width:768px) 50vw, 100vw" })}
 <div>
  <h2 id="gr">Groom makeup in Ballia</h2>
  <p>Photos are unforgiving for grooms too. A clean-up and de-tan a week before, then on the day a light, matte base that evens skin tone without looking like makeup, beard shaping and a hairstyle that holds under the sehra.</p>
  <blockquote style="margin:24px 0 0;font:500 1.35rem/1.35 var(--serif);font-style:italic">“${reviews[5].text}”</blockquote>
  <p class="muted">${reviews[5].name} · Google review</p>
 </div>
</div></section>

<section class="sec alt" aria-labelledby="bfaq"><div class="wrap">
 <div class="sec-head"><h2 id="bfaq">Bridal makeup in Ballia: questions</h2></div>
 ${F.html}
</div></section>

<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px">
 <h2>Lagan dates fill fast. Check yours today</h2>
 <p class="lede" style="margin:0 auto">Send your wedding date and functions. We'll confirm availability and send a quote.</p>
 <div class="btns" style="justify-content:center">${waBtn("Check my date", "Hi, I'd like to check bridal makeup availability for my wedding date: ")}${callBtn("Call the salon")}</div>
</div></section>`,
};
