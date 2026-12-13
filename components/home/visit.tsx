import { MapPin, Clock, Phone, Navigation, MessageCircle, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import {
  site,
  fullAddress,
  mapsDirectionsUrl,
  mapsEmbedUrl,
  mapsPlaceUrl,
  whatsappLink,
  orderMessage,
} from "@/lib/site";

export default function Visit() {
  return (
    <section id="visit" className="relative pt-4 pb-20 sm:pb-28" aria-labelledby="visit-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Find the cafe"
          title={
            <span id="visit-heading">
              In the middle of Kapoorthala,
              <span className="italic text-mocha"> easy to reach.</span>
            </span>
          }
          description="Ground floor of Sadaf Centre. Walk in from the Kapoorthala main road, or send us a message and we will guide you."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="order-2 lg:order-1">
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-espresso/10 bg-[#FFFCF6]/80 p-6 sm:p-8">
              <dl className="space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige/70 text-mocha">
                    <MapPin className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-label text-espresso/40">
                      Address
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-relaxed text-espresso/80">
                      {fullAddress}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige/70 text-mocha">
                    <Clock className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-label text-espresso/40">
                      Hours
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] text-espresso/80">
                      {site.hours[0].days} · {site.hours[0].label}
                      {!site.hoursVerified && (
                        <span className="mt-1 block text-[12px] text-espresso/50">
                          Please call to confirm today&rsquo;s hours.
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige/70 text-mocha">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-label text-espresso/40">
                      Phone
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`tel:${site.phoneHref}`}
                        className="text-[14.5px] text-espresso/80 underline decoration-caramel/40 underline-offset-4 hover:text-caramel"
                      >
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-2.5">
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-dark !py-3 text-[13px]">
                  <Navigation className="h-4 w-4" aria-hidden /> Get Directions
                </a>
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !py-3 text-[13px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp Us
                </a>
              </div>

              <p className="mt-6 flex items-start gap-2 text-[11.5px] leading-relaxed text-espresso/45">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive" aria-hidden />
                Pure vegetarian · Dine-in and takeaway · Cards and UPI accepted
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] border border-espresso/10 bg-beige/40">
              <iframe
                title="Google Map showing Caffeine & Cravings in Kapoorthala, Aliganj, Lucknow"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full grayscale-[15%]"
                style={{ border: 0 }}
              />
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-espresso/90 px-4 py-3 text-[12px] text-cream backdrop-blur-md sm:right-auto"
              >
                <span>Open in Google Maps</span>
                <Navigation className="h-3.5 w-3.5 text-caramel" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
