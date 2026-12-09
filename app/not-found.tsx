import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import MagneticButton from "@/components/MagneticButton";

export const metadata = {
  title: "404 — Page Not Found | Lucky",
  description: "This page could not be found on luckyxdev.me.",
};

export default function NotFound() {
  return (
    <section className="min-h-[72vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-4">
        ERROR 404
      </p>
      <h1 className="font-heading text-8xl sm:text-9xl md:text-[11rem] font-bold text-white tracking-tighter leading-none mb-6">
        404
      </h1>
      <ScrollReveal delay={0.08}>
        <p className="text-lg sm:text-xl text-[#A3A3A3] font-body mb-10 max-w-md">
          This route does not exist or moved.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.16}>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs font-bold rounded-full tracking-wider transition-colors"
            >
              ← BACK HOME
            </Link>
          </MagneticButton>
          <Link
            href="/projects"
            className="nav-link min-h-[44px] px-4 font-mono-label text-xs text-[#A3A3A3] hover:text-[#A3E635]"
          >
            PROJECTS
          </Link>
          <Link
            href="/products"
            className="nav-link min-h-[44px] px-4 font-mono-label text-xs text-[#A3A3A3] hover:text-[#A3E635]"
          >
            PRODUCTS
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
