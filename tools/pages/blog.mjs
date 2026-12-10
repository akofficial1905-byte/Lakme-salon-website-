import { pic, frame, waBtn, crumbs, faq } from "../lib.mjs";
import { biz, prices, inr, reviews } from "../site.mjs";
import { SITE_URL } from "../site.mjs";

const DATE = "2026-11-30";
const posts = [];
const P = (o) => posts.push(o);
const tbl = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const visit = `<p><strong>${biz.name}</strong>, ${biz.street}, ${biz.locality}, ${biz.region} ${biz.postalCode}. Open ${biz.hours}. Call or WhatsApp <a href="tel:${biz.phoneE164}">${biz.phoneDisplay}</a>.</p>`;

/* 1 ─ Best salon in Ballia */
P({
  slug: "best-salon-in-ballia",
  title: "Best Salon in Ballia (2026): How to Choose the Right One",
  description: "How to pick the best salon or beauty parlour in Ballia for bridal makeup, hair and men's grooming: 8 checks, prices and what reviews really tell you.",
  h1: "Best salon in Ballia: how to choose the right one in 2026",
  img: "lakmee-salon-ballia-interior",
  answer: `The best salon in Ballia for you is the one that shows real client work, publishes its prices, uses professional brands, keeps the place visibly clean, and has a strong Google rating from many reviews. ${biz.name} at Naya Chowk, a unisex salon running since ${biz.founded}, is rated ${biz.rating.value}/5 from ${biz.rating.count} Google reviews and lists its prices openly.`,
  body: `
<p>Search “best salon in Ballia” or “best beauty parlour in Ballia” and you'll see a mix of map listings, directory pages and Instagram handles. Ratings help, but they don't tell you whether a salon is right for <em>your</em> occasion. Bridal makeup, keratin and a quick men's haircut need very different skills. Here is the checklist we'd use ourselves.</p>
<h2>8 checks before you book a salon in Ballia</h2>
<ol>
<li><strong>Real photos of real clients.</strong> Look for the same brides in different shots, salon backgrounds you can recognise, and unedited before-and-afters. Our <a href="/gallery/">gallery</a> shows only our own clients.</li>
<li><strong>Published prices.</strong> “Ballia beauty parlour price list” is one of the most searched phrases in town for a reason. A salon that lists prices up front won't surprise you at the counter. See our <a href="/services/">full price list</a>.</li>
<li><strong>Brands on the shelf.</strong> Ask what foundation, airbrush system and keratin they use. Professional brands such as M·A·C, Estée Lauder, Huda Beauty, Temptu, Moroccanoil and Schwarzkopf cost more but last longer. <a href="/premium-products/">Why that matters</a>.</li>
<li><strong>Training.</strong> Ask where the artists trained. Our hair training is from Esskay Hairdressing School (EHS) and our makeup lead holds a Triloki Prasad Academy diploma.</li>
<li><strong>Hygiene.</strong> Fresh towels, cleaned brushes, disposable spatulas for wax and a clean floor. Clients often mention this in reviews.</li>
<li><strong>Reviews with detail.</strong> “Very good” tells you little. Look for reviews that name the service and the artist, like “my smoothening and botox… great result”.</li>
<li><strong>Consultation before the bill.</strong> A good salon checks your skin or hair first and may talk you <em>out</em> of a service you don't need.</li>
<li><strong>Location and hours.</strong> On a wedding morning, distance matters. Choose a salon you can reach easily from your home or venue and that opens early enough.</li>
</ol>
<h2>Bridal salon, hair salon or unisex salon?</h2>
${tbl(["What you need", "Look for", "Ask"], [
  ["Bridal or engagement makeup", "HD and airbrush options, a bridal portfolio, draping and hairstyling included", "Is party makeup or a trial included?"],
  ["Keratin, smoothening, botox", "Branded systems, aftercare advice, prices by hair length", "Is it formaldehyde-free? How long will it last?"],
  ["Hair colour & balayage", "Colour-trained stylists, professional colour brands", "Will you do a strand test?"],
  ["Men's haircut & beard", "A men's section or men's stylist, clear price list", "How long is the wait at weekends?"],
])}
<h2>Prices at a good salon in Ballia (2026)</h2>
<p>These are our own current prices, to give you a benchmark:</p>
${tbl(["Service", "Price at " + biz.name], [
  ["Men's haircut", inr(200)], ["Beard trim", inr(100)], ["Women's haircut (offer)", inr(prices.haircutOffer)], ["Clean-up", inr(550)], ["De-tan", inr(600)], ["Hair spa", inr(700)],
  ["Waxing combo (arms, legs, underarms)", "from " + inr(1050)], ["Smoothening / rebonding", "from " + inr(3999)], ["Keratin / hair botox", "from " + inr(4999)], ["Engagement makeup", inr(6999) + " – " + inr(18999)],
])}
<h2>What Ballia clients say about us</h2>
<blockquote><p>“${reviews[2].text}”</p><footer>${reviews[2].name}, Google review</footer></blockquote>
<blockquote><p>“${reviews[0].text}”</p><footer>${reviews[0].name}, Google review</footer></blockquote>
<h2>Best makeup artist in Ballia: what to look for</h2>
<p>For makeup specifically, look for an artist who adapts to your skin type (oily skin needs a different base than dry skin), matches the foundation to your neck rather than your face, and shows you work in natural light. Ask to see full-day photos: makeup that looks good at noon but cakey by 9 pm is common with cheaper products. Read our <a href="/blog/bridal-makeup-price-in-ballia/">bridal makeup price guide</a> for HD vs airbrush.</p>
<h2>Visit ${biz.name}</h2>
${visit}
<p>We welcome clients from ${biz.areas.slice(0, 12).join(", ")}.</p>`,
  faqs: [
    ["Which is the best salon in Ballia?", `It depends on the service, but look for real client photos, published prices, professional brands and a strong Google rating. ${biz.name} at Naya Chowk is rated ${biz.rating.value}/5 from ${biz.rating.count} reviews.`],
    ["Is there a unisex salon in Ballia?", `Yes. ${biz.name} at Naya Chowk is a unisex salon with separate women's and men's sections.`],
    ["What is the price of a haircut in Ballia?", `At our salon a men's haircut is ${inr(200)} and a women's haircut is ${inr(499)} on the current offer.`],
    ["Which salon in Ballia is open on Sunday?", `${biz.name} is open every day including Sunday, 10 am to 10:30 pm.`],
  ],
});

