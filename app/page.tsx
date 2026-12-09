import type { Metadata } from "next";
import Link from "next/link";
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
        className="relative h-[calc(100vh-72px)] min-h-[580px] max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex flex-col justify-between overflow-hidden"
      >
        <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 my-auto w-full">
          <div className="order-1 md:order-2 w-full md:w-[55%] h-[42vh] sm:h-[48vh] md:h-full flex items-center justify-center md:justify-end relative">
            <AsciiPortrait className="w-full max-w-[360px] sm:max-w-[440px] md:max-w-[520px] lg:max-w-[580px] h-auto max-h-[calc(100vh-140px)] aspect-square" />
          </div>

          <div className="order-2 md:order-1 w-full md:w-[45%] flex flex-col justify-center relative z-10 md:-mr-12 lg:-mr-16">
            <HeroReveal delay={0}>
              <h1 className="font-heading text-[clamp(4.5rem,14vw,12.5rem)] font-bold text-white tracking-tighter leading-[0.82] uppercase select-none">
                LUCKY
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.1}>
              <p className="font-body text-xl sm:text-2xl text-[#D4D4D4] font-normal tracking-tight mt-4 sm:mt-6">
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

        <div className="border-t border-[#262626] py-4 font-mono-label text-xs sm:text-sm text-[#8F8F8F]">
          <span className="tracking-widest">SCROLL ↓</span>
        </div>
      </section>

      <MarqueeStrip />

      <section
        aria-labelledby="work-heading"
        className="py-24 sm:py-32 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto"
      >
        <SectionHeader
          id="work-heading"
          number="01"
          label="SELECTED WORK"
          title="SELECTED WORK"
          actionHref="/projects"
          actionLabel="VIEW ALL PROJECTS →"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {PROJECTS.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.1}>
              <Link
                href={`/projects/${project.slug}`}
                className="group relative flex flex-col justify-between bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 sm:p-10 min-h-[500px] sm:min-h-[540px] overflow-hidden"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="font-mono-label text-xs text-[#8F8F8F] tracking-widest">
                    {project.year} • {project.type}
                  </span>
                  <span className="font-mono-label text-xs px-2.5 py-1 bg-[#0A0A0A] border border-[#262626] text-[#A3E635]">
                    {project.metaStatus}
                  </span>
                </div>

                <div className="w-full flex-1 bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-6 sm:p-8 mb-8 overflow-hidden relative min-h-[320px] sm:min-h-[360px]">
                  {project.slug === "gym-management" ? (
                    <PhoneShot
                      src="/shots/gym-1.jpg"
                      alt="Royal Gym Android app overview showing collected and pending fees"
                      className="w-[170px] sm:w-[190px] h-[300px] sm:h-[335px] group-hover:scale-[1.03]"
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
                  <h3 className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors mb-2 flex items-center justify-between">
                    <span>{project.name}</span>
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1.5 text-2xl sm:text-3xl"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </h3>
                  <p className="font-body text-[#A3A3A3] text-sm sm:text-base">
                    {project.tagline}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="products-heading"
        className="py-24 sm:py-32 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto"
      >
        <SectionHeader
          id="products-heading"
          number="02"
          label="PRODUCTS"
          title="PRODUCTS"
          actionHref="/products"
          actionLabel="VIEW PRODUCTS →"
        />

        <div className="divide-y divide-[#262626]">
          {PRODUCTS.map((product) => (
            <ScrollReveal key={product.id}>
              <div className="group py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:bg-[#141414] px-6 -mx-6 border-l-2 border-transparent hover:border-[#A3E635]">
                <Link
                  href={`/products/${product.slug}`}
                  className="flex-1 min-h-[44px] block"
                >
                  <div className="flex items-center gap-4 mb-1">
                    <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white group-hover:text-[#A3E635] group-hover:translate-x-1.5 transition-all duration-300">
                      {product.name}
                    </h3>
                    <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#0A0A0A] border border-[#262626] text-[#A3E635]">
                      {product.tag}
                    </span>
                  </div>
                  <p className="font-body text-sm text-[#8F8F8F]">
                    {product.tagline}
                  </p>
                </Link>

                <div className="flex items-center gap-6 self-start md:self-auto">
                  <span className="font-mono-label text-xs text-[#8F8F8F] hidden sm:block">
                    {product.type}
                  </span>
                  <MagneticButton>
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`Open ${product.name} product page`}
                      className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs font-bold tracking-wider transition-colors rounded-full"
                    >
                      GET ↗
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Services />

      <GitHubActivity />

      <section
        aria-labelledby="about-heading"
        className="py-24 sm:py-36 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto"
      >
        <SectionHeader
          id="about-heading"
          number="05"
          label="ABOUT"
          title="ABOUT"
        />

        <div className="max-w-4xl">
          <ScrollReveal>
            <p className="font-body text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-[1.35]">
              {ABOUT_COPY}
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
