"use client";

import { usePathname } from "next/navigation";
import LiveClock from "./LiveClock";
import ContactForm from "./ContactForm";
import ScrollReveal from "./ScrollReveal";
import ProtectedEmail from "./ProtectedEmail";
import { SITE_METADATA } from "@/lib/data";

export default function ContactFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer
      id={isHome ? "contact" : undefined}
      className={`border-t border-[#262626] bg-[#0A0A0A] scroll-mt-20 ${
        isHome ? "pt-14 sm:pt-20 pb-10" : "py-8 sm:py-10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {isHome && (
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
                    05 / CONTACT
                  </p>
                  <h2 className="font-heading text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] text-white font-bold tracking-tight uppercase mb-5">
                    LET&apos;S BUILD
                  </h2>
                  <p className="font-body text-base sm:text-lg text-[#C8C8C8] mb-8 max-w-md">
                    Got a project in mind? Send a message or reach out directly.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="bg-[#141414] border border-[#262626] p-5">
                    <span className="font-mono-label text-xs text-[#B5B5B5] tracking-widest block mb-1.5">
                      DIRECT EMAIL
                    </span>
                    <ProtectedEmail className="inline-flex items-center min-h-[44px] font-heading text-lg sm:text-2xl text-white hover:text-[#A3E635] transition-colors break-all" />
                  </div>

                  <a
                    href="https://github.com/rahulx-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#141414] border border-[#262626] hover:border-[#A3E635] transition-colors p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="font-mono-label text-xs text-[#B5B5B5] tracking-widest block mb-1">
                        GITHUB
                      </span>
                      <span className="font-heading text-lg sm:text-xl text-white group-hover:text-[#A3E635] transition-colors">
                        github.com/rahulx-dev
                      </span>
                    </div>
                    <span
                      className="font-heading text-2xl text-[#A3E635] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#141414] border border-[#262626] p-6 sm:p-8 flex flex-col justify-center">
                <ContactForm />
              </div>
            </div>
          </ScrollReveal>
        )}

        <div
          className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono-label text-xs sm:text-[13px] text-[#C8C8C8] ${
            isHome ? "pt-8 border-t border-[#262626]" : ""
          }`}
        >
          <span>© {SITE_METADATA.copyrightYear} LUCKYXDEV</span>

          <div className="flex items-center gap-2">
            <span>BOKARO, INDIA •</span>
            <LiveClock />
          </div>

          <div className="flex items-center gap-4">
            {SITE_METADATA.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link min-h-[44px] inline-flex items-center text-[#C8C8C8] hover:text-[#A3E635] transition-colors"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