/* 2 ─ Bridal makeup price */
P({
  slug: "bridal-makeup-price-in-ballia",
  title: "Bridal Makeup Price in Ballia 2026: HD vs Airbrush vs MAC",
  description: "Bridal and engagement makeup prices in Ballia for 2026: HD, MAC HD and airbrush compared, what's included, how long each lasts and how to book.",
  h1: "Bridal makeup price in Ballia (2026): HD vs airbrush vs MAC",
  img: "bride-makeup-ballia-04",
  answer: `In Ballia, bridal makeup at a professional salon costs about ${inr(9999)} to ${inr(24999)} in 2026, and engagement makeup ${inr(6999)} to ${inr(18999)}. At ${biz.name}, bridal Classic Cream makeup is ${inr(9999)}, MAC HD ${inr(11999)}, Ultimate Airbrush ${inr(17999)}, HD Airbrush ${inr(19999)} and Signature ${inr(24999)}, all including hairstyling, draping, nail paint and lashes. Airbrush packages add free party makeup.`,
  body: `
<p>“How much does bridal makeup cost in Ballia?” is the first question almost every bride asks us. The honest answer is: it depends on the base, the brand, the look and how many functions you need. Below is our real 2026 price list, followed by what actually changes between the packages.</p>
<h2>Bridal &amp; engagement makeup price list (Ballia, 2026)</h2>
${tbl(["Package", "Bridal (wedding day)", "Engagement"], prices.bridal.map(([n, p], i) => [n, inr(p), inr(prices.engagement[i][1])]))}
<h3>Which package suits which bride?</h3>
${tbl(["Package", "Engagement price", "Best for"], [
  ["Classic Cream Makeup", inr(6999), "Natural finish, normal to dry skin, day functions"],
  ["MAC HD Makeup", inr(8999), "Full coverage that photographs crisp"],
  ["Glam Makeup", inr(10999), "Bold eyes, evening engagement or reception"],
  ["Ultimate Airbrush Makeup", inr(13999), "Lightweight, sweat-resistant base for summer"],
  ["HD Airbrush Makeup", inr(15999), "Airbrush finish with HD detailing for video"],
  ["Glam Airbrush Makeup", inr(16999), "Airbrush base with dramatic glam eyes"],
  ["Signature Makeup", inr(18999), "Our most detailed look, premium products throughout"],
])}
<p>Every package includes <strong>hairstyling, saree or dupatta draping, nail paint and eyelashes</strong>. Book any airbrush package and you get <strong>party makeup free</strong> for another function. That's worth it if you have a mehndi or reception too.</p>
<h2>HD vs airbrush vs MAC HD: what's the difference?</h2>
${tbl(["", "HD makeup", "MAC HD", "Airbrush"], [
  ["How it's applied", "Brush and sponge", "Brush and sponge, M·A·C HD products", "Sprayed with an airbrush gun (Temptu)"],
  ["Finish", "Natural to full coverage", "Full, camera-ready", "Weightless, skin-like, even"],
  ["Lasts", "8–12 hours", "10–14 hours", "12–16 hours"],
  ["Sweat & humidity", "Good with setting spray", "Good", "Very good"],
  ["Suits", "Dry and normal skin", "Most skin types", "Oily skin, summer weddings"],
])}
<p>Times are typical for a well-prepped base; skin type and weather change them.</p>
<h3>Which should you choose?</h3>
<ul>
<li><strong>Summer or outdoor wedding:</strong> airbrush. It handles Ballia's heat and humidity best.</li>
<li><strong>Winter evening wedding with heavy jewellery:</strong> MAC HD or Glam gives the richer coverage that matches heavy kundan and polki.</li>
<li><strong>Dry or mature skin:</strong> Classic Cream or HD with a hydrating base. Airbrush can sit on dry patches.</li>
</ul>
<h2>What makes bridal makeup last all day</h2>
<ol>
<li><strong>Pre-bridal skin care</strong>: a <a href="/blog/facials-in-ballia-o3-hydrafacial-guide/">facial</a> 7–10 days before and a de-tan if needed.</li>
<li><strong>The right primer</strong>: mattifying for oily skin, hydrating for dry.</li>
<li><strong>Long-wear products</strong>: Estée Lauder Double Wear, Huda Beauty, M·A·C, Bobbi Brown, Charlotte Tilbury. <a href="/premium-products/">Our full kit</a>.</li>
<li><strong>Setting in layers</strong>: powder and setting spray between steps, not just at the end.</li>
</ol>
<h2>When to book bridal makeup in Ballia</h2>
<p>Book 1–3 months ahead. Peak wedding months (November to February, and April to June) fill fastest. Plan a trial 2–4 weeks before, and keep the week before the wedding for gentle care only.</p>
<h2>What our brides say</h2>
<blockquote><p>“${reviews[1].text}”</p><footer>${reviews[1].name}, Google review</footer></blockquote>
<blockquote><p>“${reviews[5].text}”</p><footer>${reviews[5].name}, Google review</footer></blockquote>
<p>See more looks in our <a href="/gallery/#bridal">bridal gallery</a> or go straight to <a href="/bridal-makeup/">bridal makeup packages</a>.</p>
<h2>Book a bridal consultation</h2>
${visit}`,
  faqs: [
    ["What is the cost of bridal makeup in Ballia?", `Bridal makeup at ${biz.name} costs ${inr(9999)} to ${inr(24999)} depending on the package (Classic Cream, MAC HD, Glam, Airbrush or Signature). Engagement makeup costs ${inr(6999)} to ${inr(18999)}.`],
    ["Is airbrush makeup better than HD makeup?", "Airbrush is lighter and more sweat-resistant, so it's better for summer and oily skin. HD gives fuller coverage and suits dry skin and winter evening weddings."],
    ["Does the makeup package include hairstyling?", "Yes. Every package includes hairstyling, draping, nail paint and eyelashes."],
    ["Do you offer free party makeup?", "Yes, with any airbrush engagement package (Ultimate, HD or Glam Airbrush) you get party makeup free for another function."],
  ],
});

