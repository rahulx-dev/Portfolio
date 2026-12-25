import type { Metadata } from "next";
import RedirectNotice from "@/components/RedirectNotice";

export const metadata: Metadata = {
  title: "Redirecting to Products | LUCKYXDEV",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://luckyxdev.me/products",
  },
};

export default function ProjectsRedirectPage() {
  return <RedirectNotice to="/products" label="Products" />;
}
