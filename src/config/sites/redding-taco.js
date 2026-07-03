// Redding taco vertical — dark theme, marigold accents, street-food energy.
export default {
  siteId: "redding-taco",
  domain: "reddingtacocatering.com",
  concept: "taco",
  theme: "theme-redding-taco",
  themeColor: "#14212b",
  heroVariant: "collage",
  brand: {
    mark: "RT",
    name: "Redding Taco Catering",
    small: "Taco bars · Redding, CA",
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "Taco Catering in Redding, CA | Redding Taco Catering",
    description:
      "Taco bar catering in Redding, CA for weddings, late-night reception service, company parties, and backyard events across Shasta County. Fresh proteins, loaded salsa bar, staffed lines — get a Redding taco bar quote.",
    keywords: [
      "taco catering Redding",
      "taco bar catering Redding CA",
      "wedding taco bar Redding",
      "late night tacos wedding Redding",
      "taco catering Shasta County",
      "taco bar near me Redding",
    ],
    cuisines: ["Tacos", "Mexican"],
    serviceTypes: [
      "Taco bar catering",
      "Wedding taco catering",
      "Late-night taco service",
      "Corporate taco catering",
    ],
    areaServed: ["Redding, CA", "Anderson, CA", "Shasta Lake, CA", "Shasta County, CA"],
  },
  hero: {
    overline: "Redding · Anderson · Shasta Lake",
    heading: "The taco bar Redding lines up for.",
    sub: "Citrus carne asada, al pastor with pineapple, salsas made the same day — served hot off the line at weddings, work parties, and backyards across Shasta County.",
    primaryCta: { label: "Get a Taco Bar Quote", to: "/menu-builder" },
    secondaryCta: { label: "See the Proteins", href: "#packages" },
    badges: ["Same-day salsas", "Late-night wedding service", "Staffed & stocked"],
    images: [
      { src: "/images/taco-social.png", alt: "Styled taco spread with toppings" },
      { src: "/images/social/12_smoke-service-prep.jpg", alt: "Smoke rising from the grill during prep" },
      { src: "/images/social/15_smoke-and-prep-table.jpg", alt: "Prep table and smoke at an outdoor event" },
    ],
  },
  intro: {
    overline: "Street-food serious",
    heading: "Cooked close to service. Never from a warming tray of regret.",
    body: "The difference between fine tacos and great ones is minutes. We finish proteins on site or right before the line opens, keep tortillas warm, and treat the salsa bar like the headliner it is.",
  },
  services: [
    {
      icon: "heart",
      title: "Wedding Taco Bars",
      body: "Reception dinner or the famous 9pm second dinner — Redding couples book both. Your dance floor will thank you.",
    },
    {
      icon: "users",
      title: "Company Parties",
      body: "Team lunches and appreciation days with a line that feeds fifty in twenty minutes. Bring appetites.",
    },
    {
      icon: "sun",
      title: "Backyards & Big Days",
      body: "Birthdays, quinceañeras, reunions, river days. If it has a headcount, it can have a taco bar.",
    },
  ],
  feature: {
    overline: "Off the fire",
    heading: "Watch it cooked. That's the point.",
    body: "The smoke, the sizzle, the carve — on-site cooking isn't a gimmick, it's why the food tastes like something. Where venues allow open flame, we bring the fire to you.",
    bullets: [
      "Smoked tri-tip taco meat you won't find on other taco bars.",
      "Pineapple habanero and charred corn pico made fresh per event.",
      "Add margarita batching or agua frescas to round out the night.",
    ],
    images: [
      { src: "/images/social/18_cook-portrait-smoke.jpg", alt: "Cook working through grill smoke" },
      { src: "/images/social/20_grill-team-under-canopy.jpg", alt: "Grill team working under a canopy" },
    ],
  },
  gallery: [
    { src: "/images/social/01_buffet-branding-setup.jpg", alt: "Buffet setup before service", caption: "The setup" },
    { src: "/images/social/13_team-fries-prep.jpg", alt: "Team prepping sides", caption: "Prep hours" },
    { src: "/images/social/24_sandwich-assembly-close.jpg", alt: "Close-up of food assembly", caption: "Hands on" },
    { src: "/images/social/26_assembly-team-smoke.jpg", alt: "Assembly line with grill smoke", caption: "Service smoke" },
    { src: "/images/social/19_solar-canopy-prep.jpg", alt: "Canopy prep station outdoors", caption: "Any venue" },
    { src: "/images/social/03_fries-service-detail.jpg", alt: "Detail of sides in the service line", caption: "The details" },
  ],
  areaRail: ["Redding weddings", "Anderson parties", "Shasta Lake events", "Palo Cedro backyards"],
  serviceAreas: ["Redding", "Anderson", "Shasta Lake", "Palo Cedro", "Cottonwood", "Red Bluff", "Shasta County"],
  eventTypes: [
    "Wedding reception",
    "Late-night wedding service",
    "Corporate event",
    "Birthday or quinceañera",
    "Backyard party",
    "Community event",
  ],
  faqs: [
    {
      q: "How much is taco bar catering in Redding?",
      a: "Packages run about $18 to $38 per guest — late-night stations at the low end, the full Premier Wedding Feast at the top. Minimums run 35 to 60 guests by package. The builder shows a live planning estimate as you pick.",
    },
    {
      q: "What proteins can we choose?",
      a: "Citrus carne asada, chile-lime chicken, slow braised carnitas, smoked tri-tip, al pastor with pineapple, plus roasted mushroom-poblano and crispy cauliflower tinga for the plant-based crowd. Most events pick three.",
    },
    {
      q: "Do you do late-night taco service at weddings?",
      a: "It's one of our most-booked packages. The station opens mid-dance-floor — usually 60 to 90 minutes before send-off — and works with venue curfews and quick teardown windows.",
    },
    {
      q: "Can you cook on site at our venue?",
      a: "Wherever open-flame rules allow, yes — and it's better that way. For venues with restrictions we finish everything just off-site and the line still runs hot.",
    },
  ],
  ctaBand: {
    overline: "Feed the party",
    heading: "Get your Redding taco bar quote today.",
    button: "Get a Taco Bar Quote",
  },
  quoteForm: {
    heading: "Start your taco quote",
    sub: "Date, headcount, and where the party is — we'll reply with real numbers.",
    submitLabel: "Send Taco Quote Request",
  },
  builderId: "taco-bar",
  builderOverrides: {
    areaDefault: "Redding",
    defaults: {
      selected: {
        proteins: ["Citrus carne asada", "Al pastor with pineapple"],
        salsas: ["Pineapple habanero salsa", "Charred corn pico", "Guacamole"],
        sides: ["Cilantro-lime rice", "Street corn salad"],
        bar: [],
      },
    },
  },
  builderMeta: {
    title: "Redding Taco Bar Builder",
    description:
      "Build your Redding taco bar — proteins, salsa bar, sides, and drink stations — see a planning estimate, and send it for a personal quote.",
  },
};