/* 3 ─ Facials */
P({
  slug: "facials-in-ballia-o3-hydrafacial-guide",
  title: "Best Facial in Ballia: O3+, HydraFacial, Clean-up & De-tan",
  description: "Which facial should you get in Ballia? O3+, HydraFacial, gold facial, clean-up and de-tan compared by skin type, results, downtime and timing.",
  h1: "Which facial is best? O3+, HydraFacial, clean-up and de-tan in Ballia",
  img: "bridal-makeup-closeup-gold-jewellery",
  answer: "Choose a facial by skin concern, not by name. HydraFacial is best for instant hydration and glow with no downtime. O3+ facials suit pigmentation, dullness and bridal glow. A clean-up is a monthly basic for clogged pores, and a de-tan removes sun tan. For a wedding, start facials 4–8 weeks before and have the last one 5–7 days before.",
  body: `
<p>Walk into any salon in Ballia and you'll hear “gold facial”, “O3+”, “HydraFacial”, “clean-up”, “de-tan”. They sound similar, but they do very different things. Here is a plain guide to what each facial does and who should book it.</p>
<h2>Facials compared</h2>
${tbl(["Facial", "What it does", "Best for", "Downtime"], [
  ["HydraFacial", "Vortex cleansing, exfoliation, extraction and serum infusion in one machine treatment", "Dehydrated, dull or congested skin; a pre-event glow", "None"],
  ["O3+ facial", "Professional O3+ kits for brightening, de-pigmentation, whitening or bridal glow", "Pigmentation, uneven tone, pre-bridal course", "None to slight redness"],
  ["Clean-up", "Cleanse, steam, blackhead extraction, mask", "Monthly maintenance, oily skin, open pores", "None"],
  ["De-tan", "Tan-removal pack on face, neck, arms or full body", "Sun tan after summer, travel or outdoor work", "None"],
  ["Gold / fruit facial", "Massage-led glow facial", "Tired, dull skin before a party", "None"],
])}
<h2>HydraFacial in Ballia: is it worth it?</h2>
<p>HydraFacial is a machine facial that cleanses, exfoliates and pulls out impurities while pushing hydrating serums into the skin. The result is visible the same day: plumper, smoother, more even skin. Because there's no peeling or redness, it's the safest facial to have 2–5 days before a function. It suits most skin types, including oily and acne-prone skin, but avoid it on active, inflamed breakouts.</p>
<h2>O3+ facial: which O3+ kit for which skin?</h2>
<p>O3+ is a professional skincare brand used in salons across India. Its facial kits target specific problems:</p>
<ul>
<li><strong>Bridal / glow kits</strong>: for radiance before a wedding. Often done as a course of 3–4 sessions.</li>
<li><strong>Whitening / brightening kits</strong>: for dull, tanned or uneven skin.</li>
<li><strong>De-pigmentation kits</strong>: for spots, melasma and acne marks, in a series.</li>
<li><strong>Hydrating kits</strong>: for dry or winter skin.</li>
</ul>
<p>We choose the kit after a skin check. Pigmentation takes several sessions, so plan ahead.</p>
<h2>Clean-up vs facial: what's the difference?</h2>
<p>A clean-up (from ${inr(550)} at our salon) is a 30–40 minute deep cleanse with steam and extraction. A facial adds massage, targeted serums and a treatment mask, and takes 60–90 minutes. A monthly clean-up with a facial every 2–3 months is a good routine for most people.</p>
<h2>De-tan: who needs it?</h2>
<p>Ballia's summers mean tan on the face, neck, hands and feet. A de-tan pack (from ${inr(600)}) lifts surface tan in one sitting and works well before a facial or before bridal makeup.</p>
<h2>Pre-bridal facial plan</h2>
${tbl(["When", "What"], [
  ["8 weeks before", "Skin check, first O3+ or brightening facial, de-tan"],
  ["6 and 4 weeks before", "Follow-up facials, clean-up for oily skin"],
  ["2 weeks before", "Last strong treatment (no new products after this)"],
  ["5–7 days before", "HydraFacial or a gentle glow facial"],
  ["Wedding week", "Only cleansing and moisturising at home"],
])}
<h2>Men's facials</h2>
<p>Men's skin is usually oilier with larger pores. A clean-up or de-tan is a good monthly habit, and our men's facial is ${inr(1200)}. Grooms should start 3–4 weeks before the wedding. See our <a href="/blog/mens-salon-ballia-grooming-guide/">men's grooming guide</a>.</p>
<h2>Book a skin consultation</h2>
<p>Not sure which facial you need? We check your skin first, free. See all <a href="/services/#skin">skin services and prices</a>.</p>
${visit}`,
  faqs: [
    ["Which facial is best for glowing skin?", "HydraFacial for instant glow with no downtime, or an O3+ bridal or brightening facial for glow over several sessions."],
    ["Is O3+ facial good for pigmentation?", "Yes, O3+ de-pigmentation kits are designed for spots, uneven tone and acne marks, usually as a course of several sessions."],
    ["How many days before a wedding should I get a facial?", "Have your last facial 5 to 7 days before the wedding, and avoid strong peels or new products in the final two weeks."],
    ["What is the price of a clean-up in Ballia?", `A clean-up at ${biz.name} starts at ${inr(550)} and a de-tan at ${inr(600)}.`],
  ],
});

