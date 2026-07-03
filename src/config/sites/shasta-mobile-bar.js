// Mobile bar vertical — dark plum nightlife theme, service-only ABC-aware copy.
export default {
  siteId: "shasta-mobile-bar",
  domain: "shastamobilebar.com",
  concept: "mobile-bar",
  theme: "theme-mobile-bar",
  themeColor: "#241a2b",
  heroVariant: "marquee",
  brand: {
    mark: "MB",
    name: "Shasta Mobile Bar",
    small: "Mobile bartending · Shasta County",
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "Mobile Bar Service in Shasta County & Redding | Shasta Mobile Bar",
    description:
      "Mobile bar and bartending service for Shasta County and Redding weddings, parties, and corporate events. Batched margaritas, champagne toasts, mocktail stations, and professional pours — bar service that travels to your venue.",
    keywords: [
      "mobile bar Shasta County",
      "mobile bartending Redding",
      "wedding bartenders Redding CA",
      "mobile bar service Redding",
      "margarita bar catering Shasta County",
      "mocktail bar Redding",
    ],
    cuisines: ["Beverages", "Cocktail service"],
    serviceTypes: [
      "Mobile bar service",
      "Wedding bartending",
      "Champagne toast service",
      "Mocktail and agua fresca bars",
    ],
    areaServed: ["Shasta County, CA", "Redding, CA", "Anderson, CA", "Palo Cedro, CA"],
  },
  hero: {
    overline: "Shasta County · Redding · wherever the party is",
    heading: "The bar comes to you.",
    sub: "Batched margaritas, a champagne toast timed to the speeches, agua frescas sweating in the summer heat — professional bar service for weddings and events, set up anywhere you can celebrate.",
    primaryCta: { label: "Reserve Your Bar Date", to: "/menu-builder" },
    secondaryCta: { label: "See Bar Packages", href: "#packages" },
    badges: ["Professional bartenders", "Zero-proof done right", "Setup to last call"],
    images: [
      { src: "/images/bar/hero-mobile-bar.svg", alt: "Illustrated mobile bar with cocktails" },
      { src: "/images/bar/champagne-toast.svg", alt: "Illustrated champagne toast" },
      { src: "/images/bar/citrus-station.svg", alt: "Illustrated agua fresca and citrus station" },
    ],
  },
  intro: {
    overline: "More than a table of bottles",
    heading: "A real bar has a rhythm. We bring it.",
    body: "Anyone can set out cups. A mobile bar that works has batching done before doors, a queue that never stacks up, garnishes that survive July, and a toast that hits exactly when the best man stands up. That's the service — drinks, timing, and all the invisible logistics in between.",
  },
  services: [
    {
      icon: "heart",
      title: "Wedding Bar Service",
      body: "Cocktail hour through last call: setup, signature drinks, steady pours, and a coordinated champagne toast.",
    },
    {
      icon: "martini",
      title: "Signature Stations",
      body: "Margarita batching, paloma stations, spicy rims, seasonal spritzes — a short menu done perfectly beats a long one done slow.",
    },
    {
      icon: "sparkles",
      title: "Zero-Proof Bars",
      body: "Mocktails and agua frescas with the same glassware, garnish, and care. Daytime events and dry venues deserve a real bar too.",
    },
  ],
  feature: {
    overline: "The straight answer on alcohol",
    heading: "We pour. Your venue and California law decide the rest.",
    body: "California ABC rules mean private events are usually served from host-provided alcohol — we build the shopping list to the guest count, then handle everything from there. It keeps your event compliant and typically saves you money.",
    bullets: [
      "We size the order so you buy enough — and not three cases too many.",
      "Certified, insured bartenders who check IDs and pace the room.",
      "Full setup and breakdown: bar unit, ice, garnish, glassware options.",
    ],
    images: [
      { src: "/images/bar/champagne-toast.svg", alt: "Illustrated champagne flutes raised in a toast" },
      { src: "/images/bar/citrus-station.svg", alt: "Illustrated citrus drink station with agua frescas" },
    ],
  },
  gallery: [
    { src: "/images/bar/hero-mobile-bar.svg", alt: "Mobile bar illustration with three cocktails", caption: "The traveling bar" },
    { src: "/images/bar/champagne-toast.svg", alt: "Champagne toast illustration", caption: "Toast, timed" },
    { src: "/images/bar/citrus-station.svg", alt: "Agua fresca station illustration", caption: "Summer service" },
    { src: "/images/social/31_strawberry-cup-close.jpg", alt: "Strawberry cups ready for service", caption: "Garnish game" },
    { src: "/images/social/30_dessert-spread-vertical.jpg", alt: "Dessert and refreshment spread", caption: "Sweet pairings" },
    { src: "/images/social/04_event-floral-service.jpg", alt: "Event service with floral styling", caption: "Styled for the day" },
  ],
  areaRail: ["Redding weddings", "Palo Cedro barns", "Anderson venues", "Shasta Lake parties"],
  serviceAreas: ["Redding", "Palo Cedro", "Anderson", "Cottonwood", "Shasta Lake", "Red Bluff", "Shasta County"],
  eventTypes: [
    "Wedding reception",
    "Cocktail hour",
    "Corporate event",
    "Private party",
    "Shower or daytime event",
    "Holiday party",
  ],
  faqs: [
    {
      q: "How does alcohol work at a private event in California?",
      a: "For most private events, California ABC rules mean the host provides the alcohol and we provide everything else — certified bartenders, batching, mixers, ice, garnish, and service. We build you an exact shopping list for your guest count, and we'll flag any venue-specific requirements during the quote.",
    },
    {
      q: "What does mobile bar service cost?",
      a: "Service packages run about $8 to $18 per guest depending on length and format, with minimums of 25 to 50 guests. That covers service, setup, and teardown — alcohol itself isn't included or sold, which usually makes the total cheaper than a venue bar.",
    },
    {
      q: "Can you do a bar without alcohol at all?",
      a: "Happily — the mocktail and agua fresca bar is one of our favorite packages. Same glassware, same garnish standards, and nobody at the baby shower feels shortchanged.",
    },
    {
      q: "Do you pair with food catering?",
      a: "Shasta Mobile Bar is part of the MC Catering family, so bar service pairs seamlessly with taco bars, BBQ, churrasco, or wedding dinners — one team, one timeline, one invoice.",
    },
  ],
  ctaBand: {
    overline: "Raise a glass",
    heading: "Your date, your venue, our bar.",
    button: "Reserve Your Bar Date",
  },
  quoteForm: {
    heading: "Reserve bar service",
    sub: "Date, venue, guest count, and how long the bar should run — we'll reply with a plan and pricing.",
    submitLabel: "Request Bar Quote",
  },
  builderId: "mobile-bar",
  builderOverrides: { areaDefault: "Redding" },
  builderMeta: {
    title: "Mobile Bar Package Builder",
    description:
      "Build your Shasta County mobile bar — service package, signature stations, and toast service — and send it to reserve your date.",
  },
};
