import type { Metadata } from "next";
import ProductsDirectory from "@/components/ProductsDirectory";
import ScrollReveal from "@/components/ScrollReveal";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products | LUCKYXDEV",
  description:
    "Android and web apps built by Lucky — offline-first mobile tools and software shipped end to end.",
  alternates: {
    canonical: "https://luckyxdev.me/products",
  },
  openGraph: {
    title: "Products | LUCKYXDEV",
    description:
      "Android and web apps built by Lucky — offline-first mobile tools and software shipped end to end.",
    url: "https://luckyxdev.me/products",
    siteName: "LUCKYXDEV",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Products | LUCKYXDEV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | LUCKYXDEV",
    description:
      "Android and web apps built by Lucky — offline-first mobile tools and software shipped end to end.",
    images: ["/og.jpg"],
  },
};

export default function ProductsPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-12 sm:py-16">
      <div className="mb-5">
        <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
          APPS &amp; PRODUCTS
        </p>
        <h1 className="font-heading text-[clamp(2.25rem,6vw,4.5rem)] font-bold text-white tracking-tight leading-none uppercase">
          PRODUCTS
        </h1>
      </div>

      <div className="w-full h-px bg-[#262626] mb-10 sm:mb-12" />

      <ProductsDirectory products={PRODUCTS} />

      <ScrollReveal delay={0.12}>
        <a
          href="https://github.com/rahulx-dev"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 group bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-1.5 flex items-center gap-3">
              <span>More on GitHub</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </h2>
            <p className="font-body text-[#C8C8C8] text-sm sm:text-base">
              Open-source tools, builds, and experiments on GitHub.
            </p>
          </div>
          <span className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest shrink-0">
            GITHUB.COM/RAHULX-DEV ↗
          </span>
        </a>
      </ScrollReveal>
    </section>
  );
}
