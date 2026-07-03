// Mobile bar builder — service packages only. Copy stays California ABC-aware:
// we sell bartending and beverage service, never alcohol itself.
export default {
  id: "mobile-bar",
  name: "Mobile Bar Builder",
  heading: "Build your bar service, glass by glass.",
  intro:
    "Pick a service package, drink stations, and toast moments. We handle setup, batching, service, and teardown. Alcohol is arranged to comply with California ABC rules — typically host-provided with our team pouring — and we walk you through exactly how that works.",
  guestDefault: 90,
  estimateMode: "starting",
  estimateDisclaimer:
    "Service-only planning estimate. Alcohol itself is not included or sold — we confirm the compliant sourcing plan for your venue during the quote.",
  packages: [
    {
      id: "wedding-bar",
      name: "Wedding Bar Package",
      price: 14,
      minimum: 50,
      note: "Cocktail hour through last call: bar setup, batched signature drinks, professional service, and a clean close.",
    },
    {
      id: "cocktail-hour",
      name: "Cocktail Hour Service",
      price: 10,
      minimum: 30,
      note: "A focused one-to-two-hour pour window for ceremonies, showers, and corporate mixers.",
    },
    {
      id: "full-evening",
      name: "Full Evening Bar + Toast",
      price: 18,
      minimum: 50,
      note: "Our longest service window, plus a coordinated champagne toast timed to your speeches.",
    },
    {
      id: "zero-proof",
      name: "Mocktail & Agua Fresca Bar",
      price: 8,
      minimum: 25,
      note: "A zero-proof station that feels just as considered — great for daytime events, schools, and dry venues.",
    },
  ],
  sections: [
    {
      id: "signature",
      title: "Signature Stations",
      limit: 3,
      items: [
        "Margarita batching",
        "Paloma station",
        "Agua fresca bar",
        "Signature mocktails",
        "Spicy-rim station",
        "Seasonal citrus spritzes",
      ],
    },
    {
      id: "toast",
      title: "Toast & Table Service",
      limit: 2,
      items: [
        "Champagne toast service",
        "Beer and wine service",
        "Table-side wine pours at dinner",
        "Coffee and tea close-out",
      ],
    },
    {
      id: "setup",
      title: "Setup & Extras",
      limit: 3,
      items: [
        "Rustic mobile bar unit",
        "Glassware upgrade",
        "Ice and garnish program",
        "Custom menu signage",
        "Water and hydration station",
      ],
    },
  ],
  addOnPrice: 0,
  dietaryOptions: [
    "Zero-proof options for all drinks",
    "Sugar-free options",
    "Allergy-aware garnishes",
  ],
  notesPlaceholder: "Wedding at a barn venue near Palo Cedro, 120 guests, bar open 5–10pm.",
  defaults: {
    packageId: "wedding-bar",
    eventType: "Wedding reception",
    selected: {
      signature: ["Margarita batching"],
      toast: ["Champagne toast service"],
      setup: ["Rustic mobile bar unit"],
    },
    dietary: ["Zero-proof options for all drinks"],
  },
  submitLabel: "Reserve My Bar Date",
};
