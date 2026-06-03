export const foods = [
  {
    name: "Rendang",
    image: "/images/Rendang.jpg",
  },
  {
    name: "Kentang Balado",
    image: "/images/KentangBalado.jpg",
  },
  {
    name: "Ayam Goreng",
    image: "/images/AyamGoreng.jpg",
  },
  {
    name: "Perkedel",
    image: "/images/Perkedel.jpg",
  },
  {
    name: "Acar Timun",
    image: "/images/AcarTimun.webp",
  },
  {
    name: "Capcai Jamur",
    image: "/images/CapcaiJamur.jpeg",
  },
  {
    name: "Oreg",
    image: "/images/Oreg.png",
  },
];

export const packages = [
  {
    name: "Standard",
    price: "RP 30.000,00",
    features: [
      "Rendang/Ayam Goreng",
      "Kentang Balado",
      "Es Teh Manis",
      "Minimum 20 box",
    ],
  },
  {
    name: "Premium",
    price: "RP 50.000,00",
    featured: true,
    features: [
      "Everything in Standard",
      "Perkedel",
      "Acar Timun",
      "Capcai Jamur",
      "Free Delivery (10 km)",
      "Minimum 30 box",
    ],
  },
  {
    name: "Premium+",
    price: "RP 60.000,00",
    features: [
      "Full Menu Selection",
      "Unlimited Es Teh Manis",
      "Dessert Included",
      "Minimum 50 box",
    ],
  },
];

export const comparisonFeatures = [
  {
    feature: "Rendang",
    standard: true,
    premium: true,
    celebration: true,
  },
  {
    feature: "Ayam Goreng",
    standard: true,
    premium: true,
    celebration: true,
  },
  {
    feature: "Kentang Balado",
    standard: true,
    premium: true,
    celebration: true,
  },
  {
    feature: "Perkedel",
    standard: false,
    premium: true,
    celebration: true,
  },
  {
    feature: "Vegetables",
    standard: false,
    premium: true,
    celebration: true,
  },
  {
    feature: "Es Teh Manis",
    standard: true,
    premium: true,
    celebration: true,
  },
  {
    feature: "Desserts",
    standard: false,
    premium: false,
    celebration: true,
  },
  {
    feature: "Free Delivery",
    standard: false,
    premium: true,
    celebration: true,
  },
];