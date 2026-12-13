import Link from "next/link";
import { ArrowLeft, Coffee } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center overflow-hidden bg-espresso px-5 pt-[var(--header-h)] text-cream">
      <div className="container-x relative text-center">
        <Coffee className="mx-auto h-8 w-8 text-caramel" aria-hidden />
        <p className="mt-6 text-[10.5px] font-semibold uppercase tracking-label text-cream/40">
          404 · Page not found
        </p>
        <h1 className="mt-4 font-display text-[3rem] leading-none sm:text-[4.5rem]">
          This cup is
          <span className="italic text-caramel"> empty.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-cream/60">
          The page you looked for is not here. The menu, the cafe details and directions are all
          one tap away.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back home
          </Link>
          <Link href="/menu" className="btn-glass">
            Explore the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
