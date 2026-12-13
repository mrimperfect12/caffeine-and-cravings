import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbsProps = {
  items: { name: string; href: string }[];
  tone?: "dark" | "light";
};

export default function Breadcrumbs({ items, tone = "light" }: BreadcrumbsProps) {
  const base = tone === "dark" ? "text-cream/45" : "text-espresso/45";
  const hover = tone === "dark" ? "hover:text-cream" : "hover:text-espresso";
  const current = tone === "dark" ? "text-cream/80" : "text-espresso/75";

  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] ${base}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span className={current} aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className={`transition ${hover}`}>
                  {item.name}
                </Link>
              )}
              {!isLast && <ChevronRight className="h-3 w-3 opacity-50" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
