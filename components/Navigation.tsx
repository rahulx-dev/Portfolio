"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Navigation() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      }
    }
  };

  const navItems = [
    { href: "/#work", label: "WORK", sectionId: "work", active: false },
    { href: "/#services", label: "SERVICES", sectionId: "services", active: false },
    { href: "/#github", label: "GITHUB", sectionId: "github", active: false },
    {
      href: "/products",
      label: "PRODUCTS",
      sectionId: null,
      active: pathname.startsWith("/products"),
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-colors duration-200 border-b ${
          scrolled
            ? "bg-[#0A0A0A]/92 backdrop-blur-md border-[#262626]"
            : "bg-[#0A0A0A]/95 border-[#1C1C1C]"
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 h-full flex items-center justify-between"
        >
          <Link
            href="/"
            className="font-heading text-[20px] font-bold tracking-normal text-white hover:opacity-90 transition-opacity min-h-[44px] inline-flex items-center"
          >
            <span>LUCKYX</span>
            <span className="text-[#A3E635]">DEV</span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={
                  item.sectionId
                    ? (e) => handleSectionLink(e, item.sectionId as string)
                    : () => setMobileMenuOpen(false)
                }
                className={`nav-link min-h-[44px] text-[13px] tracking-widest ${
                  item.active ? "text-[#A3E635]" : "text-[#C8C8C8] hover:text-white"
                }`}
              >
                {item.label}
                {item.active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A3E635]"
                  />
                )}
              </Link>
            ))}

            <MagneticButton>
              <Link
                href="/#contact"
                onClick={(e) => handleSectionLink(e, "contact")}
                className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-[13px] font-bold rounded-full tracking-wider transition-colors duration-200"
              >
                <span>LET&apos;S TALK</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </Link>
            </MagneticButton>
          </div>

          <div className="flex md:hidden items-center gap-2.5">
            <Link
              href="/#contact"
              onClick={(e) => handleSectionLink(e, "contact")}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs font-bold rounded-full tracking-wider hover:bg-white transition-colors whitespace-nowrap"
            >
              LET&apos;S TALK
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1.5 p-2 text-white border border-[#262626] bg-[#141414]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span
                className={`w-5 h-0.5 bg-white transition-transform duration-200 ${
                  mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-white transition-opacity duration-200 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-white transition-transform duration-200 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#262626] p-6 md:hidden flex flex-col gap-3 font-mono-label text-sm tracking-widest"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={
                  item.sectionId
                    ? (e) => handleSectionLink(e, item.sectionId as string)
                    : () => setMobileMenuOpen(false)
                }
                className={`min-h-[44px] flex items-center ${
                  item.active ? "text-[#A3E635]" : "text-[#C8C8C8] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
