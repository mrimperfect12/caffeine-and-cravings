"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Coffee, CupSoda, Leaf, Soup, Sandwich, Sparkles } from "lucide-react";
import { menu, type MenuCategory, type MenuItem } from "@/lib/menu";
import { whatsappLink } from "@/lib/site";

const icons: Record<string, typeof Coffee> = {
  coffee: Coffee,
  "signature-beverages": Sparkles,
  "matcha-refreshers": CupSoda,
  "shakes-desserts": CupSoda,
  food: Sandwich,
  combos: Soup,
};

function VegMark() {
  return (
    <span
      className="inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[3px] border border-olive/70"
      title="Pure vegetarian"
      aria-label="Vegetarian"
    >
      <span className="h-[7px] w-[7px] rounded-full bg-olive" aria-hidden />
    </span>
  );
}

function ItemCard({ item }: { item: MenuItem }) {
  const orderLink = whatsappLink(
    `Hi Caffeine & Cravings! I would like to order ${item.name}. Is it available now?`,
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[1.4rem] border border-espresso/10 bg-[#FFFCF6]/90 transition duration-500 ease-silk hover:-translate-y-1 hover:border-caramel/40 hover:shadow-soft"
    >
      {item.image && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 32vw"
            className="object-cover transition duration-700 ease-silk group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <VegMark />
          {item.label && (
            <span
              className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${
                item.label === "Combo"
                  ? "bg-espresso text-cream"
                  : item.label === "Signature"
                    ? "bg-caramel/20 text-mocha"
                    : "bg-olive/15 text-olive"
              }`}
            >
              {item.label}
            </span>
          )}
        </div>
        <h3 className="mt-3 font-display text-[1.22rem] leading-tight text-espresso">
          {item.name}
        </h3>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-espresso/60">
          {item.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-espresso/10 pt-4">
          {item.price ? (
            <p className="font-display text-lg text-mocha">
              ₹{item.price}
              <span className="ml-1.5 font-sans text-[9.5px] uppercase tracking-label text-espresso/40">
                combo
              </span>
            </p>
          ) : (
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-espresso/40">
              Price at counter
            </p>
          )}
          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${item.name} on WhatsApp`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/15 text-espresso/60 transition hover:border-espresso hover:bg-espresso hover:text-cream"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function CategoryBlock({ category }: { category: MenuCategory }) {
  const Icon = icons[category.slug] ?? Leaf;
  return (
    <motion.section
      layout
      id={category.slug}
      aria-labelledby={`${category.slug}-heading`}
      className="scroll-mt-40"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-espresso/10 pb-5">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-label text-caramel">
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {category.items.length} items
          </p>
          <h2
            id={`${category.slug}-heading`}
            className="mt-2 font-display text-[1.9rem] leading-tight sm:text-[2.2rem]"
          >
            {category.name}
          </h2>
          <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-espresso/60">
            {category.blurb}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item) => (
          <ItemCard key={item.slug} item={item} />
        ))}
      </div>
    </motion.section>
  );
}

export default function MenuExplorer() {
  const [active, setActive] = useState<string>("all");
  const visible = useMemo(
    () => (active === "all" ? menu : menu.filter((category) => category.slug === active)),
    [active],
  );

  function selectCategory(slug: string) {
    setActive(slug);
    if (typeof window !== "undefined" && slug !== "all") {
      window.history.replaceState(null, "", `#${slug}`);
    }
    if (typeof window !== "undefined" && slug === "all") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  return (
    <div>
      <div className="sticky top-[var(--header-h)] z-30 -mx-5 mb-10 border-b border-espresso/10 bg-cream/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div className="mx-auto flex max-w-[1240px] items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => selectCategory("all")}
            aria-pressed={active === "all"}
            className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
              active === "all"
                ? "bg-espresso text-cream"
                : "border border-espresso/15 text-espresso/65 hover:border-espresso/40 hover:text-espresso"
            }`}
          >
            Everything
          </button>
          {menu.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => selectCategory(category.slug)}
              aria-pressed={active === category.slug}
              className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
                active === category.slug
                  ? "bg-espresso text-cream"
                  : "border border-espresso/15 text-espresso/65 hover:border-espresso/40 hover:text-espresso"
              }`}
            >
              {category.short}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-16">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((category) => (
            <CategoryBlock key={category.slug} category={category} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
