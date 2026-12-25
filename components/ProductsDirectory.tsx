import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import PhoneShot from "./PhoneShot";
import MagneticButton from "./MagneticButton";
import type { ProductItem } from "@/lib/data";

export default function ProductsDirectory({ products }: { products: ProductItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {products.map((product, index) => {
        const isComingSoon = Boolean(product.isDownloadDisabled);
        const hasApk = Boolean(product.downloadUrl && !isComingSoon);
        const heroShot = product.screenshots?.[0];

        return (
          <ScrollReveal key={product.id} delay={index * 0.08}>
            <div className="group relative bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between h-full overflow-hidden">
              <div className="flex items-start justify-between gap-3 mb-6">
                <span className="font-mono-label text-xs text-[#B5B5B5] tracking-widest">
                  {product.type}
                </span>
                <span
                  className={`font-mono-label text-xs px-2.5 py-1 border ${
                    isComingSoon
                      ? "bg-[#1A1A1A] border-[#2E2E2E] text-[#C8C8C8]"
                      : "bg-[#0A0A0A] border-[#262626] text-[#A3E635]"
                  }`}
                >
                  {product.tag}
                </span>
              </div>

              <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-6 sm:p-7 mb-6 overflow-hidden min-h-[290px] sm:min-h-[320px]">
                {heroShot ? (
                  <PhoneShot
                    src={heroShot.src}
                    alt={heroShot.alt}
                    className="w-[165px] sm:w-[180px] h-[290px] sm:h-[315px] group-hover:scale-[1.03]"
                    priority={index === 0}
                  />
                ) : (
                  <PhoneShot
                    teaserTitle={product.name}
                    teaserSubtitle="COMING SOON"
                    className="w-[165px] sm:w-[180px] h-[290px] sm:h-[315px] group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div>
                <Link href={`/products/${product.slug}`} className="block">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-2 flex items-center justify-between gap-3">
                    <span>{product.name}</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1 text-2xl"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </h2>
                </Link>

                <p className="font-body text-[#C8C8C8] text-sm sm:text-base mb-6 leading-relaxed">
                  {product.intro || product.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[#262626]">
                  {isComingSoon ? (
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`View ${product.name} details`}
                      className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 bg-[#1A1A1A] border border-[#2E2E2E] hover:border-[#525252] text-[#C8C8C8] font-mono-label text-xs sm:text-sm font-bold tracking-wider transition-colors rounded-full"
                    >
                      COMING SOON
                    </Link>
                  ) : (
                    <>
                      <MagneticButton>
                        <Link
                          href={`/products/${product.slug}`}
                          aria-label={`Open ${product.name} product page`}
                          className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-wider hover:bg-white transition-colors rounded-full"
                        >
                          {hasApk ? "GET APK ↗" : "VIEW APP ↗"}
                        </Link>
                      </MagneticButton>
                      <Link
                        href={`/products/${product.slug}#reviews`}
                        className="nav-link min-h-[44px] font-mono-label text-xs text-[#C8C8C8] hover:text-white transition-colors py-2"
                      >
                        REVIEWS →
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
