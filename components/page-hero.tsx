import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  crumbs: { name: string; href: string }[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  image,
  imageAlt = "",
  children,
}: PageHeroProps) {
  return (
    <section className="grain relative overflow-hidden bg-espresso pb-16 pt-[calc(var(--header-h)+44px)] text-cream sm:pb-20">
      {image && (
        <div className="absolute inset-0 -z-0 opacity-25">
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/85 to-espresso" />
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 80% 0%, rgba(183,123,72,0.28), transparent 62%)",
        }}
        aria-hidden
      />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} tone="dark" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow !text-caramel">
              <span className="mr-2 inline-block h-px w-6 align-middle bg-caramel/60" aria-hidden />
              {eyebrow}
            </p>
            <h1 className="mt-4 max-w-2xl text-[2.5rem] leading-[1.02] sm:text-[3.4rem] lg:text-[4rem]">
              {title}
            </h1>
          </div>
          <div className="max-w-md">
            <p className="text-[15px] leading-[1.8] text-cream/65">{description}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
