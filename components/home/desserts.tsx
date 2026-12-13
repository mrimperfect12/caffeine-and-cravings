import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/reveal";

const sweet = [
  { name: "Brownie Shake", note: "Chocolate, fudge brownie, cream" },
  { name: "Oreo Shake", note: "Cookies, milk, vanilla ice cream" },
  { name: "Fudge Brownie", note: "Warm, dense, best with ice cream" },
  { name: "Classic Affogato", note: "Vanilla ice cream, hot espresso" },
];

export default function Desserts() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24" aria-labelledby="sweet-heading">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-espresso text-cream sm:rounded-[2.75rem]">
          <div className="grid lg:grid-cols-2">
            <div className="relative order-2 min-h-[300px] lg:order-1">
              <Image
                src="/images/blue-cooler.webp"
                alt="Iced cooler with mint and lemon served on a wooden table at Caffeine & Cravings"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-espresso/60 via-transparent to-espresso/80 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-espresso/70" aria-hidden />
            </div>

            <div className="order-1 p-8 sm:p-12 lg:order-2 lg:p-14">
              <Reveal>
                <p className="eyebrow !text-caramel">
                  <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
                  Sweet &amp; cold
                </p>
                <h2 id="sweet-heading" className="mt-4 text-[2rem] leading-[1.05] sm:text-[2.6rem]">
                  End the evening
                  <span className="italic text-beige"> on something sweet.</span>
                </h2>
                <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-cream/60">
                  Thick shakes, warm brownies and an affogato for the coffee purists. Ask for two
                  straws.
                </p>

                <ul className="mt-8 divide-y divide-cream/10 border-y border-cream/10">
                  {sweet.map((item, i) => (
                    <li key={item.name} className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="flex items-baseline gap-3">
                        <span className="text-[10px] font-semibold text-caramel/60">0{i + 1}</span>
                        <span className="font-display text-[1.1rem]">{item.name}</span>
                      </span>
                      <span className="text-right text-[11px] leading-tight text-cream/40">
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/menu#shakes-desserts"
                  className="mt-8 inline-flex items-center gap-2 font-display text-lg italic text-caramel transition hover:text-beige"
                >
                  Shakes &amp; desserts menu
                  <ArrowUpRight className="h-4 w-4 not-italic" aria-hidden />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
