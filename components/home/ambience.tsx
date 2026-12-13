import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Coffee, Armchair, Users, ShoppingBag } from "lucide-react";
import Reveal from "@/components/reveal";

const points = [
  { icon: Coffee, title: "Coffee-first counter", copy: "Espresso pulled fresh, cup after cup." },
  { icon: Armchair, title: "Easy indoor seating", copy: "Small tables, warm light, no rush." },
  { icon: Users, title: "Built for groups", copy: "Friends, students and after-office catch-ups." },
  { icon: ShoppingBag, title: "Takeaway window", copy: "Order a cup to go on your way past Kapoorthala." },
];

export default function Ambience() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="ambience-heading">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem]">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/cafe-front.webp"
                  alt="Cafe front with warm lights, a wooden bench and the open sign at Caffeine & Cravings, Kapoorthala"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover object-[40%_50%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" aria-hidden />
              </div>
              <div className="glass-dark absolute bottom-4 left-4 right-4 rounded-2xl px-5 py-4 sm:left-5 sm:right-auto">
                <p className="text-[10px] font-semibold uppercase tracking-label text-caramel">
                  The ambience
                </p>
                <p className="mt-1 font-display text-lg text-cream">
                  Low light. Warm wood. Good noise.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="eyebrow">
                <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
                The cafe experience
              </p>
              <h2
                id="ambience-heading"
                className="mt-4 text-[2.2rem] leading-[1.05] sm:text-[2.9rem]"
              >
                Stay for one cup.
                <span className="italic text-mocha"> Stay for the evening.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15.5px] leading-[1.8] text-espresso/70">
                Caffeine &amp; Cravings is a small, cheerful cafe on the Kapoorthala main road.
                The lights stay warm, the music stays low, and nobody minds if your coffee goes
                cold while you finish a conversation.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {points.map((point, i) => {
                const Icon = point.icon;
                return (
                  <Reveal as="li" key={point.title} delay={0.06 * i}>
                    <div className="h-full rounded-2xl border border-espresso/10 bg-white/40 p-5">
                      <Icon className="h-5 w-5 text-caramel" aria-hidden />
                      <h3 className="mt-4 font-sans text-[14px] font-semibold text-espresso">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-espresso/60">
                        {point.copy}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={0.2}>
              <Link
                href="/about"
                className="mt-9 inline-flex items-center gap-2 font-display text-lg italic text-mocha transition hover:text-caramel"
              >
                More about the cafe
                <ArrowUpRight className="h-4 w-4 not-italic" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
