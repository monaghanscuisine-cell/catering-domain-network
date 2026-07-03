// Redding wedding vertical — sage/gold, venue- and timeline-forward.
export default {
  siteId: "redding-wedding",
  domain: "reddingweddingcatering.com",
  concept: "wedding",
  theme: "theme-redding-wedding",
  themeColor: "#5c6b4f",
  heroVariant: "split-reverse",
  brand: {
    mark: "RW",
    name: "Redding Wedding Catering",
    small: "Weddings · Redding, CA",
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "Wedding Catering in Redding, CA | Redding Wedding Catering",
    description:
      "Wedding catering in Redding, CA — reception dinners, cocktail hours, and late-night bites for river-view, ranch, and garden venues across Shasta County. Local kitchen, staffed service, personal quotes.",
    keywords: [
      "wedding catering Redding",
      "Redding wedding caterers",
      "wedding caterer Redding CA",
      "Shasta County wedding catering",
      "reception catering Redding",
      "rehearsal dinner Redding",
    ],
    cuisines: ["Californian", "Seasonal"],
    serviceTypes: [
      "Wedding reception catering",
      "Rehearsal dinner catering",
      "Cocktail hour catering",
      "Late-night wedding bites",
    ],
    areaServed: ["Redding, CA", "Palo Cedro, CA", "Anderson, CA", "Shasta County, CA"],
  },
  hero: {
    overline: "Marrying in Redding or Shasta County?",
    heading: "A wedding dinner as good as the view you booked.",
    sub: "River bends, oak ranches, mountain light — Redding venues bring the scenery. We bring a reception dinner that keeps pace with it, served warm and on time by a local team.",
    primaryCta: { label: "Check Your Wedding Date", to: "/menu-builder" },
    secondaryCta: { label: "See Dinner Styles", href: "#packages" },
    badges: ["Local Shasta County team", "Heat-tested summer service", "Tastings offered"],
    images: [
      { src: "/images/social/28_guests-at-catering-table.jpg", alt: "Wedding guests gathered around the dinner table" },
      { src: "/images/social/31_strawberry-cup-close.jpg", alt: "Strawberry dessert cups at a wedding" },
    ],
    planCard: {
      label: "Your evening, timed",
      heading: "Ceremony 5:00 · Cocktails 5:30 · Dinner 6:30 · Toast 7:15",
      points: ["Timeline built with your venue", "Staff arrive hours early", "Dinner lands hot, on cue"],
    },
  },
  intro: {
    overline: "Built for Redding weddings",
    heading: "We know what a 102° July reception requires.",
    body: "Redding weddings are beautiful and unforgiving: summer heat, outdoor venues, long golden hours. We plan cold chains, shade, and service timing around all of it — so the strawberry salad is still crisp at seven and nobody's tri-tip sat in the sun.",
  },
  services: [
    {
      icon: "sparkles",
      title: "Cocktail Hour & Appetizers",
      body: "Passed bites and boards that carry the room from ceremony to dinner while the light does its thing over the river.",
    },
    {
      icon: "heart",
      title: "Reception Dinners",
      body: "Buffet, stations, or family-style. Smoked tri-tip, herb-roasted chicken, and seasonal sides that hold up outdoors.",
    },
    {
      icon: "glass",
      title: "Toast & Bar Add-Ons",
      body: "Champagne toast service, beer and wine, batched margaritas — coordinated with your speeches, not against them.",
    },
  ],
  feature: {
    overline: "The local advantage",
    heading: "Your caterer should not be driving up from Sacramento.",
    body: "We're based in Redding. That means real venue walk-throughs, no travel surcharges inside Shasta County, and a team that has served in this heat, at these venues, many times.",
    bullets: [
      "Venue walk-through before the wedding, not a phone guess.",
      "Written timeline shared with your planner, venue, and DJ.",
      "Dietary needs handled with labeled dishes and dedicated plates.",
    ],
    images: [
      { src: "/images/social/05_flowers-and-grill-team.jpg", alt: "Wedding florals beside the catering team" },
      { src: "/images/social/30_dessert-spread-vertical.jpg", alt: "Vertical dessert spread at a reception" },
    ],
  },
  gallery: [
    { src: "/images/social/08_spread-with-flowers.jpg", alt: "Buffet spread with wedding flowers", caption: "The dinner table" },
    { src: "/images/social/09_buffet-spread-menu-edge.jpg", alt: "Buffet line with printed menus", caption: "Menus at the line" },
    { src: "/images/social/27_event-line-wide.jpg", alt: "Wide shot of reception dinner service", caption: "Service in motion" },
    { src: "/images/social/22_slider-abundance.jpg", alt: "Slider boards for cocktail hour", caption: "Cocktail-hour boards" },
    { src: "/images/social/32_chocolate-strawberries-close.jpg", alt: "Chocolate-dipped strawberries", caption: "After dinner" },
    { src: "/images/social/16_outdoor-staff-spread.jpg", alt: "Outdoor staffed wedding buffet", caption: "Evening service" },
  ],
  areaRail: ["Redding venues", "Palo Cedro ranches", "Anderson river sites", "Shasta Lake views"],
  serviceAreas: ["Redding", "Palo Cedro", "Anderson", "Cottonwood", "Shasta Lake", "Millville", "Shasta County"],
  eventTypes: [
    "Wedding reception",
    "Rehearsal dinner",
    "Welcome party",
    "Engagement party",
    "Vow renewal",
  ],
  faqs: [
    {
      q: "What does wedding catering cost in Redding?",
      a: "Most Redding receptions run $34 to $46 per guest depending on service style, plus optional bar add-ons. Use the menu builder for a planning starting point — final quotes come after we talk through your venue and timeline.",
    },
    {
      q: "Can you serve outdoor weddings in summer heat?",
      a: "Yes — it's our home season. We plan refrigeration, shaded service, and later dinner timing for July and August weddings so food quality never depends on the weather cooperating.",
    },
    {
      q: "Do you travel to venues outside Redding?",
      a: "We serve all of Shasta County — Palo Cedro, Anderson, Cottonwood, Shasta Lake — with no travel surcharge, and we regularly reach Red Bluff, Weaverville, and beyond for the right date.",
    },
    {
      q: "When should we book?",
      a: "Peak Redding dates (May, June, September, October) are usually reserved four to eight months ahead. If your date is closer than that, still ask — calendars shift.",
    },
  ],
  ctaBand: {
    overline: "First things first",
    heading: "Find out if your date is open.",
    button: "Check Your Wedding Date",
  },
  quoteForm: {
    heading: "Check your date",
    sub: "Date, venue, guest count — we'll confirm availability and follow up with menu directions.",
    submitLabel: "Check Availability",
  },
  builderId: "wedding",
  builderOverrides: {
    areaDefault: "Redding",
    defaults: {
      packageId: "family-style",
    },
  },
  builderMeta: {
    title: "Redding Wedding Menu Builder",
    description:
      "Plan your Redding wedding reception menu — appetizers, dinner mains, sweets, and toast service — and send it with your date for availability and a quote.",
  },
};
