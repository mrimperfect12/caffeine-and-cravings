import { Plus } from "lucide-react";
import { faqs } from "@/lib/menu";

export default function FaqAccordion({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <div className="divide-y divide-espresso/10 border-y border-espresso/10">
      {items.map((faq) => (
        <details key={faq.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
            <h3 className="font-display text-[1.15rem] leading-snug text-espresso sm:text-[1.3rem]">
              {faq.q}
            </h3>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-espresso/60 transition duration-300 group-open:rotate-45 group-open:border-caramel group-open:bg-caramel group-open:text-espresso">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="mt-3 max-w-2xl pr-12 text-[14px] leading-[1.8] text-espresso/65">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}
