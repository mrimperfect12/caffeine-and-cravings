export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  price?: number;
  label?: "Popular" | "Signature" | "New" | "Combo";
  image?: string;
  priceNote?: string;
};

export type MenuCategory = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
  image?: string;
  items: MenuItem[];
};

export const menuNote =
  "All food and drinks are 100% vegetarian. Combo prices are taken from our in-store board. Single-item prices change often, so we show them at the counter — call or message us to confirm today's price.";

export const menu: MenuCategory[] = [
  {
    slug: "coffee",
    name: "Coffee",
    short: "Coffee",
    blurb:
      "Freshly ground beans, pulled shot by shot. Hot or iced, classic or a little indulgent.",
    image: "/images/coffee-cup.webp",
    items: [
      {
        slug: "americano",
        name: "Americano",
        description: "A double shot of espresso over hot water. Clean, bold, no milk.",
      },
      {
        slug: "cappuccino",
        name: "Cappuccino",
        description: "Espresso, steamed milk and a soft cap of foam. Our most ordered cup.",
        label: "Popular",
      },
      {
        slug: "cafe-mocha",
        name: "Cafe Mocha",
        description: "Espresso and cocoa under velvety steamed milk.",
      },
      {
        slug: "caramel-coffee",
        name: "Caramel Coffee",
        description: "Espresso with a slow caramel sweetness and a creamy finish.",
      },
      {
        slug: "nutella-latte",
        name: "Nutella Latte",
        description: "Hazelnut cocoa spread melted into a smooth milk coffee.",
        label: "Popular",
      },
      {
        slug: "roasted-hazelnut-cappuccino",
        name: "Roasted Hazelnut Cappuccino",
        description: "Cappuccino with a warm, roasted hazelnut note.",
      },
      {
        slug: "spanish-latte",
        name: "Spanish Latte",
        description: "Condensed milk, espresso and milk. Sweet, rich and silky.",
        label: "Signature",
      },
      {
        slug: "south-indian-filter-coffee",
        name: "South Indian Filter Coffee",
        description: "Slow-dripped decoction with frothed milk. Served in a steel tumbler.",
      },
    ],
  },
  {
    slug: "signature-beverages",
    name: "Signature Beverages",
    short: "Signature",
    blurb:
      "Dessert in a glass. Our most requested lattes, built for slow afternoons and long chats.",
    items: [
      {
        slug: "italian-tiramisu-latte",
        name: "Italian Tiramisu Latte",
        description: "Espresso, mascarpone-style cream and a dusting of cocoa.",
        label: "Signature",
      },
      {
        slug: "lotus-biscoff-latte",
        name: "Lotus Biscoff Latte",
        description: "Caramelised biscuit spread stirred into a warm milk latte.",
        label: "Popular",
      },
      {
        slug: "creamy-cheesecake-latte",
        name: "Creamy Cheesecake Latte",
        description: "A cheesecake-inspired latte with a soft vanilla-cream body.",
      },
      {
        slug: "iced-signature-drinks",
        name: "Iced Signature Drinks",
        description: "Ask for today's iced special — always cold, always seasonal.",
      },
    ],
  },
  {
    slug: "matcha-refreshers",
    name: "Matcha & Refreshers",
    short: "Matcha & Coolers",
    blurb:
      "For the days when coffee is not the answer. Green tea, citrus and cold fizz.",
    items: [
      {
        slug: "matcha-latte",
        name: "Matcha Latte",
        description: "Stone-ground green tea whisked with milk. Hot or iced.",
        label: "Popular",
      },
      {
        slug: "iced-matcha",
        name: "Iced Matcha",
        description: "Matcha over ice with a light milk finish. Bright and clean.",
      },
      {
        slug: "virgin-mojito",
        name: "Virgin Mojito",
        description: "Mint, lime and soda. Our best cooler for Lucknow evenings.",
        label: "Popular",
      },
      {
        slug: "blue-cooler",
        name: "Iced Blue Cooler",
        description: "A chilled blue citrus cooler with mint and a squeeze of lemon.",
        image: "/images/blue-cooler.webp",
      },
      {
        slug: "classic-cold-coffee",
        name: "Classic Cold Coffee",
        description: "Thick, cold and blended the old-school way.",
        label: "Popular",
      },
    ],
  },
  {
    slug: "shakes-desserts",
    name: "Shakes & Desserts",
    short: "Shakes & Desserts",
    blurb: "Thick shakes, brownies and a little something sweet to finish.",
    items: [
      {
        slug: "brownie-shake",
        name: "Brownie Shake",
        description: "Chocolate shake blended with fudge brownie and topped with cream.",
        label: "Popular",
      },
      {
        slug: "oreo-shake",
        name: "Oreo Shake",
        description: "Cookies, milk and vanilla ice cream, blended thick.",
      },
      {
        slug: "chocolate-shake",
        name: "Chocolate Shake",
        description: "A classic chocolate shake for the table to share.",
      },
      {
        slug: "brownie",
        name: "Fudge Brownie",
        description: "Warm, dense chocolate brownie. Ask for it with ice cream.",
      },
      {
        slug: "classic-affogato",
        name: "Classic Affogato",
        description: "Vanilla ice cream drowned in a hot espresso shot.",
        label: "Signature",
      },
    ],
  },
  {
    slug: "food",
    name: "Food",
    short: "Food",
    blurb:
      "All-vegetarian comfort food, made to order. Burgers, toasts, pasta, Maggi and fries.",
    items: [
      {
        slug: "mexi-take-burger",
        name: "Mexi Take Burger",
        description: "A spiced veg patty with a Mexican-style kick in a toasted bun.",
        label: "Popular",
      },
      {
        slug: "cheese-brat-burger",
        name: "Cheese Brat Burger",
        description: "Crispy veg patty, cheese and house sauces.",
      },
      {
        slug: "chilli-cheese-toast",
        name: "Chilli Cheese Toast",
        description: "Toasted bread loaded with chilli and melted cheese.",
        label: "Popular",
      },
      {
        slug: "corn-cheese-toast",
        name: "Corn Cheese Toast",
        description: "Sweet corn and cheese on crisp toast.",
      },
      {
        slug: "cheesy-garlic-bread",
        name: "Cheesy Garlic Bread",
        description: "Garlic butter, herbs and a generous layer of cheese.",
      },
      {
        slug: "peri-peri-fries",
        name: "Peri-Peri Fries",
        description: "Golden fries tossed in a warm, tangy peri-peri spice.",
        label: "Popular",
      },
      {
        slug: "classic-salted-fries",
        name: "Classic Salted Fries",
        description: "Simple, crisp and salted. The table favourite.",
      },
      {
        slug: "red-sauce-pasta",
        name: "Red Sauce Pasta",
        description: "Penne in a slow-cooked tomato and herb sauce.",
      },
      {
        slug: "white-sauce-pasta",
        name: "White Sauce Pasta",
        description: "Creamy béchamel pasta with cheese and herbs.",
      },
      {
        slug: "veg-maggi",
        name: "Veg Maggi",
        description: "The comfort bowl, with fresh vegetables and our masala mix.",
        label: "Popular",
      },
      {
        slug: "peri-peri-maggi",
        name: "Peri-Peri Maggi",
        description: "Maggi with a peri-peri twist and a little extra heat.",
      },
      {
        slug: "grilled-veg-sandwich",
        name: "Grilled Veg Sandwich",
        description: "Vegetables and cheese grilled between buttered bread.",
      },
    ],
  },
  {
    slug: "combos",
    name: "Combo Deals",
    short: "Combos",
    blurb:
      "Built for two or for one very hungry person. Prices are from our in-store combo board.",
    items: [
      {
        slug: "mexi-combo",
        name: "Mexi Combo",
        description:
          "Mexi Take Burger + Classic Salted Fries + Virgin Mojito + Classic Cold Coffee.",
        price: 149,
        label: "Combo",
      },
      {
        slug: "burger-combo",
        name: "Burger & Fries Combo",
        description:
          "Cheese Brat Burger + Crispy Veg Burger + Classic Salted Fries + Peri-Peri Fries + Latte (hot or iced) or Classic Cold Coffee.",
        price: 179,
        label: "Combo",
      },
      {
        slug: "maggi-combo",
        name: "Maggi Combo",
        description:
          "Veg Maggi or Peri-Peri Maggi or Cheesy Garlic Bread + Latte (hot or iced) or Classic Cold Coffee.",
        price: 179,
        label: "Combo",
      },
      {
        slug: "toast-combo",
        name: "Toast & Brownie Combo",
        description:
          "Chilli Cheese Toast + Corn Cheese Toast + any Latte + Brownie.",
        price: 189,
        label: "Combo",
      },
      {
        slug: "pasta-combo",
        name: "Pasta Combo",
        description:
          "Red sauce or white sauce pasta + Cheesy Garlic Bread + Classic Affogato.",
        price: 239,
        label: "Combo",
      },
    ],
  },
];

