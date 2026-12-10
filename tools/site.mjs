// Single source of truth for business facts. Edit here; every page, schema and footer reads it.
export const SITE_URL = "https://bestsalonballia.in"; // live domain

export const biz = {
  name: "Lakme Salon Ballia",
  short: "Lakme Salon",
  alternateName: ["Lakmé Salon Ballia", "Lakme Salon", "Lakmee Salon Ballia"],
  tagline: "Unisex salon for bridal makeup, hair and skin in Ballia",
  phoneDisplay: "+91 99361 69093",
  phoneE164: "+919936169093",
  whatsapp: "919936169093",
  // Address exactly as on the Google Business Profile (keep NAP identical everywhere)
  street: "2, Japlinganj, Block No 23, Ward No 9, Plot No 17/1 & 17, Opposite Ramlila Maidan, Naya Chowk",
  streetShort: "Opposite Ramlila Maidan, Naya Chowk",
  locality: "Ballia",
  region: "Uttar Pradesh",
  postalCode: "277001",
  country: "IN",
  lat: 25.7575184,
  lng: 84.1544832,
  hours: "Monday to Sunday, 10:00 am to 10:30 pm",
  hoursShort: "Open daily 10 am – 10:30 pm",
  founded: "2019",
  owner: "Rashmi Kumari",
  rating: { value: "4.8", count: 113, source: "Google" },
  maps: "https://maps.google.com/?cid=247982968376027844",
  reviewUrl: "https://g.page/r/CcRqZiQyA3EDEBM/review",
  gbpShare: "https://share.google/Yxs1YYs9I5I3xw5js",
  instagram: "https://www.instagram.com/lakmeesalonballia/",
  youtube: "https://www.youtube.com/@Lakmeballia",
  justdial: "",
  facebook: "",
  indexNowKey: "b7e4c2a9f1d84e6a9c3b5d7e0f2a4c61",
  areas: ["Ballia city", "Naya Chowk", "Bahadurpur", "Civil Line", "Japlinganj", "Rasra", "Bansdih", "Belthara Road", "Sikanderpur", "Bairia", "Nagra", "Phephna", "Haldi", "Chitbadagaon", "Maniar"],
};

export const wa = (text = "Hi Lakme Salon Ballia, I'd like to book an appointment.") =>
  `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(text)}`;
export const tel = `tel:${biz.phoneE164}`;

// Real Google reviews (5★ and 4★ only), quoted as written. Source: Google Business Profile, Nov 2026.
export const reviews = [
  { name: "Jyoti M.", stars: 5, text: "Had an amazing experience here! The staff is highly professional, polite, and very attentive. The salon is exceptionally clean and hygienic. Highly recommend their hair and skincare services!" },
  { name: "Preety S.", stars: 5, text: "My makeup done by Rashmi ma'am… it was super good. My special day was amazing because of them. Highly recommend." },
  { name: "Pooja G.", stars: 4, text: "Awesome service, friendly staff, specially Resham and Kuldeep who did my smoothening and botox. Great result. Must visit once. One of the best salons in our Ballia town." },
  { name: "Dr. Asmita S.", stars: 5, text: "I love the services and they are very humble and supportive, helpful also, specially the owner Rashmi ji. She is very sweet and talented." },
  { name: "Manish K.", stars: 5, text: "Best service — my haircut and global colour. Thank you so much Kuldeep and Praveen." },
  { name: "Sumit S.", stars: 5, text: "My makeup was done by Mr. Kuldeep. My makeup was very long lasting. Thank you Kuldeep sir, thank you ma'am." },
  { name: "Savita S.", stars: 5, text: "Very good experience. Staff are very polite and soft spoken with good skills." },
];

// Prices taken from the salon's own posters (Nov 2026). null = ask on WhatsApp.
export const prices = {
  engagement: [
    ["Classic Cream Makeup", 6999], ["MAC HD Makeup", 8999], ["Glam Makeup", 10999],
    ["Ultimate Airbrush Makeup", 13999], ["HD Airbrush Makeup", 15999], ["Glam Airbrush Makeup", 16999], ["Signature Makeup", 18999],
  ],
  hairTexture: [
    ["Rebonding / Smoothening", 3999], ["Hair Botox", 4999], ["Botoliss", 5999], ["Premium Keratin", 4999], ["Kera Smoothening", 8999], ["Premium Nanoplastia", 4999],
  ],
  mens: [
    ["Haircut", 200], ["Beard trim / shape", 100], ["Face scrub", 500], ["Clean-up", 550], ["De-tan", 600], ["Hair spa", 700], ["Global hair colour", 1000], ["Facial", 1200],
  ],
  mensPackages: [
    { name: "Quick Grooming", items: "Haircut, beard, scrub", regular: 800, offer: 499 },
    { name: "Smart Look", items: "Haircut, beard, de-tan", regular: 900, offer: 699 },
    { name: "Relax & Refresh", items: "Haircut, beard, hair spa", regular: 1000, offer: 799 },
    { name: "Complete Care", items: "Haircut, beard, clean-up, de-tan", regular: 1450, offer: 1100 },
    { name: "Style & Glow", items: "Haircut, beard, global colour, de-tan", regular: 1900, offer: 1499 },
    { name: "Festive Glow", items: "Haircut, beard, facial, de-tan, spa, global colour", regular: 3700, offer: 2999 },
  ],
  waxing: [
    { name: "Flavoured Waxing Combo", items: "Full arms, full legs, peel-off underarms", price: 1050 },
    { name: "Argan Oil Waxing Combo", items: "Full arms, full legs, peel-off underarms", price: 1350 },
  ],
  haircutOffer: 499,
  bridal: [
    ["Classic Cream Makeup", 9999], ["MAC HD Makeup", 11999], ["Glam Makeup", 15999],
    ["Ultimate Airbrush Makeup", 17999], ["HD Airbrush Makeup", 19999], ["Glam Airbrush Makeup", 21999], ["Signature Makeup", 24999],
  ],
};

// Offers running now (shown in the top bar, home and offers page)
export const offersNow = [
  { tag: "Bridal", title: "Bridal makeup from ₹9,999", text: "Free party makeup with any airbrush package", href: "/offers/#bridal" },
  { tag: "Engagement", title: "Engagement makeup from ₹6,999", text: "Hairstyling, draping, nails & lashes included", href: "/offers/#engagement" },
  { tag: "Hair", title: "Women's haircut ₹499", text: "Consultation, wash, cut & finish", href: "/offers/#haircut" },
  { tag: "Waxing", title: "Waxing combos from ₹1,050", text: "Full arms, full legs & peel-off underarms", href: "/offers/#waxing" },
  { tag: "Men", title: "Grooming packages from ₹499", text: "Haircut, beard and more", href: "/offers/#mens" },
];

export const inr = (n) => "₹" + n.toLocaleString("en-IN");
