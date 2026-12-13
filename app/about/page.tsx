import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Coffee, Leaf, HeartHandshake, Sparkles } from "lucide-react";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute:
      "Our Story — A Neighbourhood Coffee Shop in Kapoorthala, Aliganj | Caffeine & Cravings",
  },
  description:
    "Caffeine & Cravings is a small, pure vegetarian cafe in Kapoorthala, Aliganj, Lucknow. Learn how we brew, what we cook and why we built a cafe for slow conversations.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Our Story — Caffeine & Cravings, Kapoorthala",
    description:
      "A pure vegetarian neighbourhood cafe in Aliganj, Lucknow. Speciality coffee, comfort food and a warm room.",
    url: "/about",
    images: ["/images/cafe-front.webp"],
  },
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Our Cafe", href: "/about" },
];

const values = [
  {
    icon: Coffee,
    title: "Beans, ground fresh",
    copy: "We grind to order. Espresso is pulled shot by shot, not poured from a flask.",
  },
  {
    icon: Leaf,
    title: "Pure vegetarian, always",
    copy: "The whole kitchen is vegetarian. No egg, no meat, no separate counters.",
  },
  {
    icon: HeartHandshake,
    title: "Prices that make sense",
    copy: "Affordable to mid-range. A student can stop by for a coffee without thinking twice.",
  },
  {
    icon: Sparkles,
    title: "Small cafe, big menu",
    copy: "Coffee, matcha, shakes, burgers and Maggi — one counter, many moods.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our cafe"
        title={
          <>
            A small cafe with
            <span className="italic text-caramel"> a long coffee habit.</span>
          </>
        }
        description="Caffeine & Cravings started with a simple idea: give Kapoorthala a proper coffee shop where the food is good, the prices are fair and nobody is in a hurry."
        crumbs={crumbs}
        image="/images/coffee-cup.webp"
        imageAlt="Caffeine & Cravings takeaway cup"
      />

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="prose-local">
            <Reveal>
              <h2 className="!mt-0">Coffee first. Everything else follows.</h2>
              <p>
                We are on the ground floor of Sadaf Centre, right on the Kapoorthala main road in
                Aliganj. The room is small, the counter is busy, and the espresso machine is the
                loudest thing in the shop.
              </p>
              <p>
                Our baristas pull espresso for every cup. Milk is steamed to order. The cold bar
                runs all evening. When a drink calls for matcha, we whisk it fresh instead of
                pouring it from a bottle.
              </p>
              <p>
                The menu grew the way a neighbourhood menu should — by listening. Guests asked for
                a stronger cold coffee, so we made one. They wanted food with their coffee, so the
                kitchen added burgers, pasta, toasts and Maggi. The Lotus Biscoff Latte and the
                Spanish Latte are the two cups people come back for most.
              </p>

              <h2>Why pure vegetarian?</h2>
              <p>
                Because that is how most of our guests eat. A fully vegetarian kitchen means
                friends and families do not have to check the menu twice. Every item is
                vegetarian, including the desserts.
              </p>

              <h2>Why Kapoorthala?</h2>
              <p>
                Kapoorthala is where Aliganj meets the rest of Lucknow. Students walk in after
                class, offices nearby take away coffee, and friends meet before heading out for the
                evening. A cafe belongs here.
              </p>

              <h3>How we brew</h3>
              <ul>
                <li>Beans ground just before extraction.</li>
                <li>Double espresso as the base of every milk drink.</li>
                <li>Milk steamed to a soft, sweet texture.</li>
                <li>Iced drinks built over ice, not poured over warm milk.</li>
              </ul>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/cafe-front.webp"
                alt="Caffeine & Cravings cafe front with warm lights and wooden benches in Kapoorthala, Aliganj"
                fill
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="object-cover"
              />
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              <Reveal delay={0.06} className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/menu-board.webp"
                  alt="Combo menu board above the Caffeine & Cravings counter"
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </Reveal>
              <Reveal delay={0.1} className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/blue-cooler.webp"
                  alt="Iced blue citrus cooler with mint at Caffeine & Cravings"
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-espresso/10 bg-beige/30 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">
              <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
              What we stand for
            </p>
            <h2 className="mt-4 max-w-xl text-[2rem] leading-[1.08] sm:text-[2.6rem]">
              Four things we do not
              <span className="italic text-mocha"> compromise on.</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={i * 0.06}>
                  <div className="h-full rounded-[1.5rem] border border-espresso/10 bg-[#FFFCF6]/70 p-6">
                    <Icon className="h-5 w-5 text-caramel" aria-hidden />
                    <h3 className="mt-5 font-display text-lg text-espresso">{value.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-espresso/60">
                      {value.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/menu" className="btn-dark">
                See the menu <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/location" className="link-quiet">
                Find the cafe in Kapoorthala
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