export const featuredDishes = [
  "spanish-latte",
  "lotus-biscoff-latte",
  "mexi-take-burger",
  "peri-peri-fries",
  "brownie-shake",
  "veg-maggi",
];

export const allMenuItems = menu.flatMap((category) =>
  category.items.map((item) => ({ ...item, category: category.name })),
);

export function findItem(slug: string) {
  return allMenuItems.find((item) => item.slug === slug);
}

export const faqs = [
  {
    q: "Where exactly is Caffeine & Cravings in Lucknow?",
    a: "We are at Shop G3, Ground Floor, Sadaf Centre, Kapoorthala, Aliganj, Lucknow 226024. The cafe sits on the Kapoorthala main road, close to Aliganj Sector F and Chandralok. Tap Get Directions for a one-tap Google Maps route.",
  },
  {
    q: "Is Caffeine & Cravings a pure vegetarian cafe?",
    a: "Yes. Every item on our menu is 100% vegetarian. We serve no egg and no meat, so it is a safe stop for vegetarian friends and families.",
  },
  {
    q: "What is the price range?",
    a: "We sit in the affordable to mid-range bracket. Combo deals start from ₹149 and include a meal plus a coffee. Single items are priced at the counter and change from time to time.",
  },
  {
    q: "Which drinks should I try first?",
    a: "Start with the Spanish Latte or the Lotus Biscoff Latte if you like a sweeter cup. For something sharp, order the Americano. The Classic Cold Coffee and Virgin Mojito are the usual summer orders.",
  },
  {
    q: "Do you serve food, not just coffee?",
    a: "Yes. Burgers, grilled sandwiches, red and white sauce pasta, Maggi, toasts, fries and brownies are all on the menu. Many guests come only for the Maggi and fries.",
  },
  {
    q: "Can I work or study at the cafe?",
    a: "Yes. We are a casual hangout spot for students and remote workers. Tables are first come, first served. Call ahead for larger groups.",
  },
  {
    q: "Do you deliver or take orders online?",
    a: "For takeaway and delivery, message us on WhatsApp or call +91 70548 58914. We will confirm availability, price and delivery options before you pay.",
  },
  {
    q: "Is there parking near the cafe?",
    a: "Sadaf Centre is on the Kapoorthala main road. Two-wheeler parking is easy in front of the shop. For cars, use the side lanes near Aliganj and walk a short distance.",
  },
];
