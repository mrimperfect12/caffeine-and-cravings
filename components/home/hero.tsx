"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ArrowDown, Navigation, MessageCircle } from "lucide-react";
import { mapsDirectionsUrl, orderMessage, whatsappLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 90, damping: 20, mass: 0.4 });
  const layerAX = useTransform(sx, [-1, 1], [14, -14]);
  const layerAY = useTransform(sy, [-1, 1], [10, -10]);
  const layerBX = useTransform(sx, [-1, 1], [-10, 10]);
  const layerBY = useTransform(sy, [-1, 1], [-8, 8]);

  function onPointerMove(event: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  }

  const words = ["Your", "daily", "dose", "of"];

  return (
    <section
      ref={ref}
      onMouseMove={onPointerMove}
      className="grain relative isolate min-h-[100svh] overflow-hidden bg-espresso pb-14 pt-[calc(var(--header-h)+18px)] text-cream"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1100px 700px at 78% 18%, rgba(183,123,72,0.32), transparent 62%), radial-gradient(800px 600px at 8% 92%, rgba(119,129,106,0.22), transparent 60%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-caramel/10 blur-[100px]"
        aria-hidden
      />

      <div className="container-x grid min-h-[calc(100svh-210px)] items-center gap-14 pb-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <motion.div style={reduce ? undefined : { y: copyY, opacity: fade }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="flex flex-wrap items-center gap-3 text-[10.5px] font-semibold uppercase tracking-label text-cream/55"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-caramel" aria-hidden />
            Kapoorthala · Aliganj · Lucknow
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[2.7rem] leading-[1.02] tracking-[-0.02em] sm:text-[4rem] lg:text-[5rem] lg:leading-[0.98]"
          >
            {words.map((word, i) => (
              <span key={word}>
                <span className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.08, ease }}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </span>
            ))}
            <span className="relative mt-1 block">
              <span className="inline-block overflow-hidden pr-2 align-bottom">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.58, ease }}
                  className="inline-block italic text-caramel"
                >
                  happiness.
                </motion.span>
              </span>
              <motion.svg
                viewBox="0 0 300 18"
                fill="none"
                className="absolute -bottom-2 left-0 w-[62%] origin-left text-caramel/70"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 1.1, delay: 1.05, ease }}
                aria-hidden
              >
                <path
                  d="M2 13C60 5 132 3 298 8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease }}
            className="mt-8 max-w-md text-[15.5px] leading-[1.75] text-cream/70"
          >
            Good coffee. Delicious vegetarian bites. Unforgettable cravings. A neighbourhood cafe
            in the heart of Kapoorthala, built for long chats and short coffee breaks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/menu" className="btn-primary group">
              Explore Menu
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <a
              href={whatsappLink(orderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass group"
            >
              <MessageCircle className="h-4 w-4 text-caramel" aria-hidden />
              Order Online
            </a>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-cream/70 transition hover:text-cream"
            >
              <Navigation className="h-4 w-4" aria-hidden />
              Get Directions
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/10 pt-6 text-[11px] uppercase tracking-[0.16em] text-cream/45"
          >
            <div>
              <dt className="sr-only">Cuisine</dt>
              <dd>100% Vegetarian</dd>
            </div>
            <div>
              <dt className="sr-only">Price</dt>
              <dd>Combos from ₹149</dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd>Sadaf Centre, Kapoorthala</dd>
            </div>
          </motion.dl>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.35, ease }}
            style={reduce ? undefined : { y: imageY }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border border-cream/15 shadow-lift sm:aspect-[6/7] sm:rounded-[2.75rem]">
              <Image
                src="/images/cafe-front.webp"
                alt="The lit Caffeine & Cravings shopfront at Sadaf Centre, Kapoorthala, Aliganj, Lucknow"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover object-[45%_50%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent"
                aria-hidden
              />
              <span className="absolute left-4 top-4 rounded-full border border-cream/25 bg-espresso/50 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-label text-cream/80 backdrop-blur-md sm:left-5 sm:top-5">
                Open daily
              </span>
              <div className="absolute bottom-5 left-[40%] right-4 text-right sm:bottom-6 sm:right-6">
                <p className="font-display text-lg leading-snug text-cream sm:text-xl">
                  Brew, bite <span className="italic text-caramel">&amp;</span> bliss
                  <span className="mt-1 block font-sans text-[9.5px] font-medium uppercase tracking-label text-cream/55">
                    Kapoorthala, since day one
                  </span>
                </p>
              </div>
            </div>

            <motion.figure
              style={
                reduce ? undefined : { x: layerAX, y: layerAY }
              }
              className="absolute -bottom-10 -left-3 w-[38%] max-w-[168px] sm:-left-8"
            >
              <div className="animate-floatSlow overflow-hidden rounded-[1.6rem] border border-cream/20 bg-espresso/60 p-1.5 shadow-glass backdrop-blur-xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem]">
                  <Image
                    src="/images/coffee-cup.webp"
                    alt="Caffeine & Cravings takeaway coffee cup held outside the cafe"
                    fill
                    sizes="170px"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-2 pl-1 text-[9.5px] font-semibold uppercase tracking-label text-cream/50">
                Grab a cup to go
              </figcaption>
            </motion.figure>

            <motion.div
              style={reduce ? undefined : { x: layerBX, y: layerBY }}
              className="absolute -right-3 -top-5 flex h-[86px] w-[86px] items-center justify-center rounded-full border border-cream/20 bg-espresso/85 shadow-lift backdrop-blur-md sm:-right-5 sm:-top-6 sm:h-[104px] sm:w-[104px]"
              aria-hidden
            >
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full text-cream/55"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              >
                <defs>
                  <path id="hero-badge" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-current text-[8.4px] font-semibold uppercase" letterSpacing="3.1">
                  <textPath href="#hero-badge">
                    Brew · Bite · Bliss · Kapoorthala ·
                  </textPath>
                </text>
              </motion.svg>
              <span className="font-display text-xl italic text-caramel sm:text-2xl">&amp;</span>
            </motion.div>
          </motion.div>

          <div
            className="pointer-events-none absolute -left-6 top-1/2 hidden -translate-y-1/2 xl:block"
            aria-hidden
          >
            <p className="rotate-180 text-[10px] font-semibold uppercase tracking-label text-cream/35 [writing-mode:vertical-rl]">
              Speciality coffee · Aliganj
            </p>
          </div>
        </div>
      </div>

      <div className="container-x relative mt-10 flex items-center justify-between border-t border-cream/10 pt-5 text-[10px] font-semibold uppercase tracking-label text-cream/40">
        <span className="flex items-center gap-2">
          <ArrowDown className="h-3.5 w-3.5 text-caramel" aria-hidden /> Scroll to explore
        </span>
        <span className="hidden sm:block">Sadaf Centre · Ground Floor, Shop G3</span>
      </div>
    </section>
  );
}
