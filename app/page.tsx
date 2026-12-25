import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import AsciiPortrait from "@/components/AsciiPortrait";
import MarqueeStrip from "@/components/MarqueeStrip";
import PhoneShot from "@/components/PhoneShot";
import TypedRoles from "@/components/TypedRoles";
import Services from "@/components/Services";
import GitHubActivity from "@/components/GitHubActivity";
import ScrollReveal from "@/components/ScrollReveal";
import HeroReveal from "@/components/HeroReveal";
import SectionHeader from "@/components/SectionHeader";
import MagneticButton from "@/components/MagneticButton";
import { PROJECTS, PRODUCTS, ABOUT_COPY, SITE_METADATA } from "@/lib/data";

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  alternates: {
    canonical: SITE_METADATA.url,
  },
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: SITE_METADATA.url,
    siteName: "LUCKYXDEV",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: SITE_METADATA.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ["/og.jpg"],
  },
};

export default function HomePage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lucky",
    jobTitle: "Android & Web App Developer",
    url: SITE_METADATA.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bokaro",
      addressCountry: "India",
    },
    sameAs: SITE_METADATA.socials.map((s) => s.href),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LUCKYXDEV",
    url: SITE_METADATA.url,
    description: SITE_METADATA.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <section
        aria-label="Hero"
        className="relative max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-8 pb-6 sm:pt-12 sm:pb-8 flex flex-col justify-between gap-8 overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-16 py-2 sm:py-6">
          <div className="order-1 md:order-2 w-full md:w-auto flex items-center justify-center shrink-0">
            <AsciiPortrait className="w-full max-w-[270px] sm:max-w-[330px] md:max-w-[380px] lg:max-w-[420px] aspect-square" />
          </div>

          <div className="order-2 md:order-1 w-full md:w-auto max-w-xl flex flex-col justify-center">
            <p className="font-mono-label text-xs sm:text-sm text-[#C8C8C8] tracking-widest mb-3">
              LUCKYXDEV • BOKARO, INDIA
            </p>

            <HeroReveal delay={0}>
              <h1 className="font-heading text-[clamp(3.75rem,13vw,9.5rem)] font-bold text-white tracking-tighter leading-[0.85] uppercase select-none">
                LUCKY
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.1}>
              <p className="font-body text-xl sm:text-2xl text-[#E5E5E5] font-normal tracking-tight mt-4 sm:mt-5">
                I build apps people actually use.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.18}>
              <div className="mt-3">
                <TypedRoles />
              </div>
            </HeroReveal>
          </div>
        </div>

        <div className="border-t border-[#262626] pt-4 font-mono-label text-xs sm:text-[13px] text-[#B5B5B5]">
          <span className="tracking-widest">SCROLL ↓</span>
        </div>
      </section>

      <MarqueeStrip />

      <section
        id="work"
        aria-labelledby="work-heading"
        className="py-14 sm:py-20 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto scroll-mt-20"
      >
        <SectionHeader
          id="work-heading"
          number="01"
          label="SELECTED WORK"
          title="SELECTED WORK"
          actionHref="/products"
          actionLabel="VIEW ALL PRODUCTS →"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, index) => {
            const matchedProduct = PRODUCTS.find((p) => p.slug === project.slug);
            const heroShot = matchedProduct?.screenshots?.[0];
            const isComingSoon = project.metaStatus === "COMING SOON";

            return (
              <ScrollReveal key={project.id} delay={index * 0.08}>
                <Link
                  href={`/products/${project.slug}`}
                  className="group relative flex flex-col justify-between bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-6 sm:p-7 h-full overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <span className="font-mono-label text-xs text-[#B5B5B5] tracking-widest">
                      {isComingSoon ? project.type : `${project.year} • ${project.type}`}
                    </span>
                    <span
                      className={`font-mono-label text-xs px-2.5 py-1 border ${
                        isComingSoon
                          ? "bg-[#1A1A1A] border-[#2E2E2E] text-[#C8C8C8]"
                          : "bg-[#0A0A0A] border-[#262626] text-[#A3E635]"
                      }`}
                    >
                      {project.metaStatus}
                    </span>
                  </div>

                  <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-6 mb-6 overflow-hidden min-h-[290px] sm:min-h-[320px]">
                    {heroShot ? (
                      <PhoneShot
                        src={heroShot.src}
                        alt={heroShot.alt}
                        className="w-[165px] sm:w-[180px] h-[290px] sm:h-[315px] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <PhoneShot
                        teaserTitle={project.name}
                        teaserSubtitle="COMING SOON"
                        className="w-[165px] sm:w-[180px] h-[290px] sm:h-[315px] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-2 flex items-center justify-between gap-3">
                      <span>{project.name}</span>
                      <span
                        className="transition-transform duration-200 group-hover:translate-x-1 text-2xl"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </h3>
                    <p className="font-body text-[#C8C8C8] text-sm sm:text-base leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-8 border border-[#262626] divide-y divide-[#262626] bg-[#141414]">
          {PRODUCTS.map((product) => {
            const isComingSoon = Boolean(product.isDownloadDisabled);
            const hasApk = Boolean(product.downloadUrl && !isComingSoon);
            const thumb = product.screenshots?.[0];
            return (
              <div
                key={product.id}
                className="group p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#191919] transition-colors border-l-2 border-transparent hover:border-[#A3E635]"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="flex items-start sm:items-center gap-4 min-w-0 flex-1"
                >
                  {thumb ? (
                    <div className="w-14 h-14 rounded-lg overflow-hidden border border-[#2E2E2E] bg-[#0A0A0A] shrink-0">
                      <Image
                        src={thumb.src}
                        alt={`${product.name} app thumbnail`}
                        width={56}
                        height={56}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-lg border border-[#2E2E2E] bg-[#0A0A0A] flex items-center justify-center shrink-0">
                      <span className="font-heading text-lg font-bold text-[#A3E635]">
                        {product.name.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                        {product.name}
                      </h3>
                      <span
                        className={`font-mono-label text-xs px-2 py-0.5 border ${
                          isComingSoon
                            ? "bg-[#1A1A1A] border-[#2E2E2E] text-[#C8C8C8]"
                            : "bg-[#0A0A0A] border-[#262626] text-[#A3E635]"
                        }`}
                      >
                        {product.tag}
                      </span>
                    </div>
                    <p className="font-body text-sm text-[#C8C8C8] line-clamp-1">
                      {product.intro || product.tagline}
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-4 shrink-0 self-start sm:self-center">
                  <span className="font-mono-label text-xs text-[#B5B5B5] hidden md:inline">
                    {product.type}
                  </span>
                  {isComingSoon ? (
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`${product.name} Coming Soon`}
                      className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 bg-[#1A1A1A] border border-[#2E2E2E] hover:border-[#525252] text-[#C8C8C8] font-mono-label text-xs font-bold tracking-wider transition-colors rounded-full"
                    >
                      COMING SOON
                    </Link>
                  ) : (
                    <MagneticButton>
                      <Link
                        href={`/products/${product.slug}`}
                        aria-label={`Open ${product.name}`}
                        className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs font-bold tracking-wider transition-colors rounded-full"
                      >
                        {hasApk ? "GET APK ↗" : "VIEW APP ↗"}
                      </Link>
                    </MagneticButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Services />

      <GitHubActivity />

      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-10 sm:py-14 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto scroll-mt-20"
      >
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-2">
                04 / ABOUT
              </p>
              <h2
                id="about-heading"
                className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase"
              >
                ABOUT
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="font-body text-lg sm:text-xl md:text-2xl text-[#E5E5E5] font-normal leading-relaxed">
                {ABOUT_COPY}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
