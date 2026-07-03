// Brazilian churrasco builder — picanha, grilled pineapple, chef-attended carving.
export default {
  id: "brazilian",
  name: "Churrasco Menu Builder",
  heading: "Plan a churrasco your guests will talk about.",
  intro:
    "Fire-grilled picanha, caramelized pineapple, and a chef carving at the table's edge. Choose your mains, Brazilian table, and salads — we bring the fire and the service.",
  guestDefault: 65,
  estimateMode: "starting",
  estimateDisclaimer:
    "Planning estimate — churrasco menus are quoted per event once we confirm guest count, venue, and carving service details.",
  packages: [
    {
      id: "churrasco-buffet",
      name: "Churrasco Dinner Buffet",
      price: 36,
      minimum: 35,
      note: "Fire-grilled mains carved to the buffet, garlic rice, feijoada, and bright salads — the full Brazilian table.",
    },
    {
      id: "carving",
      name: "Chef-Attended Carving Experience",
      price: 48,
      minimum: 45,
      note: "Rodizio-inspired service: a chef carves picanha and grilled pineapple in front of your guests, course by course.",
    },
    {
      id: "family-feast",
      name: "Brazilian Family Feast",
      price: 32,
      minimum: 25,
      note: "Platters of grilled meats, rice, beans, and salads served family-style for birthdays, reunions, and backyard dinners.",
    },
    {
      id: "corporate",
      name: "Corporate Churrasco Lunch",
      price: 30,
      minimum: 40,
      note: "A memorable staff lunch with fast, staffed buffet service and food nobody expects from a work event.",
    },
  ],
  sections: [
    {
      id: "fire",
      title: "From the Fire",
      limit: 3,
      items: [
        "Fire-grilled picanha (top sirloin cap)",
        "Caramelized grilled pineapple",
        "Garlic herb chicken thighs",
        "Grilled linguiça sausage",
        "Grilled seasonal vegetables",
        "Herb-marinated portobello",
      ],
    },
    {
      id: "table",
      title: "The Brazilian Table",
      limit: 3,
      items: [
        "Garlic white rice",
        "Black bean feijoada",
        "Pão de queijo (cheese bread)",
        "Roasted seasonal vegetables",
        "Farofa crumble",
      ],
    },
    {
      id: "salads",
      title: "Salads & Sauces",
      limit: 3,
      items: [
        "Chimichurri",
        "Brazilian vinaigrette (vinagrete)",
        "Strawberry greens salad",
        "Herbed potato salad",
        "Arugula and fennel salad",
        "Tomato and onion salad",
      ],
    },
    {
      id: "service",
      title: "Service Style",
      limit: 2,
      items: [
        "Chef-attended carving station",
        "Staffed buffet",
        "Family-style platters",
        "Strawberry dessert station",
      ],
    },
  ],
  addOnPrice: 0,
  dietaryOptions: [
    "Vegetarian churrasco plates",
    "Gluten-conscious setup",
    "Dairy-free options",
    "Kid-friendly plates",
  ],
  notesPlaceholder: "Anniversary dinner for 60, outdoor patio, would love the carving station near the tables.",
  defaults: {
    packageId: "carving",
    eventType: "Private celebration",
    selected: {
      fire: ["Fire-grilled picanha (top sirloin cap)", "Caramelized grilled pineapple"],
      table: ["Garlic white rice", "Black bean feijoada", "Pão de queijo (cheese bread)"],
      salads: ["Chimichurri", "Brazilian vinaigrette (vinagrete)"],
      service: ["Chef-attended carving station"],
    },
    dietary: [],
  },
  submitLabel: "Request My Churrasco Quote",
};
