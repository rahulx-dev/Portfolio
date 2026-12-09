"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import LiveClock from "./LiveClock";
import ContactForm from "./ContactForm";
import ScrollReveal from "./ScrollReveal";
import ProtectedEmail from "./ProtectedEmail";
import { SITE_METADATA } from "@/lib/data";

export default function ContactFooter() {
  const pathname = usePathname();
  const [noteVisible, setNoteVisible] = useState(false);
  const isHome = pathname === "/";

  return (
    <footer
      id={isHome ? "contact" : undefined}
      className={`border-t border-[#262626] bg-[#0A0A0A] scroll-mt-12 ${
        isHome ? "pt-24 sm:pt-28 pb-16" : "py-10 sm:py-12"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {isHome && (
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 mb-20 sm:mb-24 items-start">
              <div className="lg:col-span-7">
                <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-4">
                  06 / CONTACT
                </p>
                <h2 className="font-heading text-[clamp(3.5rem,8vw,7rem)] leading-[0.9] text-white font-bold tracking-tight uppercase mb-8">
                  LET&apos;S BUILD
                </h2>
                <p className="font-body text-base sm:text-lg text-[#A3A3A3] mb-8 max-w-md">
                  Got a project? Send a message or email me directly.
                </p>
                <ProtectedEmail
                  className="inline-flex items-center min-h-[44px] font-heading text-xl sm:text-2xl md:text-3xl text-white hover:text-[#A3E635] transition-colors border-b-2 border-white hover:border-[#A3E635] pb-1 break-all"
                />
              </div>

              <div className="lg:col-span-5 bg-[#141414] border border-[#262626] p-6 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </ScrollReveal>
        )}

        <div
          className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono-label text-xs sm:text-[13px] text-[#A3A3A3] ${
            isHome ? "pt-8 border-t border-[#262626]" : ""
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setNoteVisible((v) => !v)}
              className="text-left hover:text-[#A3E635] transition-colors min-h-[44px] inline-flex items-center cursor-pointer"
              title="Toggle build note"
            >
              © {SITE_METADATA.copyrightYear} LUCKYXDEV
            </button>
            {noteVisible && (
              <span className="text-[11px] text-[#8F8F8F] tracking-wider">
                Built in Bokaro — 0 templates, plenty of chai.
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span>BOKARO, INDIA •</span>
            <LiveClock />
          </div>

          <div className="flex items-center gap-3">
            {SITE_METADATA.socials.map((social, index) => (
              <span key={social.label} className="inline-flex items-center gap-3">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link min-h-[44px] inline-flex items-center hover:text-[#A3E635] transition-colors"
                >
                  {social.label}
                </a>
                {index < SITE_METADATA.socials.length - 1 && (
                  <span className="text-[#404040]" aria-hidden="true">/</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
