import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import Reveal from "@/components/reveal";
import { site, whatsappLink, orderMessage, mapsDirectionsUrl } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-mocha py-16 text-cream sm:py-20">
      <div className="grain absolute inset-0 opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-caramel/20 blur-[90px]"
        aria-hidden
      />
      <div className="container-x relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <Reveal>
          <p className="text-[10.5px] font-semibold uppercase tracking-label text-caramel">
            Kapoorthala · Aliganj
          </p>
          <h2 className="mt-3 max-w-xl text-[2.1rem] leading-[1.05] sm:text-[2.8rem]">
            Your table is waiting.
            <span className="block italic text-beige">Come for the coffee.</span>
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-cream/60">
            Dine in, take away, or message us for delivery around Aliganj. We will confirm
            availability and price before you pay.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="w-full max-w-sm">
          <div className="space-y-2.5">
            <a
              href={whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Order Online
            </a>
            <a href={`tel:${site.phoneHref}`} className="btn-glass w-full">
              <Phone className="h-4 w-4" aria-hidden /> {site.phoneDisplay}
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/menu" className="btn-glass !px-3 text-[12.5px]">
                Explore Menu
              </Link>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass !px-3 text-[12.5px]"
              >
                Directions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
