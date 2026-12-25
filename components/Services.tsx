"use client";

import { useReducedMotion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";
import MagneticButton from "./MagneticButton";

const SERVICES = [
  {
    title: "Android Apps",
    desc: "Idea to signed APK. Offline-first React Native apps.",
    points: [
      "UI, logic & local storage",
      "APK or Play Store delivery + source code",
    ],
  },
  {
    title: "Web Apps",
    desc: "Fast React and Next.js dashboards and full-stack tools.",
    points: [
      "Next.js frontend + Node backend",
      "Deployed live on your domain",
    ],
  },
  {
    title: "Business Websites",
    desc: "Sharp local business sites built for WhatsApp enquiries.",
    points: [
      "Mobile-first & SEO ready",
      "Direct WhatsApp + call actions",
    ],
  },
];

export default function Services() {
  const shouldReduceMotion = useReducedMotion();

  const handleStartProject = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("prefill-contact", { detail: { service: serviceTitle } })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-14 sm:py-20 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto scroll-mt-20"
    >
      <SectionHeader
        id="services-heading"
        number="02"
        label="WHAT I BUILD"
        title="SERVICES"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {SERVICES.map((service, index) => (
          <ScrollReveal key={service.title} delay={index * 0.08}>
            <div className="group h-full bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:bg-[#181818] transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#C8C8C8] mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="font-mono-label text-xs text-[#E5E5E5] flex items-start gap-3 leading-relaxed"
                    >
                      <span className="text-[#A3E635] shrink-0 pt-0.5" aria-hidden="true">
                        ✦
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#262626]">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => handleStartProject(service.title)}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#0A0A0A] border border-[#383838] hover:border-[#A3E635] hover:bg-[#A3E635] text-white hover:text-[#0A0A0A] font-mono-label text-xs font-bold tracking-wider transition-colors rounded-full cursor-pointer"
                  >
                    <span>START A PROJECT</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                      →
                    </span>
                  </button>
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