/* 4 ─ Hair treatments */
P({
  slug: "keratin-smoothening-botox-nanoplastia-ballia",
  title: "Keratin vs Smoothening vs Hair Botox: Ballia Prices 2026",
  description: "Keratin, smoothening, rebonding, hair botox, Botoliss and nanoplastia compared: results, how long they last, aftercare and 2026 prices in Ballia.",
  h1: "Keratin vs smoothening vs hair botox vs nanoplastia: prices in Ballia",
  img: "hair-smoothening-result-ballia",
  answer: `Smoothening or rebonding (from ${inr(3999)} in Ballia) gives the straightest, longest-lasting result for very frizzy hair. Keratin (from ${inr(4999)}) reduces frizz but keeps movement. Hair botox (from ${inr(4999)}) is a repair treatment that adds shine without straightening. Nanoplastia (from ${inr(4999)}) is a formaldehyde-free smoothing option for fine or sensitive hair. Prices vary with hair length.`,
  body: `
<p>Ballia's humidity and hard water make frizz a year-round problem, so hair texture treatments are among our most-booked services. The names get confusing, though. Here's what each one does, how long it lasts and what it costs at our salon.</p>
<h2>Price list (Ballia, 2026)</h2>
${tbl(["Treatment", "Starting price"], prices.hairTexture.map(([n, p]) => [n, inr(p)]))}
<p>Prices are for shoulder-length hair. Longer or very thick hair costs more; we confirm before starting.</p>
<h2>How they compare</h2>
${tbl(["", "Smoothening / rebonding", "Keratin", "Hair botox", "Nanoplastia"], [
  ["Result", "Poker straight", "Smooth, frizz-free, natural movement", "Shiny, soft, repaired; not straight", "Smooth and straighter, natural fall"],
  ["Lasts", "Until hair grows out (6–8 months for roots)", "3–5 months", "2–4 months", "4–6 months"],
  ["Best for", "Very curly or frizzy hair", "Wavy, frizzy, unmanageable hair", "Damaged, dry, coloured hair", "Fine, sensitive or chemically treated hair"],
  ["Chemical strength", "Strong (permanent)", "Medium", "Gentle (conditioning)", "Gentle, formaldehyde-free"],
])}
<h2>Smoothening and rebonding</h2>
<p>Smoothening permanently changes the hair's bond structure, so treated hair stays straight until it grows out. It's ideal if you want sleek, straight hair with almost no daily styling. You'll need root touch-ups every 6–8 months.</p>
<h2>Keratin treatment</h2>
<p>Keratin coats the hair with protein and seals the cuticle with heat. Frizz drops sharply, blow-drying time halves, and hair keeps some natural wave. It fades gradually, so there's no harsh regrowth line. We use Beauty Garage professional keratin.</p>
<h2>Hair botox and Botoliss</h2>
<p>Hair botox has nothing to do with injections. It's a deep-conditioning treatment that fills damaged areas of the hair fibre with proteins and oils. Hair looks thicker, shinier and softer. Botoliss combines botox-style repair with smoothing for a sleeker result. Our clients often book botox after colour or before a wedding.</p>
<blockquote><p>“${reviews[2].text}”</p><footer>${reviews[2].name}, Google review</footer></blockquote>
<h2>Nanoplastia</h2>
<p>Nanoplastia uses smaller molecules and organic acids instead of formaldehyde to smooth the hair. It's a good choice for fine hair, sensitive scalps and hair that has already been coloured or treated.</p>
<h2>Aftercare that makes treatments last</h2>
<ul>
<li>Wait 48–72 hours before the first wash (we'll tell you the exact time for your treatment).</li>
<li>Use sulphate-free shampoo and a conditioning mask weekly. Moroccanoil and Schwarzkopf Professional ranges work well.</li>
<li>Use a heat protectant before ironing or blow-drying.</li>
<li>Book a hair spa (${inr(700)}) every 4–6 weeks.</li>
</ul>
<h2>Which one should you choose?</h2>
<p>If you want straight hair: smoothening. If you want less frizz and easy blow-dries: keratin. If your hair is damaged but you like its texture: botox. If your hair is fine or already treated: nanoplastia. Not sure? Send us a photo on WhatsApp and we'll advise, free. See <a href="/services/#hair-treatments">all hair treatments</a> and current <a href="/offers/#hair-texture">hair offers</a>.</p>
${visit}`,
  faqs: [
    ["What is the price of keratin treatment in Ballia?", `Premium keratin starts at ${inr(4999)} and Kera Smoothening at ${inr(8999)} at ${biz.name}, depending on hair length.`],
    ["Which is better, keratin or smoothening?", "Smoothening gives straight hair that lasts until it grows out. Keratin reduces frizz while keeping natural movement and fades gradually. Choose by the look you want."],
    ["Is hair botox safe?", "Yes. Hair botox is a conditioning treatment with proteins and oils; it does not involve injections and is gentle on hair."],
    ["How long does nanoplastia last?", "Usually 4 to 6 months with sulphate-free aftercare."],
  ],
});

