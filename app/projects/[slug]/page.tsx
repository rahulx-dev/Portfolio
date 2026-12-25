import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RedirectNotice from "@/components/RedirectNotice";
import { PROJECTS, PRODUCTS, SITE_METADATA } from "@/lib/data";

interface ProjectRedirectProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectRedirectProps): Promise<Metadata> {
  const { slug } = await params;
  const target = PRODUCTS.find((p) => p.slug === slug);

  if (!target) {
    return { title: "Redirecting | LUCKYXDEV" };
  }

  return {
    title: `Redirecting to ${target.name} | LUCKYXDEV`,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `${SITE_METADATA.url}/products/${target.slug}`,
    },
  };
}

export default async function ProjectRedirectPage({ params }: ProjectRedirectProps) {
  const { slug } = await params;
  const target = PRODUCTS.find((p) => p.slug === slug);

  if (!target) {
    notFound();
  }

  return <RedirectNotice to={`/products/${target.slug}`} label={target.name} />;
}
