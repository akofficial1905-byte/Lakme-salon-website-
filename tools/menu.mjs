// Salon menu transcribed from Lakmee Salon Ballia's printed menu (women: 23 pages, men: 7 pages), Nov 2026.
// Item forms:
//   ["Name", price]                         single price
//   ["Name", { S: 400, M: 550, W: 600 }]    by hair length (S = up to shoulder, M = up to mid-back, W = waist & below, F = fringe, C = crown)
//   add a 3rd element { offer: 3999, note: "..." } to show a current offer price on that row
// null price = not readable on the menu (shown as "Ask")
export const LEN = { F: "Fringe", C: "Crown", S: "Up to shoulder", M: "Up to mid-back", W: "Waist & below" };

export const womenMenu = [
  { id: "haircut", title: "Haircut & styling", items: [
    ["Haircut by stylist", 500, { offer: 499, note: "Haircut offer" }], ["Haircut by senior stylist", 780], ["Child haircut (under 12)", 300], ["Fringe cut", 300],
    ["Premium hair wash upgrade", 250],
    ["Blow-dry", { S: 400, M: 550, W: 600 }], ["Wash & plain dry", { S: 360, M: 460, W: 500 }], ["Wash & blow-dry", { S: 460, M: 660, W: 860 }],
    ["Crimping / ironing", { S: 850, M: 1200, W: 1400 }], ["Tongs & rollers (curls)", { S: 1330, W: 1760 }],
    ["Up-style: braids", 660], ["Up-style: formal / informal", 1420], ["Up-style: party", 2520], ["Up-style: elegant", 4200],
    ["Moroccan glaze (Moroccanoil styling)", { S: 1500, M: 1800, W: 2000 }], ["Lush organic blow-out", { S: 1600, M: 1900, W: 2100 }],
  ] },
  { id: "colour", title: "Hair colour & highlights", note: "Schwarzkopf Igora Royal, Essensity (ammonia-free) and Paradyes Free Spirit colours.", items: [
    ["Root touch-up (up to 2 in)", 1200], ["Global hair colour", { S: 3900, M: 5200, W: 6800 }],
    ["Ammonia-free root touch-up (up to 2 in)", 1500], ["Ammonia-free global colour", { S: 5700, M: 6840, W: 9030 }],
    ["Tone-on-tone (demi-permanent)", { S: 3610, M: 3800, W: 4560 }],
    ["Highlights per foil", { S: 760, M: 850, W: 1100 }], ["Crown highlights", { S: 2450, M: 2850, W: 2950 }], ["T-section highlights", { S: 2850, M: 3700, W: 4460 }], ["Full highlights", { S: 5700, M: 7400, W: 8900 }],
    ["Pre-lightening per foil", { F: 200, S: 660, M: 760, W: 860 }], ["Pre-lightening global", { F: 800, S: 3600, M: 4300, W: 5000 }], ["Pre-lightening partial", { F: 850, S: 4750, M: 5890, W: 7220 }],
    ["Free Spirit colour per foil", { F: 270, S: 600, M: 750, W: 900 }], ["Free Spirit colour partial", { F: 620, S: 2560, M: 3320, W: 4100 }], ["Free Spirit colour global", { F: 850, S: 5130, M: 6460, W: 8170 }],
    ["Showstopper global colour", { S: 4500, M: 6270, W: 7880 }], ["Showstopper full highlights", { S: 6650, M: 8070, W: 9500 }], ["Showstopper global + highlights", { S: 8500, M: 10900, W: 13300 }],
  ] },
  { id: "texture", title: "Smoothening, keratin & hair texture", note: "Current offers: smoothening ₹3,999, hair botox & premium keratin ₹4,999, Botoliss ₹5,999, Kera Smoothening ₹8,999, nanoplastia ₹4,999.", items: [
    ["Straightening / smoothening", { F: 2200, C: 3300, S: 6400, M: 7500, W: 9000 }, { offer: 3999, note: "Smoothening offer" }],
    ["Straight gloss therapy", { F: 3800, C: 5400, S: 10400, M: 11600, W: 14600 }],
    ["Cysteine kera-smooth treatment", { F: 4300, S: 9000, M: 10500, W: 11900 }, { offer: 8999, note: "Kera Smoothening offer" }],
    ["QOD Prime Infusion (formaldehyde-free)", { F: 5500, S: 10000, M: 11400, W: 14700 }],
    ["Deep healing peptide magic", { F: 2400, S: 8000, M: 10000, W: 12500 }],
    ["Tressplex collagen treatment (all hair)", { F: 2700, S: 8000, M: 10000, W: 12500 }],
    ["Tressplex collagen treatment (curly hair)", { F: 2700, S: 6600, M: 8500, W: 9500 }],
    ["Hair botox", null, { offer: 4999, note: "Offer price" }], ["Premium keratin", null, { offer: 4999, note: "Offer price" }], ["Botoliss", null, { offer: 5999, note: "Offer price" }], ["Premium nanoplastia", null, { offer: 4999, note: "Offer price" }],
    ["Extra for volume / thickness", 1140],
  ] },
  { id: "spa", title: "Hair spa, boosts & head massage", items: [
    ["Regular oil head massage", 600], ["Ayurvedic oil head massage", 1140], ["Moroccanoil head massage", 1600], ["Lush organic head massage", 2100],
    ["Boost (smooth / health / shimmer / moisture / volume)", 500], ["Tressplex boost", { S: 1700, M: 1900, W: 2300 }],
    ["Anti-dandruff rejuvenating spa", { S: 1400, M: 1600, W: 1800 }], ["Oily scalp detox spa", { S: 1400, M: 1600, W: 1800 }], ["Hair-fall revitalising spa", { S: 1600, M: 1800, W: 2200 }], ["Dry scalp nourishing spa", { S: 1400, M: 1600, W: 1800 }],
    ["Insta care spa", { S: 1230, M: 1330, W: 1430 }], ["Just for you de-stress spa", { S: 1500, M: 1700, W: 2000 }], ["SOS extreme recovery", { S: 1800, M: 2000, W: 2200 }],
    ["Custom regimen (hydrate / tame / fortify / vibrancy / volumize)", { S: 2500, M: 2800, W: 3200 }],
    ["Protein rush spa", { S: 2700, M: 2900, W: 3100 }], ["Moroccanoil spa", { S: 3700, M: 4000, W: 4300 }],
    ["Tressplex deep root treatment", 2500], ["Tressplex deep root maintenance", 2600], ["Ayurvedic (Beauty Sutra) spa", { S: 3500, M: 3700, W: 3900 }],
    ["Lush organic detox ritual", { S: 3600, M: 3800, W: 4100 }], ["Lush organic revitalising ritual", { S: 3600, M: 3800, W: 4100 }], ["Extra for spas below waist", 380],
  ] },
  { id: "cleanup", title: "Clean-ups & facials", items: [
    ["Regular clean-up", 650], ["Biopower clean-up", 1000], ["Berry clean-up", 1100], ["Tangy clean-up", 1100],
    ["Choco revival facial", 1200], ["Dermalogica luminous immunity face fit", 1500], ["Dermalogica age defence face fit", 1500], ["Biopower restore ritual", 1700],
    ["Deep cleansing treatment", 1800], ["Sensi calm facial (sensitive skin)", 1800], ["Goodbye tan facial", 1900], ["Fruit facial", 1900],
    ["Dermalogica PRO Skin 45", 2500], ["Dermalogica PRO Clear 30", 2600], ["Dermalogica PRO Bright 30", 2600], ["Gloss intense hydrating facial", 2900],
    ["Dermalogica PRO Firm neck + skin", 3000], ["Insta sheen facial", 3200], ["Perfect radiance illuminate facial", 3300], ["Youth infinity sculpting facial", 3700],
    ["Dermalogica PRO Glow 60", 4400], ["Dermalogica PRO Bright 60", 4400], ["Dermalogica PRO Age Smart 60", 4400], ["Dermalogica PRO Calm 60", 4400], ["Dermalogica PRO Clear 60", 4400],
    ["Dermalogica PRO Peel Acne", 4500], ["Argan oil gold ritual", 4700], ["Dermalogica PRO Hydrate 75", 6500], ["Beauty Sutra ritual (ayurvedic)", 6500], ["Dermalogica customised treatment (90 min)", 7000],
    ["Dermalogica PRO Flash Eye", 1500],
    ["Masque top-up: Biopower Biomme", 800], ["Masque top-up: quick glow", 850], ["Masque top-up: Biopower super food", 1400], ["Masque top-up: Dermalogica PRO Skin 20", 1500], ["Masque top-up: Dermalogica PRO Sculpt", 1800],
    ["HydraFacial", null], ["O3+ facial", null],
  ] },
  { id: "bleach", title: "Bleach, de-tan & underarm care", items: [
    ["Bleach: upper lip", 130], ["Bleach: underarms", 280], ["Bleach: feet", 280], ["Bleach: face & neck", 500], ["Bleach: midriff", 650], ["Bleach: half back / front", 650], ["Bleach: full back / front", 800],
    ["Bleach: face, neck & blouse line", 700], ["Bleach: half arms", 500], ["Bleach: full arms", 750], ["Bleach: half legs", 800], ["Bleach: full legs", 1200], ["Bleach: full body", 3000],
    ["De-tan: underarms", 280], ["De-tan: feet", 330], ["De-tan: face & neck", 600], ["De-tan: midriff", 650], ["De-tan: half back / front", 650], ["De-tan: full back / front", 800],
    ["De-tan: face, neck & blouse line", 800], ["De-tan: half arms", 600], ["De-tan: full arms", 750], ["De-tan: half legs", 800], ["De-tan: full legs", 1200], ["De-tan: full body", 3100],
    ["Underarm brightening", 950], ["Dermalogica PRO Smooth: underarms", 1000], ["Dermalogica PRO Smooth: arms", 1000],
  ] },
  { id: "waxing", title: "Waxing", note: "Combo offers: flavoured wax combo ₹1,050 · argan oil wax combo ₹1,350 (full arms, full legs, peel-off underarms).", items: [
    ["Regular wax: underarms", 100], ["Regular wax: face", 350], ["Regular wax: midriff", 450], ["Regular wax: bikini line", 450], ["Regular wax: full back / front", 450],
    ["Regular wax: half legs", 350], ["Regular wax: full legs", 480], ["Regular wax: half arms", 300], ["Regular wax: full arms", 350], ["Regular wax: full body", 1700],
    ["Flavoured wax: blouse line", 480], ["Flavoured wax: midriff", 530], ["Flavoured wax: buttocks", 550], ["Flavoured wax: full back / front", 550], ["Flavoured wax: half legs", 500],
    ["Flavoured wax: full legs", 660], ["Flavoured wax: half arms", 360], ["Flavoured wax: full arms", 500], ["Flavoured wax: full body", 2100],
    ["Flavoured combo: full arms + full legs + peel-off underarms", 1390, { offer: 1050, note: "Combo offer" }],
    ["Cartridge wax: blouse line", 650], ["Cartridge wax: midriff", 700], ["Cartridge wax: buttocks", 700], ["Cartridge wax: full back / front", 750], ["Cartridge wax: half legs", 750],
    ["Cartridge wax: full legs", 800], ["Cartridge wax: half arms", 600], ["Cartridge wax: full arms", 750], ["Cartridge wax: full body", 3000], ["Shimmer cartridge wax upgrade", 230],
    ["Argan oil wax: blouse line", 700], ["Argan oil wax: midriff", 700], ["Argan oil wax: buttocks", 700], ["Argan oil wax: full back / front", 750], ["Argan oil wax: half legs", 750],
    ["Argan oil wax: full legs", null], ["Argan oil wax: half arms", 600], ["Argan oil wax: full arms", 750], ["Argan oil wax: full body", 3000],
    ["Argan oil combo: full arms + full legs + peel-off underarms", null, { offer: 1350, note: "Combo offer" }],
    ["Peel-off wax: upper / lower lip", 100], ["Peel-off wax: chin", 100], ["Peel-off wax: forehead", 200], ["Peel-off wax: jawline", 200], ["Peel-off wax: side locks", 230],
    ["Peel-off wax: neck", 230], ["Peel-off wax: underarms", 230], ["Peel-off wax: face", 530], ["Peel-off wax: bikini line", 750], ["Peel-off wax: buttock crack", 750], ["Peel-off wax: Brazilian", 2000],
  ] },
  { id: "hands", title: "Manicure & hand rituals", items: [
    ["Regular manicure", 450], ["Aroma manicure", 800], ["Coffee break manicure", 1000], ["White tea vitality manicure", 1240], ["Chocolate manicure", 1240],
    ["Ayurvedic (Beauty Sutra) manicure", 1500], ["Signature hands ritual", 1520], ["Cappuccino hand spa", 1620], ["Pedicure, nail art & extensions", null],
  ] },
  { id: "body", title: "Body massage & treatments", items: [
    ["Back massage", 1100], ["Full body massage", 3000], ["De-stressing back treatment", 3200], ["Body detox & brightening", 5230], ["Body holistic", 5230], ["Body slim & energy", 5700],
  ] },
];

