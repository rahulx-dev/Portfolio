import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import PhoneShot from "@/components/PhoneShot";
import MagneticButton from "@/components/MagneticButton";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products | Lucky",
  description:
    "Practical Android and web products built by Lucky, ready to install and use.",
  alternates: {
    canonical: "https://luckyxdev.me/products",
  },
  openGraph: {
    title: "Products | Lucky",
    description:
      "Practical Android and web products built by Lucky, ready to install and use.",
    url: "https://luckyxdev.me/products",
    siteName: "LUCKYXDEV",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Products | Lucky",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | Lucky",
    description:
      "Practical Android and web products built by Lucky, ready to install and use.",
    images: ["/og.jpg"],
  },
};

export default function ProductsPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-16 sm:py-24">
      <div className="mb-6">
        <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-4">
          PRODUCTS
        </p>
        <h1 className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-bold text-white tracking-tight leading-none uppercase">
          PRODUCTS
        </h1>
      </div>

      <div className="w-full h-px bg-[#262626] mb-14 sm:mb-20" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
        {PRODUCTS.map((product, index) => (
          <ScrollReveal key={product.id} delay={index * 0.1}>
            <div className="group relative bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 sm:p-10 flex flex-col justify-between min-h-[540px] sm:min-h-[580px] overflow-hidden">
              <div className="flex items-start justify-between mb-8">
                <span className="font-mono-label text-xs text-[#8F8F8F] tracking-widest">
                  {product.type}
                </span>
                <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#0A0A0A] border border-[#262626] text-[#A3E635]">
                  {product.tag}
                </span>
              </div>

              <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-6 sm:p-8 mb-8 overflow-hidden relative min-h-[320px] sm:min-h-[360px]">
                {product.slug === "gym-management" ? (
                  <PhoneShot
                    src="/shots/gym-1.jpg"
                    alt="Royal Gym Android app screen showing collected and pending fees"
                    className="w-[170px] sm:w-[190px] h-[300px] sm:h-[335px] group-hover:scale-[1.03]"
                    priority
                  />
                ) : (
                  <PhoneShot
                    teaserTitle="ARISE"
                    teaserSubtitle="IN DEVELOPMENT"
                    className="w-[170px] sm:w-[190px] h-[300px] sm:h-[335px] group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div>
                <Link href={`/products/${product.slug}`} className="block">
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-2 flex items-center justify-between">
                    <span>{product.name}</span>
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1.5 text-2xl sm:text-3xl"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </h2>
                </Link>

                <p className="font-body text-[#A3A3A3] text-sm sm:text-base mb-8">
                  {product.tagline}
                </p>

                <div className="flex items-center gap-4">
                  <MagneticButton>
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`Open ${product.name} product page`}
                      className="inline-flex items-center justify-center min-h-[44px] px-8 py-3 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-wider hover:bg-white transition-colors rounded-full"
                    >
                      GET ↗
                    </Link>
                  </MagneticButton>
                  <Link
                    href={`/products/${product.slug}`}
                    className="nav-link min-h-[44px] font-mono-label text-xs text-[#8F8F8F] hover:text-white transition-colors py-2"
                  >
                    DETAILS →
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
