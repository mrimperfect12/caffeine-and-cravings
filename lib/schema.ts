import { site, fullAddress } from "@/lib/site";
import { menu } from "@/lib/menu";

const MENU_URL = `${site.url}/menu`;

function menuSections() {
  return menu.map((category) => ({
    "@type": "MenuSection",
    name: category.name,
    description: category.blurb,
    hasMenuItem: category.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description,
      suitableForDiet: "https://schema.org/VegetarianDiet",
      ...(item.price
        ? {
            offers: {
              "@type": "Offer",
              price: item.price,
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
            },
          }
        : {}),
    })),
  }));
}

export function menuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${MENU_URL}#menu`,
    name: `${site.name} Menu`,
    description: "Pure vegetarian cafe menu: coffee, signature lattes, matcha, shakes, burgers, pasta, Maggi and combo deals.",
    url: MENU_URL,
    inLanguage: "en-IN",
    provider: { "@id": `${site.url}/#restaurant` },
    hasMenuSection: menuSections(),
  };
}

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    alternateName: "Caffeine and Cravings",
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phoneHref,
    image: [`${site.url}/images/cafe-front.webp`, `${site.url}/images/coffee-cup.webp`],
    logo: `${site.url}/logo-mark.svg`,
    priceRange: "₹149–₹500",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
    servesCuisine: [...site.cuisines],
    hasMenu: MENU_URL,
    menu: MENU_URL,
    acceptsReservations: "False",
    smokingAllowed: false,
    publicAccess: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: `${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`,
    openingHoursSpecification: site.hours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: slot.open,
      closes: slot.close,
    })),
    areaServed: [
      { "@type": "Place", name: "Kapoorthala, Lucknow" },
      { "@type": "Place", name: "Aliganj, Lucknow" },
      { "@type": "Place", name: "Chandralok, Lucknow" },
      { "@type": "Place", name: "Sector F, Aliganj, Lucknow" },
    ],
    sameAs: [site.socials.instagram, site.socials.facebook, site.socials.googleBusiness].filter(
      Boolean,
    ),
    hasMenuSection: menuSections(),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo-mark.svg`,
    image: `${site.url}/images/cafe-front.webp`,
    telephone: site.phoneHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneHref,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [site.socials.instagram, site.socials.facebook, site.socials.googleBusiness].filter(
      Boolean,
    ),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

type Crumb = { name: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.href === "/" ? "" : crumb.href}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export const businessAddress = fullAddress;
