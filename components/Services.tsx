import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";

const SERVICES = [
  {
    title: "Android Apps",
    desc: "Idea to signed APK. Offline first React Native apps.",
    points: [
      "UI, logic & local storage",
      "APK or Play Store delivery + source code",
    ],
  },
  {
    title: "Web Apps",
    desc: "Fast React and Next.js dashboards and full stack tools.",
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
  return (
    <section
      aria-labelledby="services-heading"
      className="py-24 sm:py-32 border-t border-[#262626] px-6 sm:px-8 md:px-12 max-w-7xl mx-auto"
    >
      <SectionHeader
        id="services-heading"
        number="03"
        label="WHAT I BUILD"
        title="SERVICES"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <ScrollReveal key={service.title} delay={index * 0.08}>
            <div className="group h-full bg-[#141414] border border-[#262626] hover:border-[#A3E635] hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#A3A3A3] mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-2.5 mb-8">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="font-mono-label text-xs text-[#D4D4D4] flex items-center gap-2.5"
                    >
                      <span className="text-[#A3E635]" aria-hidden="true">✦</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/#contact"
                className="font-mono-label text-xs text-[#A3E635] hover:text-white transition-colors inline-flex items-center justify-between pt-4 border-t border-[#262626] min-h-[44px]"
              >
                <span>Start a project</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">→</span>
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
