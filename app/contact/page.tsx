import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock, Instagram, Navigation } from "lucide-react";
import PageHero from "@/components/page-hero";
import ContactForm from "@/components/contact-form";
import Reveal from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site, fullAddress, mapsDirectionsUrl, mapsEmbedUrl, whatsappLink, orderMessage } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Caffeine & Cravings — Kapoorthala, Aliganj, Lucknow",
  },
  description:
    "Call +91 70548 58914, message Caffeine & Cravings on WhatsApp or visit us at Sadaf Centre, Kapoorthala, Aliganj, Lucknow. Table enquiries, takeaway orders and feedback.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Caffeine & Cravings, Kapoorthala",
    description:
      "Call, WhatsApp or visit the cafe at Sadaf Centre, Kapoorthala, Aliganj, Lucknow.",
    url: "/contact",
    images: ["/images/cafe-front.webp"],
  },
};

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Say hello"
        title={
          <>
            Call, message
            <span className="italic text-caramel"> or just walk in.</span>
          </>
        }
        description="For orders, table enquiries or feedback, the fastest way to reach us is WhatsApp or a phone call. We reply during cafe hours."
        crumbs={crumbs}
      />

      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">Reach the cafe</h2>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group rounded-[1.5rem] bg-espresso p-6 text-cream transition duration-500 hover:-translate-y-1 hover:shadow-lift"
                >
                  <Phone className="h-5 w-5 text-caramel" aria-hidden />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-label text-cream/45">
                    Call now
                  </p>
                  <p className="mt-1 font-display text-lg">{site.phoneDisplay}</p>
                </a>
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[1.5rem] border border-espresso/10 bg-white/55 p-6 transition duration-500 hover:-translate-y-1 hover:border-caramel/50"
                >
                  <MessageCircle className="h-5 w-5 text-olive" aria-hidden />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-label text-espresso/40">
                    WhatsApp
                  </p>
                  <p className="mt-1 font-display text-lg text-espresso">Order &amp; enquiries</p>
                </a>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[1.5rem] border border-espresso/10 bg-white/55 p-6 transition duration-500 hover:-translate-y-1 hover:border-caramel/50"
                >
                  <MapPin className="h-5 w-5 text-caramel" aria-hidden />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-label text-espresso/40">
                    Directions
                  </p>
                  <p className="mt-1 font-display text-lg text-espresso">Sadaf Centre, Kapoorthala</p>
                </a>
                <div className="rounded-[1.5rem] border border-espresso/10 bg-beige/50 p-6">
                  <Clock className="h-5 w-5 text-mocha" aria-hidden />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-label text-espresso/40">
                    Hours
                  </p>
                  <p className="mt-1 font-display text-lg text-espresso">{site.hours[0].label}</p>
                  <p className="mt-1 text-[11.5px] text-espresso/50">Call to confirm on holidays</p>
                </div>
              </div>

              <div className="mt-7 space-y-3 text-[13.5px] leading-relaxed text-espresso/65">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                  {fullAddress}
                </p>
                <p className="flex gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                  {site.socials.instagram ? (
                    <a href={site.socials.instagram} className="underline decoration-caramel/40 underline-offset-4">
                      Follow us on Instagram
                    </a>
                  ) : (
                    <span className="text-espresso/45">
                      Instagram link will be added when the profile is shared.
                    </span>
                  )}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <div className="overflow-hidden rounded-[1.5rem] border border-espresso/10">
                <iframe
                  title="Map to Caffeine & Cravings, Kapoorthala, Aliganj, Lucknow"
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[260px] w-full"
                  style={{ border: 0 }}
                />
              </div>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet mt-4 inline-flex items-center gap-1.5"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden /> One-tap directions
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[1.75rem] border border-espresso/10 bg-[#FFFCF6]/85 p-6 shadow-soft sm:p-8">
              <h2 className="font-display text-2xl text-espresso">Write to us</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-espresso/60">
                Fill this in and we will open WhatsApp with your message ready to send. No account
                needed.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
