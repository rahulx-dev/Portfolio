import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import PhoneShot from "@/components/PhoneShot";
import DownloadApkButton from "@/components/DownloadApkButton";
import ProductLiveBar from "@/components/ProductLiveBar";
import ProductCommunity from "@/components/ProductCommunity";
import { PROJECTS, PRODUCTS, GYM_APK_URL, GYM_INSTAGRAM_URL, SITE_METADATA } from "@/lib/data";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PROJECT_META: Record<string, { title: string; description: string }> = {
  arise: {
    title: "ARISE — Gamified Fitness App | Lucky",
    description:
      "ARISE pairs daily workouts with OS-level app blocking to build focus and consistency. Built with React Native.",
  },
  "gym-management": {
    title: "Gym Management Android App | Lucky",
    description:
      "Offline Android app for gym owners—member records, automatic fee dues, digital receipts, and WhatsApp reminders.",
  },
};

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  const meta = PROJECT_META[slug];

  if (!project || !meta) {
    return {
      title: "Project Not Found | Lucky",
    };
  }

  const url = `${SITE_METADATA.url}/projects/${project.slug}`;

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
      type: "article",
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

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  if (!project) {
    notFound();
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const hasProductCommunity = PRODUCTS.some((p) => p.slug === project.slug);

  const meta = PROJECT_META[project.slug];
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    operatingSystem: "Android",
    applicationCategory:
      project.slug === "arise" ? "HealthApplication" : "BusinessApplication",
    description: meta?.description || project.tagline,
    url: `${SITE_METADATA.url}/projects/${project.slug}`,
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

  return (
    <article className="max-w-6xl mx-auto px-6 sm:px-8 md:px-12 py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <div className="flex items-center justify-between mb-12 sm:mb-16">
        <Link
          href="/projects"
          className="nav-link min-h-[44px] font-mono-label text-xs sm:text-sm text-[#A3A3A3] hover:text-[#A3E635] transition-colors"
        >
          ← ALL PROJECTS
        </Link>
        <span className="font-mono-label text-xs text-[#8F8F8F]">
          {project.year} • {project.type}
        </span>
      </div>

      <div className="mb-14 sm:mb-20">
        <h1 className="font-heading text-[clamp(2.5rem,9.5vw,7.5rem)] leading-[0.95] font-bold text-white tracking-tighter uppercase mb-6 break-words">
          {project.name}
        </h1>
        <p className="font-body text-xl sm:text-2xl md:text-3xl text-[#A3A3A3] max-w-2xl font-light">
          {project.tagline}
        </p>

        {project.slug === "gym-management" && (
          <div className="mt-8">
            <p className="font-mono-label text-xs text-[#A3E635] tracking-widest mb-3">
              v1.0.8 • Universal Android APK
            </p>
            <DownloadApkButton
              slug="gym-management"
              href={GYM_APK_URL}
              label="Download / Update APK (v1.0.8)"
              size="lg"
            />
            <p className="font-mono text-xs text-[#8F8F8F] mt-3">
              Direct Universal APK • Free Offline Gym Management
            </p>
          </div>
        )}
      </div>

      <div className="w-full h-px bg-[#262626] mb-12 sm:mb-16" />

      {hasProductCommunity && <ProductLiveBar slug={project.slug} />}

      <ScrollReveal className="mb-20 sm:mb-28">
        <div
          className="w-full bg-[#141414] bg-dots-texture border border-[#262626] flex items-center justify-center p-8 sm:p-14 overflow-hidden"
          aria-label={`${project.name} preview`}
        >
          {project.slug === "gym-management" ? (
            <PhoneShot
              src="/shots/gym-1.jpg"
              alt="Royal Gym Android app screen showing fee status"
              className="w-[220px] sm:w-[260px] md:w-[290px] h-[400px] sm:h-[480px] md:h-[530px]"
              priority
            />
          ) : (
            <PhoneShot
              teaserTitle="ARISE"
              teaserSubtitle="IN DEVELOPMENT"
              className="w-[220px] sm:w-[260px] md:w-[290px] h-[400px] sm:h-[480px] md:h-[530px]"
            />
          )}
        </div>
      </ScrollReveal>

      <div className="border-t border-[#262626] pt-16 grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16">
        <ScrollReveal delay={0.08} className="md:col-span-1">
          <h2 className="font-mono-label text-xs text-[#A3E635] tracking-widest uppercase mb-4">
            WHAT IT IS
          </h2>
          <div className="font-body text-base sm:text-lg text-[#D4D4D4] leading-relaxed space-y-2 font-normal">
            {project.whatItIs.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.16} className="md:col-span-1">
          <h2 className="font-mono-label text-xs text-[#A3E635] tracking-widest uppercase mb-4">
            BUILT WITH
          </h2>
          <ul className="font-mono-label text-sm text-[#D4D4D4] space-y-3">
            {project.builtWith.map((tech) => (
              <li key={tech} className="flex items-center gap-3">
                <span className="text-[#A3E635] text-sm" aria-hidden="true">•</span>
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.24} className="md:col-span-1">
          <h2 className="font-mono-label text-xs text-[#A3E635] tracking-widest uppercase mb-4">
            STATUS
          </h2>
          <p className="font-body text-base sm:text-lg text-[#D4D4D4] font-normal mb-6">
            {project.status}
          </p>
          {project.slug === "gym-management" && (
            <DownloadApkButton
              slug="gym-management"
              href={GYM_APK_URL}
              label="Download / Update APK (v1.0.8)"
              size="md"
            />
          )}
        </ScrollReveal>
      </div>

      {hasProductCommunity && (
        <>
          <div className="w-full h-px bg-[#262626] my-16 sm:my-24" />
          <ProductCommunity slug={project.slug} />
        </>
      )}

      {project.slug === "gym-management" && (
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

      <div className="mt-20 sm:mt-24 pt-12 border-t border-[#262626]">
        <ScrollReveal>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <span className="font-mono-label text-xs text-[#A3E635] tracking-widest block mb-2">
                NEXT PROJECT
              </span>
              <p className="font-heading text-3xl sm:text-4xl font-bold text-white group-hover:text-[#A3E635] transition-colors">
                {nextProject.name}
              </p>
              <p className="font-body text-sm text-[#A3A3A3] mt-1">
                {nextProject.tagline}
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
