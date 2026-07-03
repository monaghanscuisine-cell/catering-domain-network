// Chico wedding vertical — editorial, calm, planner-friendly.
export default {
  siteId: "chico-wedding",
  domain: "chicoweddingcatering.com",
  concept: "wedding",
  theme: "theme-chico-wedding",
  themeColor: "#a3565e",
  heroVariant: "centered",
  brand: {
    mark: "CW",
    name: "Chico Wedding Catering",
    small: "Weddings · Chico, CA",
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "Wedding Catering in Chico, CA | Chico Wedding Catering",
    description:
      "Wedding catering in Chico, CA — reception buffets, family-style dinners, passed appetizers, and late-night bites for Bidwell Park, barn, and garden venues. Personal tastings and quotes from a North State wedding kitchen.",
    keywords: [
      "wedding catering Chico",
      "Chico wedding caterers",
      "wedding caterer Chico CA",
      "reception catering Chico",
      "rehearsal dinner Chico",
      "buffet wedding catering Chico",
    ],
    cuisines: ["Californian", "Seasonal"],
    serviceTypes: [
      "Wedding reception catering",
      "Rehearsal dinner catering",
      "Cocktail hour appetizers",
      "Late-night wedding bites",
    ],
    areaServed: ["Chico, CA", "Durham, CA", "Forest Ranch, CA", "Butte County, CA"],
  },
  hero: {
    overline: "For couples marrying in Chico & Butte County",
    heading: "Your wedding dinner, handled like it matters.",
    sub: "Reception buffets, family-style dinners, and cocktail hours built around your timeline and your venue — so the food is one thing you never worry about.",
    primaryCta: { label: "Build Your Wedding Menu", to: "/menu-builder" },
    secondaryCta: { label: "See Reception Styles", href: "#packages" },
    badges: ["Tastings available", "Timeline-aware service", "Dietary needs covered"],
    images: [
      { src: "/images/social/21_floral-spread-vertical.jpg", alt: "Wedding catering spread styled with garden flowers" },
      { src: "/images/social/04_event-floral-service.jpg", alt: "Outdoor wedding catering service with floral styling" },
    ],
  },
  intro: {
    overline: "Calm is the menu",
    heading: "We plan around the day you're actually having.",
    body: "Ceremony at five, golden-hour photos, dinner before the toasts — Chico weddings run on timing. We build the service plan with your venue and planner, staff it properly, and keep dinner warm, generous, and on schedule.",
  },
  services: [
    {
      icon: "sparkles",
      title: "Cocktail Hour",
      body: "Passed appetizers and grazing boards that hold the room while you're off taking photos in the orchard light.",
    },
    {
      icon: "heart",
      title: "Reception Dinner",
      body: "Buffet, stations, or family-style — matched to your guest count, venue layout, and the mood you want at the tables.",
    },
    {
      icon: "moon",
      title: "Late-Night Bites",
      body: "A second wind for the dance floor: taco stations, slider boards, or sweets timed to the last hour.",
    },
  ],
  feature: {
    overline: "Venue-fluent",
    heading: "Bidwell mansion lawns, barn venues, backyard oaks — we've served them.",
    body: "Every Chico venue has quirks: power, shade, load-in paths, curfews. We scout yours before the day so service looks effortless when it counts.",
    bullets: [
      "Menu tastings so you choose with your eyes and your fork.",
      "A written service timeline shared with your planner and venue.",
      "Vegetarian, vegan, and gluten-conscious guests fed as well as everyone else.",
    ],
    images: [
      { src: "/images/social/08_spread-with-flowers.jpg", alt: "Wedding buffet spread with fresh flowers" },
      { src: "/images/social/32_chocolate-strawberries-close.jpg", alt: "Chocolate-dipped strawberries at a wedding dessert table" },
    ],
  },
  gallery: [
    { src: "/images/social/30_dessert-spread-vertical.jpg", alt: "Wedding dessert spread", caption: "The sweet table" },
    { src: "/images/social/31_strawberry-cup-close.jpg", alt: "Strawberry dessert cups", caption: "Little luxuries" },
    { src: "/images/social/28_guests-at-catering-table.jpg", alt: "Wedding guests at the catering table", caption: "Guests, gathered" },
    { src: "/images/social/09_buffet-spread-menu-edge.jpg", alt: "Reception buffet with menu cards", caption: "Menus on the line" },
    { src: "/images/social/05_flowers-and-grill-team.jpg", alt: "Florals beside the catering team at work", caption: "Behind the scenes" },
    { src: "/images/social/16_outdoor-staff-spread.jpg", alt: "Staffed outdoor wedding buffet", caption: "Golden-hour service" },
  ],
  areaRail: ["Chico venues", "Durham barns", "Forest Ranch views", "Butte County gardens"],
  serviceAreas: ["Chico", "Durham", "Forest Ranch", "Paradise", "Oroville", "Butte County"],
  eventTypes: [
    "Wedding reception",
    "Rehearsal dinner",
    "Welcome party",
    "Engagement party",
    "Elopement dinner",
  ],
  faqs: [
    {
      q: "How much does wedding catering in Chico cost?",
      a: "Most receptions land between $34 and $46 per guest depending on service style and menu, before bar add-ons. The menu builder shows a planning starting point, and we confirm exact pricing after a conversation about your venue and timeline.",
    },
    {
      q: "Do you offer tastings?",
      a: "Yes — once we've sketched your menu, we schedule a tasting so you can finalize dishes with confidence. Couples usually taste two to four months before the wedding.",
    },
    {
      q: "Can you work with our venue and planner?",
      a: "Absolutely. We coordinate directly with your venue on load-in, power, and kitchen access, and share a written service timeline with your planner so dinner lands exactly where the day needs it.",
    },
    {
      q: "What about guests with dietary restrictions?",
      a: "Tell us who needs what and it's handled — labeled dishes, dedicated plates for severe allergies, and vegetarian or vegan mains that feel like a choice, not a consolation.",
    },
  ],
  ctaBand: {
    overline: "Your date won't wait",
    heading: "Check availability for your wedding weekend.",
    button: "Check Our Date",
  },
  quoteForm: {
    heading: "Check your wedding date",
    sub: "Share your date, venue, and guest count — we'll confirm availability and send menu directions to react to.",
    submitLabel: "Check Availability",
  },
  builderId: "wedding",
  builderOverrides: { areaDefault: "Chico" },
  builderMeta: {
    title: "Chico Wedding Menu Builder",
    description:
      "Sketch your Chico wedding reception menu — cocktail hour, dinner service, sweets, and bar — and send it with your date for a personal quote.",
  },
};
