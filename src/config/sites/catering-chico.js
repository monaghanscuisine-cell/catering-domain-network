// Broad Chico catch-all — casual, college-town warm, "catering Chico" intent.
export default {
  siteId: "catering-chico",
  domain: "cateringchico.com",
  concept: "brand",
  theme: "theme-chico",
  themeColor: "#b4552d",
  heroVariant: "banner",
  brand: {
    mark: "CC",
    name: "Catering Chico",
    small: "Chico, CA",
  },
  contact: { email: "monaghanscuisine@gmail.com" },
  seo: {
    title: "Catering Chico | Event Catering in Chico, CA",
    description:
      "Full-service event catering in Chico, CA for weddings, graduations, corporate events, and backyard parties. Staffed buffets, taco bars, and BBQ from a North State kitchen — get a personal quote for your Chico event.",
    keywords: [
      "catering Chico",
      "catering Chico CA",
      "Chico event catering",
      "corporate catering Chico",
      "graduation party catering Chico",
      "buffet catering Chico",
    ],
    cuisines: ["Californian", "Tacos", "Barbecue"],
    serviceTypes: [
      "Event catering",
      "Corporate catering",
      "Graduation party catering",
      "Wedding catering",
    ],
    areaServed: ["Chico, CA", "Durham, CA", "Paradise, CA", "Oroville, CA", "Butte County, CA"],
  },
  hero: {
    overline: "Chico · Durham · Paradise · Butte County",
    heading: "Catering in Chico for the parties people actually remember.",
    sub: "Graduations, weddings, company lunches, backyard blowouts — one local kitchen, staffed service, and menus built for how Chico celebrates.",
    primaryCta: { label: "Get a Chico Quote", to: "/menu-builder" },
    secondaryCta: { label: "Browse Menu Ideas", href: "#packages" },
    badges: ["Grad parties & reunions", "Company events", "Wedding buffets"],
    images: [
      { src: "/images/social/27_event-line-wide.jpg", alt: "Busy catering service line at a Chico-area event" },
    ],
  },
  intro: {
    overline: "Local, staffed, generous",
    heading: "One call covers the food, the line, and the cleanup.",
    body: "Catering Chico is the Butte County front door of MC Catering / Monaghan's Cuisine. We cook for Chico State milestones, almond-country weddings, downtown offices, and every backyard in between — with real staffing so the host gets to enjoy the party too.",
  },
  services: [
    {
      icon: "party",
      title: "Graduations & Milestones",
      body: "May in Chico books fast. Buffets and taco bars sized for hungry families, with lines that move and plenty for seconds.",
    },
    {
      icon: "users",
      title: "Office & Corporate",
      body: "Team lunches, client events, and holiday parties delivered or fully staffed — on schedule, every time.",
    },
    {
      icon: "heart",
      title: "Weddings & Receptions",
      body: "From Bidwell Park ceremonies to barn venues outside town, we handle dinner so the day stays about you two.",
    },
  ],
  feature: {
    overline: "Why hosts call us back",
    heading: "Big-batch cooking that doesn't taste like it.",
    body: "Feeding 150 shouldn't mean steam-table sadness. We cook close to service, season for the crowd, and keep the buffet looking full to the last guest.",
    bullets: [
      "Menus priced per guest with a clear planning starting point.",
      "Staffed buffet lines that keep 100+ guests moving without a wait.",
      "Setup, service, and teardown handled — you keep hosting.",
    ],
    images: [
      { src: "/images/social/23_service-table-sliders.jpg", alt: "Service table stacked with sliders at an event" },
      { src: "/images/social/06_fries-trays-service.jpg", alt: "Trays of sides moving through a service line" },
    ],
  },
  gallery: [
    { src: "/images/social/28_guests-at-catering-table.jpg", alt: "Guests gathered around a catering table", caption: "Guests first" },
    { src: "/images/social/14_service-line-fries.jpg", alt: "Catering service line during an event", caption: "Lines that move" },
    { src: "/images/social/02_sliders-close-up.jpg", alt: "Close-up of catered sliders", caption: "Crowd favorites" },
    { src: "/images/social/29_guests-and-slider-board.jpg", alt: "Guests choosing from a slider board", caption: "Serve-yourself boards" },
    { src: "/images/social/07_fries-team-overhead.jpg", alt: "Overhead view of catering team prepping", caption: "Team at work" },
    { src: "/images/social/11_sliders-and-basil.jpg", alt: "Sliders garnished with fresh basil", caption: "Fresh finishes" },
  ],
  areaRail: ["Chico events", "Durham barns", "Paradise gatherings", "Oroville parties"],
  serviceAreas: ["Chico", "Durham", "Paradise", "Oroville", "Butte County", "Red Bluff", "Corning"],
  eventTypes: [
    "Graduation party",
    "Wedding reception",
    "Corporate event",
    "Private party",
    "Fundraiser or community event",
    "Family reunion",
  ],
  faqs: [
    {
      q: "Do you cater small events in Chico, or only big ones?",
      a: "Most full-service menus start around 20 to 35 guests, and drop-off catering covers smaller gatherings. If you're not sure your headcount fits, ask — there's usually a format that works.",
    },
    {
      q: "How does graduation season booking work?",
      a: "Chico State graduation weekends fill earliest of anything we do. If your date lands in May, reach out one to three months ahead. We'll confirm your window and hold it once the menu is set.",
    },
    {
      q: "Can you serve at parks and outdoor venues around Chico?",
      a: "Yes — we regularly serve at parks, backyards, barns, and venues without kitchens. We bring the equipment, and where open-flame cooking isn't allowed, we cook nearby and hold everything hot.",
    },
    {
      q: "What kinds of menus can you do?",
      a: "Taco bars, staffed BBQ buffets, appetizer parties, family-style dinners, and seasonal Californian spreads. Start the quote with whatever direction sounds right and we'll shape it from there.",
    },
  ],
  ctaBand: {
    overline: "Chico, let's eat",
    heading: "Get a real quote from a real local kitchen.",
    button: "Get a Chico Quote",
  },
  quoteForm: {
    heading: "Plan your Chico event",
    sub: "Tell us the occasion and headcount — we'll reply with menu ideas and honest numbers.",
    submitLabel: "Send My Event Details",
  },
  builderId: "general",
  builderOverrides: {
    areaDefault: "Chico",
    defaults: {
      packageId: "buffet",
      eventType: "Graduation party",
    },
  },
  builderMeta: {
    title: "Chico Event Quote Builder",
    description:
      "Build a starting menu for your Chico event — buffet, taco bar, or BBQ — and send it to a local kitchen for a personal catering quote.",
  },
};
