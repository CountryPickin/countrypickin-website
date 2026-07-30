export const site = {
  brand: {
    name: "CountryPickin",
    tagline: "Where Taste Grows Naturally",
    logo: "/images/logo.png",
  },

  contact: {
    phoneDisplay: "+91 93917 68629",
    phoneWhatsApp: "919391768629",
    instagram: "https://www.instagram.com/countrypickin/",
  },

  location: {
    short: "Pocharam • Ibrahimpatnam",
    description: "Near Pocharam, Ibrahimpatnam, Hyderabad side",
  },

  hero: {
    eyebrow: "FARM FRESH • FARM DIRECT",
    title: "Country food should still taste like country food.",
    description:
      "Free-range Naatukodi and farm-fresh country eggs from CountryPickin. Raised patiently, ordered directly and prepared fresh.",
    image: "/images/hero.jpg",
  },

  products: [
    {
      slug: "naatukodi",
      name: "Fresh Naatukodi Meat",
      shortName: "Naatukodi",
      price: "₹639",
      unit: "/ kg meat",
      image: "/images/naatukodi.jpg",
      description:
        "Country chicken raised in a free-range farm environment with time to grow naturally for traditional texture and taste.",
      features: ["Free-range", "Slow-grown", "Freshly prepared", "Farm direct"],
      whatsapp:
        "Hi CountryPickin! I would like to order Fresh Naatukodi Meat at ₹639/kg. Please confirm today's availability and delivery to my area.",
    },
    {
      slug: "eggs",
      name: "Country Eggs",
      shortName: "Country Eggs",
      price: "₹450",
      unit: "/ tray of 30",
      image: "/images/eggs.jpg",
      description:
        "Farm-fresh country eggs collected and packed for customers who want a direct connection to the farm.",
      features: ["30 eggs", "Farm fresh", "Carefully collected", "Direct order"],
      whatsapp:
        "Hi CountryPickin! I would like to order a tray of 30 Country Eggs at ₹450. Please confirm today's availability and delivery to my area.",
    },
  ],

  gallery: [
    { src: "/images/farm-1.jpg", alt: "CountryPickin farm" },
    { src: "/images/farm-2.jpg", alt: "Free-range birds at CountryPickin" },
    { src: "/images/farm-3.jpg", alt: "CountryPickin farm environment" },
    { src: "/images/preparation.jpg", alt: "Fresh preparation at CountryPickin" },
  ],

  deliveryAreas: [
    "Ibrahimpatnam",
    "Adibatla",
    "Manneguda",
    "Bongloor",
    "Turkayamjal",
    "Yamjal",
    "Injapur",
    "B.N. Reddy Nagar",
    "Vanasthalipuram",
    "LB Nagar",
  ],

  trust: [
    { title: "Free Range", text: "Birds get space to move and forage in a farm environment." },
    { title: "Naturally Fed", text: "A farm-led feeding approach focused on quality and natural growth." },
    { title: "Slow Grown", text: "We give birds time to grow rather than chasing rapid growth." },
    { title: "No Growth Promoters", text: "No steroids or growth-promoter shortcuts in our positioning." },
  ],

  faq: [
    {
      q: "How do I order?",
      a: "Choose a product and tap Order on WhatsApp. The product and price are already added to the message; send it and our team will confirm stock and delivery.",
    },
    {
      q: "Is Naatukodi always available?",
      a: "Availability can change because this is farm produce. WhatsApp us before planning your order.",
    },
    {
      q: "Can I visit the farm?",
      a: "Yes, visits can be coordinated in advance. Please message us before travelling so we can confirm timing and directions.",
    },
    {
      q: "Do you deliver everywhere in Hyderabad?",
      a: "Our core service area is around the farm and selected Hyderabad-side locations. Share your location on WhatsApp and we will confirm.",
    },
  ],
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${site.contact.phoneWhatsApp}?text=${encodeURIComponent(message)}`;
