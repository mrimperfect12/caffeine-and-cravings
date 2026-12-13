"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Navigation, MessageCircle } from "lucide-react";
import { navLinks, site, whatsappLink, orderMessage, mapsDirectionsUrl } from "@/lib/site";
import Logo from "@/components/logo";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ease-silk ${
          scrolled
            ? "border-b border-cream/10 bg-espresso/90 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-espresso/35 backdrop-blur-md"
        }`}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Caffeine & Cravings — home"
            className="group flex items-center gap-2.5 text-cream"
          >
            <Logo className="h-10 w-10 transition duration-500 group-hover:rotate-6" />
            <span className="leading-none">
              <span className="block font-display text-[1.05rem] tracking-tight sm:text-[1.2rem]">
                Caffeine <span className="italic text-caramel">&amp;</span> Cravings
              </span>
              <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-label text-cream/50 sm:block">
                Brew, Bite &amp; Bliss
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-[13.5px] font-medium tracking-wide transition duration-300 ${
                    active ? "text-cream" : "text-cream/65 hover:text-cream"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-caramel transition-transform duration-500 ease-silk ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={`tel:${site.phoneHref}`}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium text-cream/75 transition hover:text-cream"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              <span className="hidden xl:inline">{site.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>
            <a
              href={whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-5 !py-2.5 text-[13px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Order Online
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition hover:border-caramel/60 hover:text-caramel lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-espresso/95 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="grain absolute inset-0" />
            <div className="relative flex h-full flex-col">
              <div className="container-x flex h-[var(--header-h)] items-center justify-between">
                <span className="font-display text-lg text-cream">Caffeine &amp; Cravings</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>

              <nav aria-label="Mobile" className="container-x mt-6 flex flex-1 flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-baseline justify-between border-b border-cream/10 py-4 font-display text-[2rem] text-cream transition hover:text-caramel"
                    >
                      {link.label}
                      <span className="font-sans text-[10px] tracking-label text-cream/30">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="container-x space-y-3 pb-10 pt-6">
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> Order on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a href={`tel:${site.phoneHref}`} className="btn-glass !py-3 text-[13px]">
                    <Phone className="h-4 w-4" aria-hidden /> Call Now
                  </a>
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass !py-3 text-[13px]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden /> Directions
                  </a>
                </div>
                <p className="pt-2 text-center text-xs leading-relaxed text-cream/45">
                  {site.address.line1}, {site.address.line2}, {site.address.city}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
