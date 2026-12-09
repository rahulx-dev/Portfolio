import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import PhoneShot from "@/components/PhoneShot";
import MagneticButton from "@/components/MagneticButton";
import { PRODUCTS, GYM_APK_URL, SITE_METADATA } from "@/lib/data";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PRODUCT_META: Record<string, { title: string; description: string }> = {
  arise: {
    title: "ARISE — Coming Soon | Lucky",
    description:
      "ARISE gamifies daily workouts with app-blocking discipline. Android APK in development.",
  },
  "gym-management": {
    title: "Download Royal Gym APK | Lucky",
    description:
      "Offline-first Android app replacing gym registers. Track dues, settle fees, generate receipts, and send WhatsApp reminders.",
  },
};

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  const meta = PRODUCT_META[slug];

  if (!product || !meta) {
    return {
      title: "Product Not Found | Lucky",
    };
  }

  const url = `${SITE_METADATA.url}/products/${product.slug}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: "LUCKYXDEV",
      type: "website",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og.jpg"],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const productIndex = PRODUCTS.findIndex((p) => p.slug === slug);
  const product = productIndex >= 0 ? PRODUCTS[productIndex] : undefined;

  if (!product) {
    notFound();
  }

  const nextProduct = PRODUCTS[(productIndex + 1) % PRODUCTS.length];

  const isGym = product.slug === "gym-management";
  const downloadUrl = product.downloadUrl || GYM_APK_URL;
  const meta = PRODUCT_META[product.slug];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    operatingSystem: "Android",
    applicationCategory: isGym ? "BusinessApplication" : "HealthApplication",
    description: meta?.description || product.intro || product.tagline,
    url: `${SITE_METADATA.url}/products/${product.slug}`,
    ...(isGym ? { downloadUrl } : {}),
    author: {
      "@type": "Person",
      name: SITE_METADATA.author,
      url: SITE_METADATA.url,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  if (isGym && product.detailedFeatures && product.screenshots) {
    return (
      <article className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-16 sm:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />

        <div className="flex items-center justify-between mb-12 sm:mb-16">
          <Link
            href="/products"
            className="nav-link min-h-[44px] font-mono-label text-xs sm:text-sm text-[#A3A3A3] hover:text-[#A3E635] transition-colors"
          >
            ← ALL PRODUCTS
          </Link>
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs text-[#8F8F8F]">
              {product.type}
            </span>
            <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#141414] border border-[#262626] text-[#A3E635]">
              {product.tag}
            </span>
          </div>
        </div>

        <section className="mb-20 sm:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-4">
                ANDROID APK • 100% OFFLINE
              </p>

              <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-bold text-white tracking-tighter uppercase mb-4 leading-none">
                {product.name}
              </h1>

              <p className="font-heading text-xl sm:text-2xl text-white font-medium mb-6">
                {product.tagline}
              </p>

              <p className="font-body text-base sm:text-lg text-[#A3A3A3] leading-relaxed mb-8">
                {product.intro}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-8 sm:px-10 py-3.5 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest hover:bg-white transition-colors rounded-full"
                  >
                    <span>DOWNLOAD APK</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                  </a>
                </MagneticButton>

                <a
                  href="#screenshots"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 sm:px-8 py-3.5 bg-[#141414] hover:bg-[#1f1f1f] border border-[#262626] hover:border-[#A3E635] text-white font-mono-label text-xs sm:text-sm font-bold tracking-wider transition-colors rounded-full"
                >
                  SEE SCREENS ↓
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <ScrollReveal className="w-full">
                <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
                  <PhoneShot
                    src="/gym/01-home-overview.jpg"
                    alt="Royal Gym home dashboard showing collected and pending fees"
                    className="w-[230px] sm:w-[260px] md:w-[280px] h-[430px] sm:h-[480px] md:h-[510px]"
                    priority
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {product.highlights && (
          <ScrollReveal className="mb-20 sm:mb-28">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {product.highlights.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#141414] border border-[#262626] p-6 flex flex-col justify-between"
                >
                  <p className="font-heading text-3xl sm:text-4xl font-bold text-white mb-2">
                    {item.stat}
                  </p>
                  <p className="font-mono-label text-xs text-[#A3A3A3] tracking-widest">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        <div className="w-full h-px bg-[#262626] mb-16 sm:mb-24" />

        <section className="mb-20 sm:mb-28">
          <div className="mb-12">
            <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
              FEATURES
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">
              Built for the gym desk.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {product.detailedFeatures.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.04}>
                <div className="h-full bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-7 flex flex-col justify-between">
                  <div>
                    <div className="font-mono-label text-xs text-[#A3E635] font-bold mb-4">
                      0{index + 1}
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <div className="w-full h-px bg-[#262626] mb-16 sm:mb-24" />

        <section id="screenshots" className="mb-20 sm:mb-28 scroll-mt-24">
          <div className="mb-12">
            <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
              INSIDE THE APP
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase mb-3">
              App screens
            </h2>
            <p className="font-body text-sm sm:text-base text-[#A3A3A3]">
              Every workflow from onboarding to fee receipts.
            </p>
          </div>

          <div className="flex overflow-x-auto pb-6 gap-6 snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8">
            {product.screenshots.map((shot, index) => (
              <div
                key={index}
                className="min-w-[260px] sm:min-w-[290px] md:min-w-0 snap-center shrink-0 flex flex-col"
              >
                <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-6 sm:p-8 overflow-hidden">
                  <PhoneShot
                    src={shot.src}
                    alt={shot.alt}
                    className="w-[190px] sm:w-[210px] h-[360px] sm:h-[400px]"
                  />
                </div>
                <p className="font-mono-label text-[11px] sm:text-xs text-[#A3A3A3] text-center mt-3 tracking-wider px-2">
                  {shot.caption}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="w-full h-px bg-[#262626] mb-16 sm:mb-24" />

        {product.steps && (
          <section className="mb-20 sm:mb-28">
            <div className="mb-12">
              <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
                SETUP
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">
                Live in one afternoon
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {product.steps.map((step, index) => (
                <ScrollReveal key={index} delay={index * 0.08}>
                  <div className="h-full bg-[#141414] border border-[#262626] p-7 sm:p-8 flex flex-col justify-between">
                    <div>
                      <span className="font-mono-label text-xs text-[#A3E635] tracking-widest mb-4 block">
                        STEP 0{index + 1}
                      </span>
                      <h3 className="font-heading text-2xl font-bold text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}

        <section className="my-12">
          <ScrollReveal>
            <div className="bg-[#141414] border border-[#262626] p-8 sm:p-14 text-center">
              <span className="font-mono-label text-xs text-[#A3E635] tracking-widest mb-3 block">
                GET STARTED
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase mb-4">
                Run your gym from your phone.
              </h2>
              <p className="font-body text-base sm:text-lg text-[#A3A3A3] max-w-xl mx-auto mb-8 leading-relaxed">
                Download the APK, activate once, and run offline forever.
              </p>
              <MagneticButton>
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-10 py-3.5 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest hover:bg-white transition-colors rounded-full"
                >
                  <span>DOWNLOAD APK</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                </a>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </section>

        <div className="mt-16 pt-12 border-t border-[#262626]">
          <ScrollReveal>
            <Link
              href={`/products/${nextProduct.slug}`}
              className="group bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div>
                <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                  NEXT PRODUCT
                </span>
                <p className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                  {nextProduct.name}
                </p>
                <p className="font-body text-sm text-[#A3A3A3] mt-1">
                  {nextProduct.tagline}
                </p>
              </div>
              <span
                className="font-heading text-3xl text-[#A3E635] transition-transform duration-300 group-hover:translate-x-2 self-start sm:self-center"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </article>
    );
  }

  return (
    <article className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <div className="flex items-center justify-between mb-12 sm:mb-16">
        <Link
          href="/products"
          className="nav-link min-h-[44px] font-mono-label text-xs sm:text-sm text-[#A3A3A3] hover:text-[#A3E635] transition-colors"
        >
          ← ALL PRODUCTS
        </Link>
        <div className="flex items-center gap-3">
          <span className="font-mono-label text-xs text-[#8F8F8F]">
            {product.type}
          </span>
          <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#141414] border border-[#262626] text-[#A3E635]">
            {product.tag}
          </span>
        </div>
      </div>

      <div className="mb-14 sm:mb-20">
        <h1 className="font-heading text-[clamp(2.75rem,10vw,7.5rem)] leading-[0.95] font-bold text-white tracking-tighter uppercase mb-6 break-words">
          {product.name}
        </h1>
        <p className="font-body text-xl sm:text-2xl md:text-3xl text-[#A3A3A3] max-w-2xl font-light">
          {product.tagline}
        </p>
      </div>

      <div className="w-full h-px bg-[#262626] mb-12 sm:mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 items-center">
        <div className="md:col-span-6 flex items-center justify-center">
          <ScrollReveal className="w-full">
            <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
              <PhoneShot
                teaserTitle="ARISE"
                teaserSubtitle="IN DEVELOPMENT"
                className="w-[230px] sm:w-[270px] md:w-[290px] h-[430px] sm:h-[490px] md:h-[530px]"
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="md:col-span-6 flex flex-col justify-center">
          <ScrollReveal delay={0.08}>
            <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest uppercase mb-4">
              FEATURES
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase mb-8">
              Key Capabilities
            </h2>

            <ul className="space-y-6 mb-12">
              {product.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-4 font-body text-base sm:text-lg text-[#D4D4D4] leading-relaxed"
                >
                  <span className="font-mono-label text-[#A3E635] text-base select-none pt-0.5" aria-hidden="true">
                    ✦
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div>
              {product.isDownloadDisabled ? (
                <button
                  disabled
                  className="inline-flex items-center justify-center min-h-[48px] px-10 py-3.5 bg-[#1a1a1a] text-[#8F8F8F] border border-[#262626] font-mono-label text-xs sm:text-sm font-bold tracking-widest rounded-full cursor-not-allowed select-none"
                >
                  {product.buttonText}
                </button>
              ) : (
                <MagneticButton>
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-10 py-3.5 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest hover:bg-white transition-colors rounded-full"
                  >
                    <span>DOWNLOAD APK</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
                  </a>
                </MagneticButton>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="mt-20 sm:mt-24 pt-12 border-t border-[#262626]">
        <ScrollReveal>
          <Link
            href={`/products/${nextProduct.slug}`}
            className="group bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                NEXT PRODUCT
              </span>
              <p className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                {nextProduct.name}
              </p>
              <p className="font-body text-sm text-[#A3A3A3] mt-1">
                {nextProduct.tagline}
              </p>
            </div>
            <span
              className="font-heading text-3xl text-[#A3E635] transition-transform duration-300 group-hover:translate-x-2 self-start sm:self-center"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </article>
  );
}
