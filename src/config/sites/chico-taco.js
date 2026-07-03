// Chico taco vertical — bright, playful, taco-bar-first.
export default {
  siteId: "chico-taco",
  domain: "chicotacocatering.com",
  concept: "taco",
  theme: "theme-chico-taco",
  themeColor: "#c8341f",
  heroVariant: "colorblock",
  brand: {
    mark: "CT",
    name: "Chico Taco Catering",
    small: "Taco bars · Chico, CA",
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "Taco Bar Catering in Chico, CA | Chico Taco Catering",
    description:
      "Taco catering in Chico, CA — build-your-own taco bars for graduations, weddings, campus events, and backyard parties. Fresh proteins, a loaded salsa bar, and staffed service. Get a taco bar quote for your Chico event.",
    keywords: [
      "taco catering Chico",
      "taco bar catering Chico CA",
      "taco bar Chico",
      "graduation taco catering Chico",
      "wedding taco bar Chico",
      "taco cart Chico",
    ],
    cuisines: ["Tacos", "Mexican"],
    serviceTypes: [
      "Taco bar catering",
      "Graduation party taco catering",
      "Wedding taco bar",
      "Late-night taco service",
    ],
    areaServed: ["Chico, CA", "Durham, CA", "Oroville, CA", "Butte County, CA"],
  },
  hero: {
    overline: "Chico's build-your-own taco bar",
    heading: "Tacos for the whole crew — hot, fresh, and staffed.",
    sub: "Three proteins, a loaded salsa bar, warm tortillas, and a line that keeps moving. Grad parties, weddings, tailgates, and every Chico backyard in between.",
    primaryCta: { label: "Build Your Taco Bar", to: "/menu-builder" },
    secondaryCta: { label: "Peek the Salsa Bar", href: "#packages" },
    badges: ["Fresh-made salsas", "Veggie options that slap", "Lines that move"],
    images: [
      { src: "/images/social/17_taco-cones-service.jpg", alt: "Taco cones being served at a Chico event" },
      { src: "/images/taco-product.png", alt: "Styled tacos with fresh toppings" },
    ],
  },
  intro: {
    overline: "Why taco bars win",
    heading: "Everyone builds their own. Everyone's happy.",
    body: "Picky eaters, big appetites, vegetarians, kids — a taco bar feeds them all without a single compromise. We show up with proteins cooked close to service, a salsa bar that earns its own line, and staff who keep it stocked to the last guest.",
  },
  services: [
    {
      icon: "party",
      title: "Grad & Campus Events",
      body: "Chico State celebrations are our home turf. Taco buffets sized for hungry crowds, priced for real budgets.",
    },
    {
      icon: "heart",
      title: "Wedding Taco Bars",
      body: "A reception dinner people actually line up for — plus late-night rounds when the dance floor needs fuel.",
    },
    {
      icon: "sun",
      title: "Backyard & Block Parties",
      body: "Birthdays, reunions, team parties. We bring the whole setup; you bring the people.",
    },
  ],
  feature: {
    overline: "The spread",
    heading: "The salsa bar is not a garnish. It's the main event.",
    body: "Roja, verde, pineapple habanero, charred corn pico, crema, guac — built fresh, labeled clearly, and refilled all night.",
    bullets: [
      "Up to three proteins, including smoked tri-tip and crispy cauliflower tinga.",
      "Warm tortillas and chips replenished through service.",
      "Add margarita batching or an agua fresca bar in one click.",
    ],
    images: [
      { src: "/images/social/03_fries-service-detail.jpg", alt: "Fresh sides in the service line" },
      { src: "/images/social/12_smoke-service-prep.jpg", alt: "Smoke rising from on-site cooking" },
    ],
  },
  gallery: [
    { src: "/images/social/19_solar-canopy-prep.jpg", alt: "Canopy prep station at an outdoor event", caption: "Setup, sorted" },
    { src: "/images/social/24_sandwich-assembly-close.jpg", alt: "Hands assembling food close-up", caption: "Built to order" },
    { src: "/images/social/26_assembly-team-smoke.jpg", alt: "Team assembling plates with grill smoke behind", caption: "The team" },
    { src: "/images/social/14_service-line-fries.jpg", alt: "Service line moving during an event", caption: "Keep it moving" },
    { src: "/images/social/29_guests-and-slider-board.jpg", alt: "Guests serving themselves from a board", caption: "Help yourself" },
    { src: "/images/social/06_fries-trays-service.jpg", alt: "Trays of hot food heading to the line", caption: "Hot and ready" },
  ],
  areaRail: ["Chico backyards", "Campus events", "Durham venues", "Oroville parties"],
  serviceAreas: ["Chico", "Durham", "Oroville", "Paradise", "Butte County", "Corning"],
  eventTypes: [
    "Graduation party",
    "Wedding reception",
    "Birthday party",
    "Corporate event",
    "Tailgate or watch party",
    "Family reunion",
  ],
  faqs: [
    {
      q: "How much does taco catering cost in Chico?",
      a: "Taco buffets start around $18 to $28 per guest depending on the package and protein picks, with typical minimums of 35 to 45 guests. Build your bar in the menu builder to see a planning estimate before you send it.",
    },
    {
      q: "Do you have vegetarian and vegan taco options?",
      a: "Yes — roasted mushroom and poblano and crispy cauliflower tinga hold their own next to the carne asada, and most salsas and sides are naturally vegetarian. Tell us who you're feeding and we'll balance the bar.",
    },
    {
      q: "Can you handle a graduation party and a wedding in the same weekend?",
      a: "That's a normal May weekend for us. Book early for graduation season — those dates go first — and we'll confirm your service window when we hold the date.",
    },
    {
      q: "Do you serve late-night tacos at weddings?",
      a: "Gladly. The Late-Night Taco Service package is built exactly for that — a focused station that lands 60 to 90 minutes before send-off, when everyone is suddenly hungry again.",
    },
  ],
  ctaBand: {
    overline: "Dinner, solved",
    heading: "Build the taco bar. We'll bring it to Chico.",
    button: "Build Your Taco Bar",
  },
  quoteForm: {
    heading: "Get a taco bar quote",
    sub: "Headcount, date, and location — that's all we need to start. Salsa opinions welcome.",
    submitLabel: "Send Taco Quote Request",
  },
  builderId: "taco-bar",
  builderOverrides: {
    areaDefault: "Chico",
    defaults: {
      packageId: "corporate",
      eventType: "Graduation party",
    },
  },
  builderMeta: {
    title: "Chico Taco Bar Builder",
    description:
      "Pick proteins, salsas, and sides for your Chico taco bar, see a planning estimate, and send it for a personal catering quote.",
  },
};
