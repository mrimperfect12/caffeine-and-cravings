import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CakeSlice, Pizza, Sandwich, Soup, CupSoda, Flame } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";

const cards = [
  {
    title: "Burgers & toasts",
    copy: "Mexi Take Burger, Cheese Brat Burger, chilli cheese toast and garlic bread.",
    icon: Sandwich,
    span: "sm:col-span-2 sm:row-span-2",
    tone: "bg-espresso text-cream",
    items: ["Mexi Take Burger", "Chilli Cheese Toast", "Cheesy Garlic Bread"],
  },
  {
    title: "Pasta",
    copy: "Red sauce or white sauce, cooked to order.",
    icon: Pizza,
    span: "",
    tone: "bg-mocha text-cream",
    items: [],
  },
  {
    title: "Maggi & fries",
    copy: "Veg Maggi, peri-peri Maggi and hot fries.",
    icon: Flame,
    span: "",
    tone: "bg-cream text-espresso border border-espresso/10",
    items: [],
  },
  {
    title: "Shakes",
    copy: "Brownie, Oreo and chocolate. Thick enough for two.",
    icon: CupSoda,
    span: "",
    tone: "bg-beige/70 text-espresso border border-espresso/10",
    items: [],
  },
  {
    title: "Sweet finish",
    copy: "Warm brownie, tiramisu latte and classic affogato.",
    icon: CakeSlice,
    span: "",
    tone: "bg-espresso text-cream",
    items: [],
  },
];

export default function FoodGrid() {
  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="food-heading">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The kitchen"
            title={
              <span id="food-heading">
                Delicious food, <span className="italic text-mocha">entirely vegetarian.</span>
              </span>
            }
            description="No egg, no meat, no compromise. Everything on this menu is made for a vegetarian table — from a quick Maggi bowl to a full burger-and-fries combo."
          />
          <Reveal delay={0.1}>
            <Link href="/menu" className="btn-outline whitespace-nowrap">
              Browse the full menu <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[minmax(150px,auto)] gap-4 sm:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal
                key={card.title}
                delay={index * 0.05}
                className={`${card.span} ${index === 0 ? "sm:min-h-[320px]" : ""}`}
              >
                <Link
                  href="/menu"
                  className={`card-lift group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 shadow-soft ${card.tone}`}
                >
                  {index === 0 && (
                    <div className="absolute inset-0 opacity-35">
                      <Image
                        src="/images/menu-board.webp"
                        alt=""
                        fill
                        sizes="(max-width: 640px) 92vw, 50vw"
                        className="object-cover transition duration-700 ease-silk group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/20" />
                    </div>
                  )}
                  <div className="relative flex items-start justify-between">
                    <Icon className="h-6 w-6 opacity-70" aria-hidden />
                    <ArrowUpRight
                      className="h-4 w-4 opacity-40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden
                    />
                  </div>
                  <div className="relative mt-8">
                    <h3 className={`font-display ${index === 0 ? "text-3xl sm:text-4xl" : "text-xl"}`}>
                      {card.title}
                    </h3>
                    <p className={`mt-2 max-w-xs text-[13px] leading-relaxed ${index === 0 ? "text-cream/70" : "opacity-70"}`}>
                      {card.copy}
                    </p>
                    {card.items.length > 0 && (
                      <ul className="mt-5 space-y-1.5 text-[12px] uppercase tracking-[0.14em] text-cream/50">
                        {card.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border border-espresso/10 bg-white/40 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Soup className="h-5 w-5 text-caramel" aria-hidden />
              <p className="text-[14px] text-espresso/70">
                <strong className="font-semibold text-espresso">Combos from ₹149.</strong> Burger +
                fries + mojito + cold coffee, in one price.
              </p>
            </div>
            <Link href="/menu#combos" className="link-quiet whitespace-nowrap">
              See combo deals
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
