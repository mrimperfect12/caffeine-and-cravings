import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Coffee, Leaf, Users } from "lucide-react";
import Reveal from "@/components/reveal";

const stats = [
  { value: "100%", label: "Vegetarian kitchen" },
  { value: "₹149", label: "Combos from" },
  { value: "7", label: "Days a week" },
];

export default function Intro() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="intro-heading">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] sm:rounded-[2.75rem]">
            <Image
              src="/images/coffee-cup.webp"
              alt="Takeaway cup with the Caffeine & Cravings logo in front of the cafe in Kapoorthala"
              fill
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover transition duration-700 ease-silk hover:scale-[1.03]"
            />
          </div>
          <div className="glass-light absolute -bottom-6 left-4 right-4 rounded-3xl p-5 shadow-soft sm:-bottom-8 sm:left-8 sm:right-auto sm:w-[62%]">
            <p className="font-display text-[1.15rem] leading-snug text-espresso">
              &ldquo;A small shop with a big coffee habit.&rdquo;
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-label text-espresso/45">
              Our promise, every cup
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
              Welcome to the neighbourhood
            </p>
            <h2
              id="intro-heading"
              className="mt-4 text-[2.2rem] leading-[1.05] sm:text-[2.9rem] lg:text-[3.4rem]"
            >
              A cosy corner of Aliganj,
              <span className="italic text-mocha"> built around coffee.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.8] text-espresso/70">
              <p>
                Caffeine &amp; Cravings is a pure vegetarian cafe at Sadaf Centre, Kapoorthala.
                We pull espresso, whisk matcha and cook comfort food to order — burgers, pasta,
                Maggi, toasts and thick shakes.
              </p>
              <p>
                It is the kind of place where students open a laptop, friends split a brownie
                shake, and someone always orders one more cold coffee. Affordable, warm and easy
                to come back to.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-y border-espresso/10 py-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl text-mocha sm:text-3xl">{stat.value}</dd>
                  <dd className="mt-1 text-[10.5px] font-semibold uppercase leading-tight tracking-[0.14em] text-espresso/45">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[12.5px] font-medium text-espresso/60">
              <li className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-olive" aria-hidden /> Pure veg kitchen
              </li>
              <li className="flex items-center gap-2">
                <Coffee className="h-4 w-4 text-caramel" aria-hidden /> Freshly ground beans
              </li>
              <li className="flex items-center gap-2">
                <Users className="h-4 w-4 text-mocha" aria-hidden /> Groups &amp; laptops welcome
              </li>
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-display text-lg italic text-mocha transition hover:text-caramel"
            >
              Read our story
              <ArrowUpRight className="h-4 w-4 not-italic" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
