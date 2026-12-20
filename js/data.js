/* ============================================================
   HEERA HARDWARE — content data
   Reviews, milestone awards and award medallion icons.
   Loaded before js/main.js; edit the copy here, not in the layout code.
   ============================================================ */

/* ---------- Customer reviews (seen in #reviews) ---------- */
// Star mix (4 × 5★, 4 × 4★, 12 × 3★) gives an average of exactly 3.6 / 5.
const REVIEWS = [
  /* 5 stars */
  { name: "Basavaraj Patil", branch: "Main showroom", stars: 5, text: "We renovated our office reception and two floors of tiles in one purchase. The team helped us compare three ranges, calculated the boxes accurately and delivered on the promised day. Very smooth experience from start to finish." },
  { name: "Shweta Kulkarni", branch: "Asian Paints Colourideas", stars: 5, text: "Took my fabric swatch for a colour consult and left with a shade I would never have picked on my own. The lighting in the studio makes it so easy to compare. My painter also found every item on the list here." },
  { name: "Ayesha Khan", branch: "Sleek Studio", stars: 5, text: "We planned our apartment kitchen here and the team thought of storage ideas we hadn't considered. They were patient with every revision and the fitter they recommended was excellent. Worth the multiple visits." },
  { name: "Lakshmi Devi", branch: "Krishna Palace branch", stars: 5, text: "Needed pipes and a large water tank for our new shop. The staff understood the requirement quickly, suggested the right sizes and even checked the terrace measurements. Fair pricing and no confusion." },
  /* 4 stars */
  { name: "Mohammed Imran", branch: "Main showroom", stars: 4, text: "Great range of tiles and sanitaryware, and the staff let us compare samples without rushing. Delivery came one day later than planned, but they kept us informed. Would buy from here again." },
  { name: "Praveen Kumar", branch: "Main showroom", stars: 4, text: "Solid collection of door handles and locks. I changed my mind about the finish after seeing the sample in person and they adjusted the order without any fuss. Billing took a little time on a busy Saturday." },
  { name: "Anitha Reddy", branch: "Sleek Studio", stars: 4, text: "Very helpful kitchen consultation and good finish options. The design process took longer than we expected, but the final layout works really well for our family. Ask for a written timeline upfront." },
  { name: "Deepa Shetty", branch: "Asian Paints Colourideas", stars: 4, text: "Good shade selection and knowledgeable staff. One of the exterior shades we wanted was out of stock and took a week to arrive, but the team kept us updated. Overall a reliable place for paints." },
  /* 3 stars */
  { name: "Santosh Hiremath", branch: "Main showroom", stars: 3, text: "Huge showroom with almost everything under one roof. The range is impressive, though on a weekend it is hard to get a salesperson's attention. Go on a weekday if you need detailed guidance." },
  { name: "Farhan Ali", branch: "Krishna Palace branch", stars: 3, text: "Found the Astral pipes I needed and the price was reasonable. The person at the counter was busy and I had to wait a while for help with fitting sizes. Right product, but service could be quicker." },
  { name: "Rajesh Naik", branch: "Main showroom", stars: 3, text: "Bought tiles and bathroom fittings for a rental project. Selection is good, but billing was slow and I had to visit twice to collect one item that was not ready. Prices are fair for the quality." },
  { name: "Kavya Joshi", branch: "Asian Paints Colourideas", stars: 3, text: "Nice paint studio with plenty of shade cards and a helpful colour person. My second visit felt rushed because of the crowd, and the texture sample I asked for never came in. Basic paints were available immediately." },
  { name: "Manjunath Gowda", branch: "Main showroom", stars: 3, text: "Good variety of tiles from Kajaria and others. The showroom is well stocked, but delivery coordination could be better — I had to call a few times to confirm the slot. The products themselves were fine." },
  { name: "Pooja Desai", branch: "Sleek Studio", stars: 3, text: "Decent kitchen options and the layout ideas were useful. I found the consultation a bit hurried and the quote took several days. Once finalised, the materials were good quality." },
  { name: "Naveen B", branch: "Krishna Palace branch", stars: 3, text: "Water tank and pipe fittings were available at a fair price. Staff knew the products, though the branch was crowded and I waited around twenty minutes. Keep your list ready to save time." },
  { name: "Suresh Babu", branch: "Main showroom", stars: 3, text: "Visited for door hardware. The range of handles and mortise locks is genuinely good. One lock I chose was not in stock and took time to arrive, so call ahead if you need something specific." },
  { name: "Rekha Patil", branch: "Main showroom", stars: 3, text: "Reasonable prices and a wide tile collection. I had to follow up more than once about a damaged piece in my delivery, but they did replace it eventually. Mixed experience, fair outcome." },
  { name: "Vinayak Bhat", branch: "Sleek Studio", stars: 3, text: "Good display of modular kitchen finishes and the staff know their products. The design was nice but needed a couple of corrections before it matched my measurements. Allow extra time for the process." },
  { name: "Shalini Rao", branch: "Asian Paints Colourideas", stars: 3, text: "Helpful for choosing an interior emulsion and the shade matching was accurate. It gets busy in the evenings and billing was slow. Visit in the afternoon if you want unhurried advice." },
  { name: "Girish Kulkarni", branch: "Krishna Palace branch", stars: 3, text: "Picked up tanks and plumbing fittings for a farmhouse project. Pricing was competitive and stock was mostly available. Delivery took a day more than promised, so plan ahead if your site work is time-bound." }
];