export const menMenu = [
  { id: "m-haircut", title: "Haircut, styling & shave", items: [
    ["Haircut by stylist", 250, { offer: 200, note: "Offer price" }], ["Haircut by senior stylist", 300], ["Wash & plain dry (with conditioning)", 150], ["Premium hair wash upgrade", 230], ["Hair styling", 200],
    ["Express shave", 250], ["Classic shave with scrub", 380], ["Pro-collagen expert shave", 950], ["Head shave", 400],
  ] },
  { id: "m-beard", title: "Beard grooming", items: [
    ["Beard trim", 260, { offer: 100, note: "Offer price" }], ["Beard trim, shape & wash", 330], ["Beard & moustache styling", 250], ["Beard trim, shape, wash & styling", 500], ["Beard spa", 760],
    ["Beard & moustache colour (short / medium)", 600], ["Beard & moustache colour (long / thick)", 800], ["Moustache colour", 250],
  ] },
  { id: "m-colour", title: "Hair colour", items: [
    ["Global hair colour", 800], ["Beard colour", 380], ["Moustache colour (permanent)", 240], ["Side locks colour", 190],
    ["Ammonia-free global colour", 860], ["Ammonia-free beard colour", 430], ["Ammonia-free moustache colour", 280], ["Ammonia-free side locks", 240],
    ["Tone-on-tone colour", 760], ["Streaking / highlights", 950],
    ["Pre-lightening per foil", 200], ["Pre-lightening global", 1700], ["Pre-lightening partial", 3040],
    ["Free Spirit colour per foil", 270], ["Free Spirit colour partial", 1330], ["Free Spirit colour global", 1900],
  ] },
  { id: "m-texture", title: "Hair texture", items: [
    ["Straightening / smoothening", 2400], ["Cysteine kera-smooth treatment", 3300],
  ] },
  { id: "m-spa", title: "Hair spa & head massage", items: [
    ["Regular oil head massage", 250], ["Ayurvedic oil head massage", 470], ["Moroccanoil head massage", 600], ["Lush organic head massage", 1000],
    ["Insta care spa", 650], ["Just for you de-stress spa", 950], ["Protein rush spa", 1200], ["Anti-dandruff rejuvenating spa", 1200], ["Oily scalp detox spa", 1200],
    ["Hair-fall treatment spa", 1230], ["Dry scalp nourishing spa", 1200], ["Ayurvedic spa", 1600], ["Moroccanoil spa", 1700],
    ["Tressplex deep root treatment", 2500], ["Tressplex deep root maintenance", 2600], ["Lush organic detox ritual", 3100], ["Lush organic revitalising ritual", 3100], ["Extra for length / density", 280],
  ] },
  { id: "m-skin", title: "Skin & de-tan", items: [
    ["De-tan & detox (charcoal)", 1140], ["Clean-up", 550], ["De-tan", 600], ["Facial", 1200], ["Face scrub", 500], ["Groom makeup", null],
  ] },
];
