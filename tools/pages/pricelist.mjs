import { waBtn, callBtn, crumbs, faq, menuHTML } from "../lib.mjs";
import { biz, inr, wa, SITE_URL } from "../site.mjs";
import { womenMenu } from "../menu.mjs";

const C = crumbs([["/price-list/", "Women's price list"]]);
const M = menuHTML(womenMenu, "women");
const F = faq([
  ["What is the price of a haircut for women in Ballia?", `A haircut by a stylist is ${inr(500)} on our menu (${inr(499)} on the current offer) and ${inr(780)} by a senior stylist. Every haircut includes consultation, shampoo, conditioning and blow-dry.`],
  ["How much does smoothening cost at Lakme Salon Ballia?", `Straightening/smoothening is ${inr(6400)} up to the shoulder on the menu, and ${inr(3999)} on the current offer. Mid-back is ${inr(7500)} and waist-length ${inr(9000)} on the menu.`],
  ["How much is global hair colour?", `Global hair colour (Schwarzkopf Igora Royal) is ${inr(3900)} up to the shoulder, ${inr(5200)} mid-back and ${inr(6800)} waist-length. Ammonia-free colour starts at ${inr(5700)}.`],
  ["What is the price of a facial in Ballia?", `Clean-ups start at ${inr(650)}, classic facials such as Fruit or Goodbye Tan are ${inr(1900)}, and Dermalogica PRO treatments run from ${inr(2500)} to ${inr(7000)}.`],
  ["Why do prices change with hair length?", "Longer and thicker hair needs more product and time. Prices are shown for fringe, up to shoulder, up to mid-back and waist & below."],
]);

export default {
  route: "/price-list/",
  title: "Lakme Salon Ballia Price List | Beauty Parlour Rates",
  description: "Full women's menu with prices: haircut, hair colour, smoothening, keratin, hair spa, facials, waxing, bleach, de-tan & manicure at Lakme Salon Ballia.",
  og: "services",
  ld: [C.ld, F.ld, { "@context": "https://schema.org", "@type": "OfferCatalog", name: `${biz.name}: women's menu`, url: SITE_URL + "/price-list/", itemListElement: womenMenu.map((g) => ({ "@type": "OfferCatalog", name: g.title, itemListElement: g.items.filter((i) => i[1] || i[2]?.offer).map(([n, p, o]) => ({ "@type": "Offer", price: o?.offer ?? (typeof p === "number" ? p : Math.min(...Object.values(p))), priceCurrency: "INR", itemOffered: { "@type": "Service", name: n } })) })) }],
  body: `
<section class="page-hero"><div class="wrap">${C.html}
 <p class="eyebrow">Women's menu · ${new Date().getFullYear()}</p>
 <h1>Lakme Salon <em class="gold">Ballia</em> price list for women</h1>
 <p class="lede">Every service on our menu with its price. Green badges are running offers. Tap <strong>Book</strong> on any line and WhatsApp opens with that service typed in.</p>
 <div class="who-switch" role="group" aria-label="Choose menu"><a href="/price-list/" aria-current="page">Women's menu</a><a href="/mens-salon-ballia/#menu">Men's menu</a></div>
 <div class="rc-search"><label for="rc-q" class="sr-only">Search services</label><input id="rc-q" type="search" placeholder="Search: smoothening, facial, waxing, colour…" autocomplete="off"><p id="rc-none" class="note" hidden>No service matches. <a href="${wa("Hi, do you offer ")}" target="_blank" rel="noopener">Ask us on WhatsApp</a></p></div>
</div></section>
${M.nav}
<section class="sec" style="padding-top:40px" aria-label="Women's price list"><div class="wrap rc-grid">${M.cats}
 <p class="note" style="grid-column:1/-1">Prices in Indian rupees from our printed menu. Lengths: fringe, up to shoulder, up to mid-back, waist &amp; below. Offers on the <a href="/offers/">offers page</a> may lower these prices. Bridal and engagement makeup packages are on the <a href="/bridal-makeup/">bridal page</a>.</p>
</div></section>
<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>Ballia beauty parlour price list: questions</h2></div>${F.html}</div></section>
<section class="sec band"><div class="wrap" style="text-align:center;max-width:820px"><h2>See something you like? Book it now</h2><p class="lede" style="margin:0 auto">Weekends and wedding dates fill first. Message us your day and time.</p><div class="btns" style="justify-content:center"><a class="btn btn-royal" href="${wa("Hi, I'd like to book an appointment on: ")}" target="_blank" rel="noopener">Book now on WhatsApp</a>${callBtn("Call the salon")}</div></div></section>`,
};
