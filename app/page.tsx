import type { Metadata } from "next";
import Hero from "@/components/home/hero";
import Intro from "@/components/home/intro";
import CoffeeShowcase from "@/components/home/coffee-showcase";
import FoodGrid from "@/components/home/food-grid";
import Desserts from "@/components/home/desserts";
import Ambience from "@/components/home/ambience";
import Gallery from "@/components/home/gallery";
import Reviews from "@/components/home/reviews";
import Visit from "@/components/home/visit";
import CtaBand from "@/components/cta-band";
import FaqAccordion from "@/components/faq-accordion";
import SectionHeading from "@/components/section-heading";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/menu";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute:
      "Caffeine & Cravings — Vegetarian Cafe in Kapoorthala, Aliganj, Lucknow",
  },
  description:
    "A cosy pure vegetarian cafe in Kapoorthala, Aliganj, Lucknow. Speciality coffee, Spanish latte, matcha, thick shakes, burgers, pasta and Maggi. Combos from ₹149. Order on WhatsApp.",
  alternates: { canonical: "/" },
};

const marqueeWords = [
  "Spanish Latte",
  "Lotus Biscoff Latte",
  "Veg Maggi",
  "Cold Coffee",
  "Peri-Peri Fries",
  "Matcha",
  "Brownie Shake",
  "Cheese Toast",
  "Virgin Mojito",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="overflow-hidden border-y border-espresso/10 bg-beige/40 py-3.5" aria-hidden>
        <div className="flex w-max animate-marquee items-center gap-8 pr-8">
          {[...marqueeWords, ...marqueeWords].map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="flex items-center gap-8 whitespace-nowrap font-display text-[13px] italic tracking-wide text-mocha/80"
            >
              {word}
              <span className="h-1 w-1 rounded-full bg-caramel/70" />
            </span>
          ))}
        </div>
      </div>

      <Intro />
      <CoffeeShowcase />
      <FoodGrid />
      <Desserts />
      <Ambience />
      <Gallery />
      <Reviews />
      <Visit />

      <section className="relative pb-20 sm:pb-28">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Good to know"
            title={
              <>
                Questions,
                <span className="italic text-mocha"> answered.</span>
              </>
            }
            description="Everything you may want to check before you visit — food, hours, parking and ordering."
          />
          <div>
            <FaqAccordion limit={6} />
            <Link href="/contact" className="link-quiet mt-6 inline-flex items-center gap-1.5">
              Ask us something else <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={[faqSchema(faqs.slice(0, 6)), breadcrumbSchema([{ name: "Home", href: "/" }])]} />
    </>
  );
}
