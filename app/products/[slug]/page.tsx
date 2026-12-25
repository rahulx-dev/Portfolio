import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import PhoneShot from "@/components/PhoneShot";
import DownloadApkButton from "@/components/DownloadApkButton";
import ProductCommunity from "@/components/ProductCommunity";
import RoyalGymGuide from "@/components/RoyalGymGuide";
import { PROJECTS, PRODUCTS, GYM_APK_URL, GYM_INSTAGRAM_URL, SITE_METADATA } from "@/lib/data";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PRODUCT_META: Record<string, { title: string; description: string }> = {
  arise: {
    title: "ARISE: Coming Soon | LUCKYXDEV",
    description:
      "ARISE pairs daily workouts with OS-level app blocking to build focus and consistency. Android app in development.",
  },
  "sandip-chicken": {
    title: "Sandip Chicken: Offline Poultry Credit Ledger | LUCKYXDEV",
    description:
      "Offline-first Android credit ledger for poultry retail. Track kg credit sales, customer balances, daily cash/UPI totals, WhatsApp reminders, and encrypted backups.",
  },
  "gym-management": {
    title: "Royal Gym: Offline Android Gym App | LUCKYXDEV",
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
  const projectDetail = PROJECTS.find((p) => p.slug === product.slug);

  const isGym = product.slug === "gym-management";
  const isSandip = product.slug === "sandip-chicken";
  const downloadUrl = product.downloadUrl || GYM_APK_URL;
  const hasDownload = Boolean(product.downloadUrl && !product.isDownloadDisabled);
  const meta = PRODUCT_META[product.slug];

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    operatingSystem: "Android",
    applicationCategory:
      isGym || isSandip ? "BusinessApplication" : "HealthApplication",
    description: meta?.description || product.intro || product.tagline,
    url: `${SITE_METADATA.url}/products/${product.slug}`,
    ...(hasDownload ? { downloadUrl } : {}),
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

  if (product.detailedFeatures && product.screenshots?.length) {
    const heroShot = product.screenshots[0];
    const screensGridCols =
      product.screenshots.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";

    return (
      <article className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-16 sm:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />

        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <Link
            href="/products"
            className="nav-link min-h-[44px] font-mono-label text-xs sm:text-sm text-[#C8C8C8] hover:text-[#A3E635] transition-colors"
          >
            ← ALL PRODUCTS
          </Link>
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs text-[#B5B5B5]">
              {product.type}
            </span>
            <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#141414] border border-[#262626] text-[#A3E635]">
              {product.tag}
            </span>
          </div>
        </div>

        <section className="mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="mb-4">
                <span className="inline-block font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-1.5">
                  {isGym
                    ? "v1.0.9 • Universal Android APK"
                    : "v1.0.5 • Offline Android App"}
                </span>
                <p className="font-mono text-xs text-[#B5B5B5]">
                  {isGym
                    ? "Supports all 32-bit & 64-bit Android devices • 100% offline"
                    : "100% offline SQLite • Built for poultry retail counters"}
                </p>
              </div>

              <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-white tracking-tighter uppercase mb-4 leading-[0.95]">
                {product.name}
              </h1>

              <p className="font-heading text-xl sm:text-2xl text-white font-medium mb-5">
                {product.tagline}
              </p>

              <p className="font-body text-base sm:text-lg text-[#C8C8C8] leading-relaxed mb-7">
                {product.intro}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {hasDownload ? (
                  <DownloadApkButton
                    slug={product.slug}
                    href={downloadUrl}
                    label={product.buttonText}
                    size="lg"
                  />
                ) : (
                  <a
                    href="#screenshots"
                    className="inline-flex items-center justify-center min-h-[48px] px-8 sm:px-10 py-3.5 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest transition-colors rounded-full"
                  >
                    EXPLORE SCREENS ↓
                  </a>
                )}

                <a
                  href="#screenshots"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 sm:px-8 py-3.5 bg-[#141414] hover:bg-[#1f1f1f] border border-[#262626] hover:border-[#A3E635] text-white font-mono-label text-xs sm:text-sm font-bold tracking-wider transition-colors rounded-full"
                >
                  SEE SCREENS ↓
                </a>
              </div>

              <p className="font-mono text-xs text-[#B5B5B5] mt-3.5">
                {isGym
                  ? "Direct Universal APK • Free Offline Gym Management"
                  : "Direct Android APK • Offline Credit Ledger & Backup"}
              </p>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center">
              <ScrollReveal className="w-full">
                <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
                  <PhoneShot
                    src={heroShot.src}
                    alt={heroShot.alt}
                    className="w-[230px] sm:w-[260px] md:w-[280px] h-[430px] sm:h-[480px] md:h-[510px]"
                    priority
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>

          {isGym ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-14">
              <div className="bg-[#141414] border border-[#262626] border-l-2 border-l-[#A3E635] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono-label text-[11px] text-[#A3E635] tracking-widest block mb-2">
                    HOW TO UPDATE SAFELY
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mb-4">
                    Updating from an older version? Do NOT uninstall!
                  </h2>
                  <ol className="space-y-3 font-body text-sm sm:text-base text-[#D4D4D4] leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">01</span>
                      <span>
                        First take a safety backup inside your old app:{" "}
                        <code className="font-mono text-xs bg-[#0A0A0A] border border-[#262626] px-1.5 py-0.5 text-[#A3E635]">
                          Settings → Export Full Backup (JSON)
                        </code>
                        .
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">02</span>
                      <span>Do NOT delete/uninstall the old app from your phone.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">03</span>
                      <span>
                        Download the v1.0.9 APK above and tap{" "}
                        <strong className="text-white font-semibold">Update / Install</strong> directly
                        over the existing app. All your members, receipts, photos, and activation
                        remain safe.
                      </span>
                    </li>
                  </ol>
                </div>
              </div>

              <div className="bg-[#141414] border border-[#262626] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono-label text-[11px] text-[#A3E635] tracking-widest block mb-2">
                    DEVICE ACTIVATION
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mb-4">
                    Activate once, run offline forever
                  </h2>
                  <ol className="space-y-3 font-body text-sm sm:text-base text-[#D4D4D4] leading-relaxed mb-6">
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">01</span>
                      <span>
                        Install &amp; open Royal Gym v1.0.9. On the activation lock screen, copy your
                        8-character <strong className="text-white font-semibold">Device Code</strong>{" "}
                        (e.g., <code className="font-mono text-xs text-[#A3E635]">K7M4-9QX2</code>).
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">02</span>
                      <span>
                        Message your Device Code to the developer on Instagram{" "}
                        <a
                          href={GYM_INSTAGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#A3E635] font-semibold hover:underline"
                        >
                          @npx_li
                        </a>{" "}
                        to receive your official{" "}
                        <strong className="text-white font-semibold">Activation Key</strong>{" "}
                        (<code className="font-mono text-xs text-[#A3E635]">XXXXX-XXXXX</code>).
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">03</span>
                      <span>
                        Paste the Activation Key into the app and tap{" "}
                        <strong className="text-white font-semibold">Activate App</strong>. Works
                        100% offline permanently on that device.
                      </span>
                    </li>
                  </ol>
                </div>

                <a
                  href={GYM_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#0A0A0A] border border-[#262626] hover:border-[#A3E635] text-white hover:text-[#A3E635] font-mono-label text-xs font-bold tracking-wider transition-colors rounded-full self-start"
                >
                  <span>Get Activation Key on Instagram (@npx_li)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-12 sm:mt-14">
              <div className="bg-[#141414] border border-[#262626] border-l-2 border-l-[#A3E635] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                    COUNTER FLOW
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mb-4">
                    Fast entries. Whole-rupee math.
                  </h2>
                  <ol className="space-y-3 font-body text-sm sm:text-base text-[#D4D4D4] leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">01</span>
                      <span>
                        Exact{" "}
                        <code className="font-mono text-xs bg-[#0A0A0A] border border-[#262626] px-1.5 py-0.5 text-[#A3E635]">
                          kg × rate
                        </code>{" "}
                        paise math rounded cleanly to whole rupees.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">02</span>
                      <span>Daily Cash/UPI and customer Credit entries in 3 taps.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="font-mono-label text-xs text-[#A3E635] pt-1 shrink-0">03</span>
                      <span>100% offline with zero servers or telemetry.</span>
                    </li>
                  </ol>
                </div>
              </div>

              <div className="bg-[#141414] border border-[#262626] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                    PRIVACY &amp; BACKUPS
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mb-4">
                    Encrypted backups. Zero lock-in.
                  </h2>
                  <p className="font-body text-sm sm:text-base text-[#C8C8C8] leading-relaxed mb-6">
                    Password-protected SQLite backups restore cleanly onto a new phone without
                    locking existing customer records.
                  </p>
                  {projectDetail?.builtWith && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {projectDetail.builtWith.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-label text-xs px-3 py-1 bg-[#0A0A0A] border border-[#262626] text-[#D4D4D4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#0A0A0A] border border-[#262626] hover:border-[#A3E635] text-white hover:text-[#A3E635] font-mono-label text-xs font-bold tracking-wider transition-colors rounded-full self-start"
                >
                  <span>Build a shop app</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          )}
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
                  <p className="font-mono-label text-xs text-[#B5B5B5] tracking-widest">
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
              {product.featuresHeading || "Built for the gym desk."}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {product.detailedFeatures.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.04}>
                <div className="h-full bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-7 flex flex-col justify-between">
                  <div>
                    <div className="font-mono-label text-xs text-[#A3E635] font-bold mb-4">
                      0{index + 1}
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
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
            <p className="font-body text-sm sm:text-base text-[#C8C8C8]">
              {isGym
                ? "Every workflow from onboarding to fee receipts."
                : "Dashboard, counter sales, credit entries, statements, and encrypted backups."}
            </p>
          </div>

          <div
            className={`flex overflow-x-auto pb-6 gap-6 snap-x snap-mandatory md:grid ${screensGridCols} md:gap-8`}
          >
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
                <p className="font-mono-label text-xs text-[#B5B5B5] text-center mt-3 tracking-wider px-2">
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
                {product.stepsHeading || "Live in one afternoon"}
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
                      <p className="font-body text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}

        {isGym && <RoyalGymGuide />}

        <section className="my-12">
          <ScrollReveal>
            <div className="bg-[#141414] border border-[#262626] p-8 sm:p-14 text-center">
              <span className="font-mono-label text-xs text-[#A3E635] tracking-widest mb-3 block">
                {isGym ? "v1.0.9 • UNIVERSAL ANDROID APK" : "v1.0.5 • OFFLINE ANDROID APK"}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase mb-4">
                {isGym ? "Run your gym from your phone." : "Retire the paper khata."}
              </h2>
              <p className="font-body text-base sm:text-lg text-[#C8C8C8] max-w-xl mx-auto mb-8 leading-relaxed">
                {isGym
                  ? "Download the APK, activate once, and run offline forever."
                  : "Offline daily sales and customer credit ledger for Android."}
              </p>
              {hasDownload ? (
                <DownloadApkButton
                  slug={product.slug}
                  href={downloadUrl}
                  label={product.buttonText}
                  size="lg"
                />
              ) : (
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest rounded-full transition-colors"
                >
                  GET IN TOUCH →
                </Link>
              )}
              <p className="font-mono text-xs text-[#B5B5B5] mt-4">
                {isGym
                  ? "Direct Universal APK • Free Offline Gym Management"
                  : "Direct Android APK • 100% Offline SQLite Ledger"}
              </p>
            </div>
          </ScrollReveal>
        </section>

        <div className="w-full h-px bg-[#262626] my-16 sm:my-24" />

        <ProductCommunity slug={product.slug} />

        {isGym && (
          <div className="bg-[#141414] border border-[#262626] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-body text-sm sm:text-base text-[#D4D4D4]">
              Need an Activation Key or Help? Contact Developer on Instagram:{" "}
              <a
                href={GYM_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3E635] font-semibold hover:underline"
              >
                @npx_li
              </a>
            </p>
            <a
              href={GYM_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2 bg-[#0A0A0A] border border-[#262626] hover:border-[#A3E635] text-white hover:text-[#A3E635] font-mono-label text-xs font-bold tracking-wider rounded-full transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>@npx_li</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}

        <div className="mt-16 pt-12 border-t border-[#262626]">
          <ScrollReveal>
            <Link
              href={`/products/${nextProduct.slug}`}
              className="group bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div>
                <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                  NEXT PRODUCT
                </span>
                <p className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                  {nextProduct.name}
                </p>
                <p className="font-body text-sm text-[#C8C8C8] mt-1">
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
    <article className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <div className="flex items-center justify-between mb-10 sm:mb-12">
        <Link
          href="/products"
          className="nav-link min-h-[44px] font-mono-label text-xs sm:text-sm text-[#C8C8C8] hover:text-[#A3E635] transition-colors"
        >
          ← ALL PRODUCTS
        </Link>
        <div className="flex items-center gap-3">
          <span className="font-mono-label text-xs text-[#B5B5B5]">
            {product.type}
          </span>
          <span className="font-mono-label text-xs px-2.5 py-0.5 bg-[#1A1A1A] border border-[#2E2E2E] text-[#C8C8C8]">
            {product.tag}
          </span>
        </div>
      </div>

      <div className="mb-10 sm:mb-14">
        <h1 className="font-heading text-[clamp(2.75rem,10vw,7rem)] leading-[0.95] font-bold text-white tracking-tighter uppercase mb-4 break-words">
          {product.name}
        </h1>
        <p className="font-body text-xl sm:text-2xl md:text-3xl text-[#C8C8C8] max-w-2xl font-light">
          {product.tagline}
        </p>
      </div>

      <div className="w-full h-px bg-[#262626] mb-10 sm:mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-14 items-center">
        <div className="md:col-span-6 flex items-center justify-center">
          <ScrollReveal className="w-full">
            <div className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
              <PhoneShot
                teaserTitle="ARISE"
                teaserSubtitle="COMING SOON"
                className="w-[230px] sm:w-[270px] md:w-[290px] h-[420px] sm:h-[480px] md:h-[510px]"
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="md:col-span-6 flex flex-col justify-center">
          <ScrollReveal delay={0.08}>
            <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest uppercase mb-3">
              OVERVIEW
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight uppercase mb-5">
              Key Capabilities
            </h2>

            {projectDetail?.whatItIs && (
              <div className="space-y-2 mb-6 font-body text-base text-[#C8C8C8] leading-relaxed">
                {projectDetail.whatItIs.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}

            <ul className="space-y-4 mb-8">
              {product.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 font-body text-base text-[#E5E5E5] leading-relaxed"
                >
                  <span className="font-mono-label text-[#A3E635] text-sm select-none pt-1 shrink-0" aria-hidden="true">
                    ✦
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {projectDetail?.builtWith && (
              <div className="mb-8 pt-5 border-t border-[#262626]">
                <p className="font-mono-label text-xs text-[#B5B5B5] tracking-widest mb-3">
                  BUILT WITH
                </p>
                <div className="flex flex-wrap gap-2">
                  {projectDetail.builtWith.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label text-xs px-3 py-1 bg-[#141414] border border-[#262626] text-[#D4D4D4]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              {product.isDownloadDisabled ? (
                <span className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 bg-[#1A1A1A] text-[#C8C8C8] border border-[#2E2E2E] font-mono-label text-xs sm:text-sm font-bold tracking-widest rounded-full select-none">
                  {product.buttonText}
                </span>
              ) : (
                <DownloadApkButton slug={product.slug} href={downloadUrl} size="lg" />
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="mt-14 pt-10 border-t border-[#262626]">
        <ScrollReveal>
          <Link
            href={`/products/${nextProduct.slug}`}
            className="group bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                NEXT PRODUCT
              </span>
              <p className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                {nextProduct.name}
              </p>
              <p className="font-body text-sm text-[#C8C8C8] mt-1">
                {nextProduct.tagline}
              </p>
            </div>
            <span
              className="font-heading text-3xl text-[#A3E635] transition-transform duration-200 group-hover:translate-x-1.5 self-start sm:self-center"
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
