import Link from "next/link";
import { ExternalLink, MessageCircle, Star, PenLine } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { site, mapsPlaceUrl } from "@/lib/site";

/*
 * Add only real, verifiable Google review quotes here.
 * Each entry must come from the cafe's own Google Business Profile.
 */
type Review = { quote: string; name: string; meta?: string };
const reviews: Review[] = [];

const googleReviewsSearch = site.socials.googleBusiness || mapsPlaceUrl;

export default function Reviews() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="reviews-heading">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Guest words"
            title={
              <span id="reviews-heading">
                Reviews we can
                <span className="italic text-mocha"> stand behind.</span>
              </span>
            }
            description="Our guests write their own reviews on Google. We link straight to them, so you can read every word — good, honest and unedited."
          />

          <Reveal delay={0.08}>
            {reviews.length > 0 ? (
              <ul className="grid gap-4">
                {reviews.map((review) => (
                  <li key={review.name} className="rounded-3xl border border-espresso/10 bg-white/55 p-6">
                    <div className="flex gap-1 text-caramel" aria-hidden>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-4 font-display text-lg leading-snug text-espresso">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-label text-espresso/45">
                      {review.name}
                      {review.meta ? ` · ${review.meta}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={googleReviewsSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[180px] flex-col justify-between rounded-[1.75rem] bg-espresso p-6 text-cream transition duration-500 ease-silk hover:-translate-y-1 hover:shadow-lift sm:col-span-2"
                >
                  <div className="flex items-start justify-between">
                    <Star className="h-6 w-6 fill-caramel text-caramel" aria-hidden />
                    <ExternalLink className="h-4 w-4 text-cream/40 transition group-hover:text-caramel" aria-hidden />
                  </div>
                  <div>
                    <p className="font-display text-2xl leading-tight">
                      Read our Google reviews
                    </p>
                    <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-cream/60">
                      Real ratings, real guests, straight from our listing in Kapoorthala.
                    </p>
                  </div>
                </a>
                <a
                  href={googleReviewsSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-[1.75rem] border border-espresso/10 bg-white/55 p-6 transition hover:border-caramel/50"
                >
                  <PenLine className="h-5 w-5 text-caramel" aria-hidden />
                  <div className="mt-6">
                    <p className="font-display text-lg text-espresso">Been here before?</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-espresso/60">
                      Leave a review. It helps other coffee lovers find us.
                    </p>
                  </div>
                </a>
                <Link
                  href="/contact"
                  className="group flex flex-col justify-between rounded-[1.75rem] border border-espresso/10 bg-beige/60 p-6 transition hover:border-caramel/50"
                >
                  <MessageCircle className="h-5 w-5 text-mocha" aria-hidden />
                  <div className="mt-6">
                    <p className="font-display text-lg text-espresso">Something to tell us?</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-espresso/60">
                      Message the cafe directly. We read every note.
                    </p>
                  </div>
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