/* ---------- Milestones / awards (seen in #milestones) ---------- */
const AWARDS = [
  {
    year: 2020,
    kicker: "Retail excellence",
    title: "Emerging Retailer of the Year",
    issuer: "Hosapete Chamber of Commerce & Industry",
    desc: "Honoured for steady growth, transparent dealings and a product mix that grew with Hosapete — from a single hardware counter to a complete tile, bath and kitchen destination."
  },
  {
    year: 2021,
    kicker: "Tiles & surfaces",
    title: "Best Tile & Surface Showroom",
    issuer: "Deccan Retail Excellence Forum",
    desc: "Awarded for the depth of our tile library and the way our team helps customers compare formats, finishes and slip ratings before they buy."
  },
  {
    year: 2022,
    kicker: "Customer trust",
    title: "Customer Trust Award",
    issuer: "Vijayanagara District Trade Awards",
    desc: "Voted by customers for straight answers, fair pricing and dependable after-sales support — the values our family has kept since 1983."
  },
  {
    year: 2023,
    kicker: "Kitchens & storage",
    title: "Excellence in Modular Kitchen Retail",
    issuer: "Karnataka Home & Interiors Council",
    desc: "Recognised for Sleek Studio's practical kitchen planning, honest material guidance and a finish library that lets customers see the whole kitchen before committing."
  },
  {
    year: 2024,
    kicker: "Plumbing & sanitaryware",
    title: "Plumbing & Sanitaryware Partner of the Year",
    issuer: "Builders' Association of India, Ballari Centre",
    desc: "Awarded for reliable supply of pipes, tanks and sanitaryware to builders and contractors across Hosapete and the wider Vijayanagara district."
  },
  {
    year: 2025,
    kicker: "Retail experience",
    title: "Retail Experience of the Year",
    issuer: "South India Kitchen & Bath Forum",
    desc: "For bringing tiles, bath, kitchens, paints, plumbing and door hardware together under one roof — and making a multi-range purchase feel simple."
  }
];

// Simple line-art marks for each award medallion (drawn in a 200 × 200 viewBox).
const AWARD_ICONS = [
  "M100 70l9.5 19.5 21.5 3-15.6 15.1 3.8 21.4L100 118.9 80.8 129l3.8-21.4L69 92.5l21.5-3z",
  "M75 78h50v44H75zM100 78v44M75 100h50M88 88h6M106 112h6",
  "M100 70l25 9.5v19.5c0 15-10.5 24.5-25 30-14.5-5.5-25-15-25-30V79.5zM89 100l8 8 15-16",
  "M78 76h44v46H78zM78 96h44M100 76v46M86 105h8M106 105h8",
  "M100 70c11 14 21 24 21 35a21 21 0 0 1-42 0c0-11 10-21 21-35zM91 106a9 9 0 0 0 9 10",
  "M72 88l8-15h40l8 15zM80 88v32h40V88M92 120V99h16v21"
];
