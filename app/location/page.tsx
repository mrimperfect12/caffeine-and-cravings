import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Navigation,
  Phone,
  MessageCircle,
  Clock,
  Car,
  Coffee,
  Leaf,
  ShoppingBag,
} from "lucide-react";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import FaqAccordion from "@/components/faq-accordion";
import CtaBand from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/menu";
import {
  site,
  fullAddress,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  mapsPlaceUrl,
  whatsappLink,
  orderMessage,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Cafe in Kapoorthala, Aliganj, Lucknow — Address, Map & Hours | Caffeine & Cravings",
  },
  description:
    "Visit Caffeine & Cravings at Shop G3, Sadaf Centre, Kapoorthala, Aliganj, Lucknow 226024. Pure vegetarian cafe with speciality coffee, shakes and food. Get directions, call or order on WhatsApp.",
  alternates: { canonical: "/location" },
  openGraph: {
    title: "Cafe in Kapoorthala, Aliganj — Caffeine & Cravings, Lucknow",
    description:
      "Address, map, hours and directions for Caffeine & Cravings, Sadaf Centre, Kapoorthala, Aliganj, Lucknow.",
    url: "/location",
    images: ["/images/cafe-front.webp"],
  },
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Find Us", href: "/location" },
];

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige/70 text-mocha">
        {icon}
      </span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-label text-espresso/40">{label}</p>
        <div className="mt-1.5 text-[14px] leading-relaxed text-espresso/80">{children}</div>
      </div>
    </div>
  );
}

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Find us"
        title={
          <>
            A vegetarian cafe
            <span className="italic text-caramel"> in Kapoorthala, Aliganj.</span>
          </>
        }
        description="Caffeine & Cravings is at Shop G3, Ground Floor, Sadaf Centre, Kapoorthala, Aliganj, Lucknow 226024. Walk in from the Kapoorthala main road. Two-wheeler parking is directly outside."
        crumbs={crumbs}
        image="/images/cafe-front.webp"
        imageAlt="Caffeine & Cravings shopfront at Sadaf Centre, Kapoorthala"
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !py-3 text-[13px]"
          >
            <Navigation className="h-4 w-4" aria-hidden /> Get Directions
          </a>
          <a href={`tel:${site.phoneHref}`} className="btn-glass !py-3 text-[13px]">
            <Phone className="h-4 w-4" aria-hidden /> Call Now
          </a>
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="rounded-[1.75rem] border border-espresso/10 bg-[#FFFCF6]/80 p-6 sm:p-8">
              <h2 className="font-display text-2xl text-espresso">Cafe details</h2>
              <div className="mt-6 space-y-6">
                <InfoRow icon={<MapPin className="h-4 w-4" aria-hidden />} label="Full address">
                  {fullAddress}
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 block text-[12px] text-mocha underline decoration-caramel/40 underline-offset-4"
                  >
                    Open the route in Google Maps
                  </a>
                </InfoRow>
                <InfoRow icon={<Clock className="h-4 w-4" aria-hidden />} label="Opening hours">
                  {site.hours[0].days}: {site.hours[0].label}
                  {!site.hoursVerified && (
                    <span className="mt-1 block text-[12px] text-espresso/50">
                      Hours can change on holidays. Please call before you travel far.
                    </span>
                  )}
                </InfoRow>
                <InfoRow icon={<Phone className="h-4 w-4" aria-hidden />} label="Phone & WhatsApp">
                  <a href={`tel:${site.phoneHref}`} className="hover:text-caramel">
                    {site.phoneDisplay}
                  </a>
                </InfoRow>
                <InfoRow icon={<Car className="h-4 w-4" aria-hidden />} label="Parking">
                  Two-wheelers park in front of Sadaf Centre. Cars can use the side lanes near
                  Aliganj and walk a short distance.
                </InfoRow>
                <InfoRow icon={<Leaf className="h-4 w-4" aria-hidden />} label="Diet">
                  Pure vegetarian kitchen. No egg, no meat.
                </InfoRow>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark !py-3 text-[13px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp Us
                </a>
                <a
                  href={mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !py-3 text-[13px]"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full overflow-hidden rounded-[1.75rem] border border-espresso/10">
              <iframe
                title="Map of Caffeine & Cravings, Sadaf Centre, Kapoorthala, Aliganj, Lucknow"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="prose-local">
            <h2 className="!mt-0">Where is Caffeine &amp; Cravings?</h2>
            <p>
              We are on the ground floor of <strong>Sadaf Centre</strong>, on the Kapoorthala main
              road in Aliganj, Lucknow. The shop number is G3. If you are coming from Aliganj
              Sector F, drive towards Kapoorthala and look for the lit Caffeine &amp; Cravings
              signboard with the wooden bench outside.
            </p>
            <p>
              From Chandralok, take the Kapoorthala road and continue past the market. The cafe is
              on the same stretch, so you do not need to enter any side lane.
            </p>

            <h2>What kind of cafe is it?</h2>
            <p>
              A cosy, modern, affordable coffee shop for friends, students and families. The
              seating is casual and walk-in. There is no dress code and no minimum order.
            </p>

            <h2>Is it a vegetarian cafe?</h2>
            <p>
              Yes. Caffeine &amp; Cravings is a <strong>pure vegetarian cafe</strong>. Burgers,
              pasta, Maggi, toasts, fries and desserts are all vegetarian, and the coffee bar uses
              no egg.
            </p>

            <h2>What coffee can I order?</h2>
            <p>
              Americano, cappuccino, cafe mocha, caramel coffee, Nutella latte, roasted hazelnut
              cappuccino, Spanish latte and South Indian filter coffee. On the cold side, try the
              classic cold coffee, matcha latte or an iced signature drink.
            </p>

            <h3>Popular with our guests</h3>
            <ul>
              <li>Spanish Latte and Lotus Biscoff Latte</li>
              <li>Classic Cold Coffee and Virgin Mojito</li>
              <li>Brownie Shake and Classic Affogato</li>
              <li>Mexi Take Burger, Peri-Peri Fries and Veg Maggi</li>
            </ul>

            <h2>How do I order?</h2>
            <p>
              Walk in and order at the counter, call{" "}
              <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>, or message us on{" "}
              <a href={whatsappLink(orderMessage)} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{" "}
              for takeaway and delivery around Aliganj.
            </p>

            <h2>Nearby areas</h2>
            <p>
              Guests visit us from Kapoorthala, Aliganj, Sector F, Chandralok and the wider
              Aliganj–Mahanagar side of Lucknow. If you are nearby and need help finding the shop,
              call us and we will guide you.
            </p>
          </div>

          <div className="space-y-4">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/images/cafe-front.webp"
                alt="The Caffeine & Cravings entrance and bench at Sadaf Centre, Kapoorthala, Aliganj, Lucknow"
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={0.06}>
              <div className="rounded-[1.5rem] border border-espresso/10 bg-beige/40 p-5">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-label text-mocha">
                  <Coffee className="h-3.5 w-3.5" aria-hidden /> Good to know
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-espresso/65">
                  Dine-in and takeaway. Cards and UPI accepted. Groups are welcome — call ahead
                  for a large table.
                </p>
                <Link href="/menu" className="link-quiet mt-3 inline-flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden /> Browse the menu
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-espresso/10 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">
              <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
              Visiting questions
            </p>
            <h2 className="mt-4 text-[2rem] leading-[1.08] sm:text-[2.5rem]">
              Before you
              <span className="italic text-mocha"> drop in.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-espresso/60">
              Still unsure about something? Call the cafe on{" "}
              <a href={`tel:${site.phoneHref}`} className="text-mocha underline decoration-caramel/40 underline-offset-4">
                {site.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <FaqAccordion limit={6} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs.slice(0, 6))]} />
    </>
  );
}
