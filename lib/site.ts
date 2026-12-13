export const site = {
  name: "Caffeine & Cravings",
  tagline: "Brew, Bite & Bliss",
  legalName: "Caffeine & Cravings",
  shortName: "Caffeine & Cravings",
  url: "https://caffeineandcravings.in",
  description:
    "A cosy pure vegetarian cafe in Kapoorthala, Aliganj, Lucknow. Speciality coffee, matcha, thick shakes, burgers, pasta and Maggi. Eat in, take away or order on WhatsApp.",
  phoneDisplay: "+91 70548 58914",
  phoneHref: "+917054858914",
  whatsapp: "917054858914",
  email: "hello@caffeineandcravings.in",
  address: {
    line1: "Shop G3, Ground Floor, Sadaf Centre",
    line2: "Kapoorthala, Aliganj",
    city: "Lucknow",
    region: "Uttar Pradesh",
    postalCode: "226024",
    country: "IN",
    countryName: "India",
  },
  geo: {
    latitude: 26.8797,
    longitude: 80.9425,
  },
  mapsQuery:
    "Caffeine+%26+Cravings%2C+Sadaf+Centre%2C+Kapoorthala%2C+Aliganj%2C+Lucknow%2C+Uttar+Pradesh+226024",
  priceRange: "₹₹",
  cuisines: ["Cafe", "Coffee", "Italian", "Fast Food", "Vegetarian"],
  // TODO: confirm exact hours with the cafe before launch.
  hours: [
    { days: "Monday – Sunday", open: "11:00", close: "23:00", label: "11:00 AM – 11:00 PM" },
  ],
  hoursVerified: false,
  // Ordered links appear only when a verified link exists. WhatsApp is the current live channel.
  socials: {
    instagram: "",
    facebook: "",
    googleBusiness: "",
  },
  orderChannels: {
    whatsapp: true,
    phone: true,
    zomato: "",
    swiggy: "",
  },
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.mapsQuery}`;
export const mapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${site.mapsQuery}&z=16&output=embed`;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const orderMessage =
  "Hi Caffeine & Cravings! I would like to place an order from your menu. Please share availability and delivery options.";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Cafe" },
  { href: "/location", label: "Find Us" },
  { href: "/contact", label: "Contact" },
];
