import type { Metadata } from "next";
import { Leaf, PhoneCall, ShoppingBag, Clock } from "lucide-react";
import PageHero from "@/components/page-hero";
import MenuExplorer from "@/components/menu-explorer";
import CtaBand from "@/components/cta-band";
import FaqAccordion from "@/components/faq-accordion";
import SectionHeading from "@/components/section-heading";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema, menuSchema } from "@/lib/schema";
import { faqs, menuNote } from "@/lib/menu";
import { site, whatsappLink, orderMessage, mapsDirectionsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Menu — Coffee, Shakes & Vegetarian Food in Kapoorthala, Lucknow | Caffeine & Cravings",
  },
  description:
    "See the full Caffeine & Cravings menu: Americano, cappuccino, Spanish latte, matcha, cold coffee, brownie shakes, burgers, pasta, Maggi and combo deals from ₹149 in Aliganj, Lucknow.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Menu — Caffeine & Cravings, Kapoorthala, Aliganj",
    description:
      "Coffee, signature lattes, matcha, shakes and all-vegetarian comfort food in Lucknow. Combos from ₹149.",
    url: "/menu",
    images: ["/images/menu-board.webp"],
  },
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
];

export default function MenuPage() {
  const menuFaqs = [faqs[1], faqs[2], faqs[3], faqs[6]];

  return (
    <>
      <PageHero
        eyebrow="The full menu"
        title={
          <>
            Coffee, comfort food
            <span className="italic text-caramel"> and cravings.</span>
          </>
        }
        description="Every item below is 100% vegetarian. Prices for combos come straight from our in-store board. Ask us on WhatsApp for today's single-item prices and availability."
        crumbs={crumbs}
        image="/images/menu-board.webp"
        imageAlt="Combo menu board inside Caffeine & Cravings"
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={whatsappLink(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !py-3 text-[13px]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden /> Order Online
          </a>
          <a href={`tel:${site.phoneHref}`} className="btn-glass !py-3 text-[13px]">
            <PhoneCall className="h-4 w-4" aria-hidden /> Call the cafe
          </a>
        </div>
      </PageHero>

      <section className="py-14 sm:py-20" aria-label="Menu items">
        <div className="container-x">
          <div className="mb-10 grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: Leaf,
                title: "Pure vegetarian",
                copy: "No egg, no meat, anywhere on the menu.",
              },
              {
                icon: ShoppingBag,
                title: "Takeaway & delivery",
                copy: "Order on WhatsApp for Aliganj and nearby.",
              },
              {
                icon: Clock,
                title: "Made to order",
                copy: "Food is cooked fresh after you order.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-espresso/10 bg-white/40 p-4"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                  <div>
                    <p className="text-[13px] font-semibold text-espresso">{item.title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-espresso/55">{item.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <MenuExplorer />

          <p className="mt-12 rounded-2xl border border-espresso/10 bg-beige/40 p-5 text-[12.5px] leading-relaxed text-espresso/60">
            <strong className="font-semibold text-espresso">Good to know:</strong> {menuNote}{" "}
            <a
              href={whatsappLink("Hi! Can you share today's menu and prices?")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-caramel underline-offset-4 hover:text-espresso"
            >
              Message us for prices
            </a>
            .
          </p>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Before you order"
              title={
                <>
                  A few quick
                  <span className="italic text-mocha"> answers.</span>
                </>
              }
              description="We keep this page short. If your question is not here, call the cafe — someone is always at the counter."
            />
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet mt-6 inline-block"
            >
              Get directions to Sadaf Centre
            </a>
          </div>
          <FaqAccordion limit={0} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={[menuSchema(), breadcrumbSchema(crumbs), faqSchema(menuFaqs)]} />
    </>
  );
}
