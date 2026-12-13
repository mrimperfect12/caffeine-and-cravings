import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Snowflake } from "lucide-react";
import Reveal from "@/components/reveal";
import { menu } from "@/lib/menu";

const coffee = menu.find((c) => c.slug === "coffee")!;
const signature = menu.find((c) => c.slug === "signature-beverages")!;
const refresh = menu.find((c) => c.slug === "matcha-refreshers")!;

const hotPicks = [
  coffee.items[6],
  coffee.items[4],
  signature.items[1],
  coffee.items[1],
  coffee.items[7],
];

const coldPicks = [
  refresh.items[4],
  refresh.items[2],
  refresh.items[0],
  refresh.items[3],
  signature.items[0],
];

export default function CoffeeShowcase() {
  return (
    <section className="grain relative overflow-hidden bg-espresso py-20 text-cream sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-0 opacity-80"
        style={{
          background:
            "radial-gradient(900px 520px at 85% 0%, rgba(183,123,72,0.24), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow !text-caramel">
              <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
              The coffee edit
            </p>
            <h2 className="mt-4 max-w-xl text-[2.2rem] leading-[1.05] sm:text-[3rem]">
              Espresso, milk and a little
              <span className="italic text-caramel"> indulgence.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-sm text-[15px] leading-relaxed text-cream/60">
              Beans ground to order. Lattes built by hand. Ask for your usual — or let us pick
              today&rsquo;s cup for you.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal className="order-2 lg:order-1">
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-cream/10 sm:rounded-[2.5rem]">
              <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-auto lg:h-full lg:min-h-[430px]">
                <Image
                  src="/images/coffee-cup.webp"
                  alt="A Caffeine & Cravings coffee cup held in front of the Kapoorthala cafe"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" aria-hidden />
              </div>
              <div className="absolute inset-x-5 bottom-5">
                <div className="glass-dark rounded-3xl p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-label text-caramel">
                    Signature pour
                  </p>
                  <p className="mt-2 font-display text-2xl leading-tight">Spanish Latte</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-cream/65">
                    Condensed milk, espresso and steamed milk. Sweet, rich and silky — our most
                    recommended first cup.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 space-y-8 lg:order-2">
            <Reveal delay={0.05}>
              <div className="rounded-[2rem] border border-cream/10 bg-cream/[0.035] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl text-cream/90">Hot &amp; handcrafted</h3>
                  <span className="text-[10px] font-semibold uppercase tracking-label text-cream/35">
                    05 picks
                  </span>
                </div>
                <ul className="mt-5 divide-y divide-cream/10">
                  {hotPicks.map((item, i) => (
                    <li key={item.slug}>
                      <Link
                        href={`/menu#${coffee.slug}`}
                        className="group flex items-baseline gap-4 py-3.5 transition"
                      >
                        <span className="w-5 text-[10px] font-semibold text-caramel/70">
                          0{i + 1}
                        </span>
                        <span className="flex-1">
                          <span className="font-display text-lg text-cream transition group-hover:text-caramel">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-[12.5px] leading-snug text-cream/45">
                            {item.description}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-cream/20 transition group-hover:text-caramel"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-[2rem] border border-cream/10 bg-cream/[0.035] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-xl text-cream/90">
                    Iced &amp; refreshing
                    <Snowflake className="h-4 w-4 text-caramel" aria-hidden />
                  </h3>
                  <span className="text-[10px] font-semibold uppercase tracking-label text-cream/35">
                    Cold bar
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {coldPicks.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/menu#${refresh.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-2 text-[12.5px] text-cream/75 transition hover:border-caramel/60 hover:bg-caramel/10 hover:text-cream"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/menu"
                  className="mt-6 inline-flex items-center gap-2 font-display text-base italic text-caramel transition hover:text-beige"
                >
                  See the full drink menu
                  <ArrowUpRight className="h-4 w-4 not-italic" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
