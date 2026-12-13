"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle, Navigation } from "lucide-react";
import { site, whatsappLink, orderMessage, mapsDirectionsUrl } from "@/lib/site";

export default function StickyActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-500 ease-silk md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="glass-dark flex items-center gap-1.5 rounded-full p-1.5 shadow-lift">
        <a
          href={whatsappLink(orderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-caramel px-3 py-3 text-[12.5px] font-semibold text-espresso"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Order
        </a>
        <a
          href={`tel:${site.phoneHref}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-cream/15 px-3 py-3 text-[12.5px] font-medium text-cream"
          aria-label={`Call ${site.name}`}
        >
          <Phone className="h-4 w-4" aria-hidden /> Call
        </a>
        <a
          href={mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-cream/15 px-3 py-3 text-[12.5px] font-medium text-cream"
        >
          <Navigation className="h-4 w-4" aria-hidden /> Directions
        </a>
      </div>
    </div>
  );
}