/* 5 ─ Men's grooming */
P({
  slug: "mens-salon-ballia-grooming-guide",
  title: "Men's Salon in Ballia: Haircut, Beard, Hair Spa & Groom",
  description: "Men's salon guide for Ballia: haircut ₹200, beard ₹100, de-tan, hair spa, colour and groom makeup at Lakme unisex salon, Naya Chowk. Prices & tips.",
  h1: "Men's salon in Ballia: haircut, beard, hair spa and groom makeup",
  img: "groom-makeup-ballia",
  answer: `At ${biz.name}, a unisex salon at Naya Chowk, Ballia, a men's haircut costs ${inr(200)}, a beard trim ${inr(100)}, de-tan ${inr(600)}, hair spa ${inr(700)}, global colour ${inr(1000)} and a facial ${inr(1200)}. Grooming packages start at ${inr(499)}. Grooms should start skin prep 3–4 weeks before the wedding.`,
  body: `
<p>More men in Ballia now search for a “men's salon near me” or “unisex salon in Ballia” rather than the corner barber. They want a consistent cut, a clean beard line, and skin that looks good in wedding photos. Here's what a full men's grooming routine looks like and what it costs.</p>
<h2>Men's price list</h2>
${tbl(["Service", "Price"], prices.mens.map(([n, p]) => [n, inr(p)]))}
<h2>Men's grooming packages</h2>
${tbl(["Package", "Includes", "Regular", "Package price"], prices.mensPackages.map((p) => [p.name, p.items, inr(p.regular), inr(p.offer)]))}
<p>Packages are festive offers; <a href="/offers/#mens">check which are running</a>.</p>
<h2>Choosing a haircut for your face shape</h2>
<ul>
<li><strong>Round face:</strong> volume on top, short sides (a textured quiff or side part) to add height.</li>
<li><strong>Square face:</strong> most cuts work; a crew cut or slick-back shows off the jaw.</li>
<li><strong>Long face:</strong> avoid too much height; keep some length on the sides.</li>
<li><strong>Oval face:</strong> lucky you. Almost anything works.</li>
</ul>
<p>Get a trim every 3–4 weeks for short styles and every 5–6 weeks for longer ones.</p>
<h2>Beard care</h2>
<p>A sharp beard line changes your whole face. We shape the cheek and neck lines to your jaw, then trim for even density. At home, wash the beard with face wash (not shampoo), use beard oil daily and comb it into shape.</p>
<h2>Skin: de-tan, clean-up and facial</h2>
<p>Men's skin is usually oilier, with bigger pores and more sun exposure. A <strong>clean-up</strong> (${inr(550)}) clears pores; a <strong>de-tan</strong> (${inr(600)}) evens out sun-tanned skin; a <strong>facial</strong> (${inr(1200)}) adds massage and glow. Read our <a href="/blog/facials-in-ballia-o3-hydrafacial-guide/">facial guide</a>.</p>
<h2>Hair spa and colour for men</h2>
<p>A hair spa (${inr(700)}) treats dandruff, dryness and hair fall-prone scalps with a deep-conditioning mask and massage. Global colour (${inr(1000)}) covers greys evenly with professional colour, a cleaner result than box dye.</p>
<blockquote><p>“${reviews[4].text}”</p><footer>${reviews[4].name}, Google review</footer></blockquote>
<h2>Groom makeup and grooming plan</h2>
${tbl(["When", "What"], [
  ["4 weeks before", "Haircut to set the style, beard shaping, first de-tan"],
  ["2 weeks before", "Facial or clean-up, hair spa"],
  ["5–7 days before", "Final haircut and beard line-up"],
  ["Wedding day", "Groom makeup (light, matte, natural), hairstyling, beard finish"],
])}
<p>Groom makeup is subtle: it evens skin tone, controls shine under lights and makes you look rested, not made-up. See <a href="/bridal-makeup/">bridal &amp; groom makeup</a>.</p>
<h2>Visit our men's section</h2>
${visit}`,
  faqs: [
    ["Is there a unisex salon in Ballia for men?", `Yes. ${biz.name} at Naya Chowk has a separate men's section for haircuts, beard, colour, facials and groom makeup.`],
    ["What is the cost of a men's haircut in Ballia?", `${inr(200)} for a haircut and ${inr(100)} for a beard trim at ${biz.name}.`],
    ["Do you do groom makeup in Ballia?", "Yes. Groom makeup includes skin prep, a light matte base, beard shaping and hairstyling."],
    ["How often should men get a hair spa?", "Every 4 to 6 weeks, or more often if you have dandruff or a dry scalp."],
  ],
});

