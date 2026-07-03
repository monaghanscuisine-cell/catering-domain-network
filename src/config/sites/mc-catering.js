// Brand hub site — the canonical MC Catering / Monaghan's Cuisine home.
export default {
  siteId: "mc-catering",
  domain: "mccateringca.com",
  concept: "brand",
  theme: "theme-mc",
  themeColor: "#173327",
  heroVariant: "split",
  brand: {
    mark: "MC",
    name: "MC Catering",
    small: "Monaghan's Cuisine",
    isHub: true,
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "MC Catering | Wedding & Event Catering in Redding, CA",
    description:
      "MC Catering by Monaghan's Cuisine caters weddings, private parties, and corporate events across Redding, Shasta County, and Northern California. Buffets, stations, taco bars, BBQ, and churrasco — staffed, seasonal, and quoted personally.",
    keywords: [
      "catering Redding CA",
      "wedding catering Redding",
      "event catering Shasta County",
      "corporate catering Redding",
      "MC Catering",
      "Monaghan's Cuisine",
    ],
    cuisines: ["Californian", "Barbecue", "Tacos", "Brazilian churrasco"],
    serviceTypes: [
      "Wedding catering",
      "Corporate event catering",
      "Private party catering",
      "Buffet and station catering",
    ],
    areaServed: ["Redding, CA", "Shasta County, CA", "Chico, CA", "Northern California"],
  },
  hero: {
    overline: "Redding · Shasta County · Northern California",
    heading: "Catering that shows up polished and leaves people talking.",
    sub: "From wedding buffets to smoked tri-tip and fire-grilled churrasco, MC Catering builds seasonal menus around your event — staffed, organized, and quoted personally by the kitchen.",
    primaryCta: { label: "Check Your Date", to: "/menu-builder" },
    secondaryCta: { label: "See How We Serve", href: "#services" },
    badges: ["Weddings & receptions", "Corporate & community", "Staffed buffets & stations"],
    images: [
      { src: "/images/social/08_spread-with-flowers.jpg", alt: "MC Catering buffet spread styled with fresh flowers" },
      { src: "/images/social/30_dessert-spread-vertical.jpg", alt: "Dessert spread at a catered event" },
    ],
    planCard: {
      label: "Plan the flow",
      heading: "Cocktail hour, dinner service, toast, late-night bites.",
      points: ["Date check first", "Menu built around you", "Staffing included"],
    },
  },
  intro: {
    overline: "Monaghan's Cuisine",
    heading: "One kitchen behind every kind of celebration.",
    body: "MC Catering is the home base for a family of North State event menus — wedding dinners, taco bars, Santa Maria-style BBQ, Brazilian churrasco, and mobile drink service. Whatever the occasion, the food is cooked close to the event and served by people who care that it lands.",
  },
  services: [
    {
      icon: "heart",
      title: "Weddings & Receptions",
      body: "Buffets, stations, and family-style dinners with a timeline the venue will thank you for. Tastings and menu cards included.",
    },
    {
      icon: "users",
      title: "Corporate & Community",
      body: "Staff lunches, appreciation days, fundraisers, and holiday parties — efficient lines, generous portions, tidy teardown.",
    },
    {
      icon: "flame",
      title: "Live-Fire Menus",
      body: "On-site grilling, smoked tri-tip, and chef-attended churrasco carving when you want dinner to be the entertainment.",
    },
  ],
  feature: {
    overline: "How we work",
    heading: "Real menus, real staffing, real answers.",
    body: "No auto-quotes and no mystery fees. Tell us the event, and the kitchen replies with a menu and a number we can stand behind.",
    bullets: [
      "Every quote reviewed personally before it's sent.",
      "Seasonal Northern California ingredients, cooked for the crowd you actually have.",
      "One team from load-in to last plate — you host, we run the line.",
    ],
    images: [
      { src: "/images/social/09_buffet-spread-menu-edge.jpg", alt: "Buffet spread with printed menu cards" },
      { src: "/images/social/10_brand-menu-sauce-board.jpg", alt: "Sauce board and menu styling at a catered event" },
    ],
  },
  gallery: [
    { src: "/images/social/04_event-floral-service.jpg", alt: "Outdoor catering service with floral styling", caption: "Garden reception service" },
    { src: "/images/social/16_outdoor-staff-spread.jpg", alt: "Catering staff at an outdoor event spread", caption: "Staffed outdoor buffet" },
    { src: "/images/social/22_slider-abundance.jpg", alt: "Boards stacked with sliders", caption: "Cocktail-hour boards" },
    { src: "/images/social/31_strawberry-cup-close.jpg", alt: "Strawberry dessert cups close-up", caption: "Sweet finishes" },
    { src: "/images/social/27_event-line-wide.jpg", alt: "Wide view of an event service line", caption: "Service line, mid-event" },
    { src: "/images/social/12_smoke-service-prep.jpg", alt: "Grill smoke rising during event prep", caption: "Cooked on site" },
  ],
  areaRail: ["Redding weddings", "Shasta County events", "Chico celebrations", "Corporate catering"],
  serviceAreas: [
    "Redding",
    "Shasta County",
    "Anderson",
    "Palo Cedro",
    "Cottonwood",
    "Shasta Lake",
    "Red Bluff",
    "Chico",
    "Northern California",
  ],
  eventTypes: [
    "Wedding reception",
    "Rehearsal dinner",
    "Corporate event",
    "Private party",
    "Fundraiser or community event",
    "Celebration of life",
  ],
  faqs: [
    {
      q: "What areas does MC Catering serve?",
      a: "We're based in Redding and cater throughout Shasta County, Anderson, Palo Cedro, Cottonwood, Red Bluff, Chico, and the greater Northern California area. For events beyond that range, ask — we travel for the right event.",
    },
    {
      q: "How far in advance should I book event catering?",
      a: "Wedding dates in peak season (May through October) are best reserved four to eight months out. Corporate events and private parties can often be arranged within a few weeks. A date check costs nothing — start there.",
    },
    {
      q: "Do you handle staffing, setup, and cleanup?",
      a: "Yes. Full-service menus include the service team, buffet or station setup, and a clean teardown. Drop-off catering is available when you just need great food delivered hot and on time.",
    },
    {
      q: "Can you build a custom menu for my event?",
      a: "That's the whole point. Use the menu builder to sketch a starting point, and the kitchen will shape it around your guest count, venue, dietary needs, and budget before anything is final.",
    },
  ],
  ctaBand: {
    overline: "Next step",
    heading: "Tell us the date. We'll take it from there.",
    button: "Start Your Quote",
  },
  quoteForm: {
    heading: "Request a quote",
    sub: "Share the basics and the kitchen will reply personally — usually within one to two business days.",
    submitLabel: "Send Quote Request",
  },
  builderId: "general",
  builderOverrides: { areaDefault: "Redding" },
  builderMeta: {
    title: "Catering Quote Builder",
    description:
      "Build a starting menu for your Redding or Shasta County event — service style, mains, sides, and drinks — and send it to MC Catering for a personal quote.",
  },
};
