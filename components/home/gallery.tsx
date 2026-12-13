import Image from "next/image";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";

const photos = [
  {
    src: "/images/blue-cooler.webp",
    alt: "Iced blue citrus cooler with mint and lemon on a wooden cafe table",
    caption: "Cold bar",
    className: "sm:col-span-2 sm:row-span-2 aspect-[4/5] sm:aspect-auto sm:min-h-[420px]",
  },
  {
    src: "/images/coffee-cup.webp",
    alt: "Takeaway coffee cup with the Caffeine & Cravings logo outside the cafe",
    caption: "Coffee to go",
    className: "aspect-square",
  },
  {
    src: "/images/menu-board.webp",
    alt: "Combo menu board and dessert counter inside Caffeine & Cravings",
    caption: "The counter",
    className: "aspect-square",
  },
  {
    src: "/images/cafe-front.webp",
    alt: "Exterior of Caffeine & Cravings at Sadaf Centre, Kapoorthala, Aliganj",
    caption: "Kapoorthala evenings",
    className: "sm:col-span-2 aspect-[16/9]",
  },
];

export default function Gallery() {
  return (
    <section className="relative pb-20 sm:pb-28" aria-labelledby="gallery-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Inside the cafe"
            title={<span id="gallery-heading">A look around the room.</span>}
            description="Real photographs from our shop in Kapoorthala — the counter, the cups and the evening light."
          />
          <Reveal delay={0.08}>
            <p className="max-w-[14rem] text-[12px] leading-relaxed text-espresso/45">
              Photos of our cafe and drinks. Follow us on Instagram for this week&rsquo;s specials.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-4">
          {photos.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 0.05} className={photo.className}>
              <figure className="group relative h-full min-h-[220px] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition duration-700 ease-silk group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-70 transition duration-500 group-hover:opacity-100" aria-hidden />
                <figcaption className="absolute bottom-4 left-4 text-[10px] font-semibold uppercase tracking-label text-cream/80">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
