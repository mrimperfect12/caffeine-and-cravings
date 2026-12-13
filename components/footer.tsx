import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, Navigation, ArrowUpRight } from "lucide-react";
import { site, fullAddress, mapsDirectionsUrl, whatsappLink, orderMessage, navLinks } from "@/lib/site";
import { menu } from "@/lib/menu";
import Logo from "@/components/logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-caramel/10 blur-3xl"
        aria-hidden
      />

      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1.1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3 text-cream">
              <Logo className="h-12 w-12" />
              <span className="font-display text-2xl leading-tight">
                Caffeine <span className="italic text-caramel">&amp;</span>
                <br />
                Cravings
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              A cosy, all-vegetarian cafe in Kapoorthala, Aliganj. Speciality coffee, signature
              lattes and comfort food for slow mornings and late evenings.
            </p>
            <p className="mt-6 font-display text-lg italic text-beige/80">
              Brew, Bite &amp; Bliss.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-semibold uppercase tracking-label text-cream/40">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/75 transition hover:text-caramel"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Menu categories">
            <h2 className="text-[11px] font-semibold uppercase tracking-label text-cream/40">
              Menu
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {menu.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/menu#${category.slug}`}
                    className="text-cream/75 transition hover:text-caramel"
                  >
                    {category.short}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-label text-cream/40">
              Find us
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-cream"
                >
                  {fullAddress}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                <a href={`tel:${site.phoneHref}`} className="transition hover:text-cream">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden />
                <span>
                  {site.hours[0].label}
                  <span className="mt-1 block text-xs text-cream/40">
                    {site.hoursVerified ? "Open all week" : "Call to confirm today's hours"}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={whatsappLink(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-xs font-medium text-cream transition hover:bg-caramel hover:text-espresso"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
              </a>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-xs font-medium text-cream transition hover:bg-caramel hover:text-espresso"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden /> Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>100% vegetarian · Kapoorthala, Aliganj, Lucknow</span>
            <Link href="/menu" className="inline-flex items-center gap-1 text-cream/60 hover:text-caramel">
              Full menu <ArrowUpRight className="h-3 w-3" aria-hidden />
            </Link>
          </p>
        </div>
      </div>
      <div className="h-16 md:hidden" aria-hidden />
    </footer>
  );
}