const pages = posts.map((p) => {
  const route = `/blog/${p.slug}/`;
  const C = crumbs([["/blog/", "Blog"], [route, p.h1.split(":")[0]]]);
  const F = faq(p.faqs);
  return {
    route, title: p.title, description: p.description, og: "blog-" + p.slug, ogType: "article", modified: DATE,
    ld: [C.ld, F.ld, { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.h1, description: p.description, image: `${SITE_URL}/img/${p.img}.jpg`, datePublished: DATE, dateModified: DATE, inLanguage: "en-IN", author: { "@type": "Person", name: biz.owner, jobTitle: "Owner & makeup artist" }, publisher: { "@id": SITE_URL + "/#salon" }, mainEntityOfPage: SITE_URL + route, about: { "@id": SITE_URL + "/#salon" } }],
    body: `
<article>
<header class="page-hero"><div class="wrap ph-split">
 <div>${C.html}<p class="eyebrow">Beauty guide · Ballia</p><h1>${p.h1}</h1><p class="meta">By ${biz.owner}, owner of ${biz.name} · Updated <time datetime="${DATE}">30 November 2026</time></p></div>
 ${frame(p.img, "r43", { eager: true, sizes: "(min-width:900px) 480px, 100vw" })}
</div></header>
<div class="sec" style="padding-top:48px"><div class="wrap"><div class="prose">
 <div class="answer"><p><strong>Quick answer:</strong> ${p.answer}</p></div>
 ${p.body}
 <h2>Frequently asked questions</h2>
 ${F.html}
 <div class="btns">${waBtn("Ask us on WhatsApp", `Hi, I read your article "${p.title}" and have a question: `)}</div>
</div></div></div>
</article>
<section class="sec alt"><div class="wrap"><div class="sec-head"><h2>More beauty guides</h2><a class="link" href="/blog/">All articles</a></div><div class="grid g3 post-cards">${posts.filter((o) => o !== p).slice(0, 3).map((o) => `<a class="card" href="/blog/${o.slug}/">${frame(o.img, "r43", { sizes: "(min-width:768px) 33vw, 100vw" })}<h3>${o.h1}</h3><span class="link">Read</span></a>`).join("")}</div></div></section>`,
  };
});

