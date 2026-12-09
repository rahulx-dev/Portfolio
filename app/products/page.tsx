import type { Metadata } from "next";
import ProductsDirectory from "@/components/ProductsDirectory";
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

      <ProductsDirectory products={PRODUCTS} />
    </section>
  );
}