const BC = crumbs([["/blog/", "Blog"]]);
const index = {
  route: "/blog/",
  title: "Beauty Blog: Bridal, Hair & Skin Tips | Lakme Salon Ballia",
  description: "Guides from Lakme Salon Ballia on bridal makeup prices, keratin vs smoothening, facials like O3+ and HydraFacial, and men's grooming in Ballia.",
  og: "blog",
  ld: [BC.ld, { "@context": "https://schema.org", "@type": "Blog", name: `${biz.name} beauty blog`, url: SITE_URL + "/blog/", blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: `${SITE_URL}/blog/${p.slug}/`, datePublished: DATE })) }],
  body: `
<section class="page-hero"><div class="wrap">${BC.html}<h1>Beauty guides from our Ballia salon</h1><p class="lede">Straight answers on prices, treatments and timing from the team at ${biz.name}.</p></div></section>
<section class="sec" aria-labelledby="all-posts"><div class="wrap"><h2 id="all-posts" class="sr-only">All articles</h2><div class="grid g3 post-cards">${posts.map((p, i) => `<a class="card" href="/blog/${p.slug}/">${frame(p.img, "r43", { sizes: "(min-width:768px) 33vw, 100vw", eager: i < 1 })}<h3>${p.h1}</h3><p>${p.description}</p><span class="link">Read the guide</span></a>`).join("")}</div></div></section>`,
};

export default [index, ...pages];
export { posts };
