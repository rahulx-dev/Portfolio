"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Navigation() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        setScrolled(currentScrollY > 24);

        if (currentScrollY > 90 && currentScrollY > lastScrollY.current + 4) {
          setVisible(false);
          setMobileMenuOpen(false);
        } else if (currentScrollY < lastScrollY.current - 4 || currentScrollY <= 90) {
          setVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking = false;
      });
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

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    const el = document.getElementById("contact");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { href: "/projects", label: "PROJECTS", active: pathname.startsWith("/projects") },
    { href: "/products", label: "PRODUCTS", active: pathname.startsWith("/products") },
  ];

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { y: -16, opacity: 0.9 }}
        animate={{
          y: visible ? 0 : -90,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-colors duration-300 border-b ${
          scrolled
            ? "bg-[#0A0A0A]/85 backdrop-blur-md border-[#262626]"
            : "bg-[#0A0A0A]/95 border-transparent"
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 h-full flex items-center justify-between"
        >
          <Link
            href="/"
            className="font-heading text-[20px] font-bold tracking-tight text-white hover:opacity-90 transition-opacity min-h-[44px] inline-flex items-center"
          >
            LUCKYX<span className="text-[#A3E635]">DEV</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative min-h-[44px] inline-flex items-center font-mono-label text-[13px] tracking-widest transition-colors ${
                  item.active ? "text-[#A3E635]" : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {item.label}
                {item.active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-2 left-0 right-0 h-[2px] bg-[#A3E635]"
                  />
                )}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={handleContactClick}
              className="nav-link min-h-[44px] inline-flex items-center text-[13px] tracking-widest text-[#A3A3A3] hover:text-white"
            >
              CONTACT
            </Link>

            <MagneticButton>
              <Link
                href="/#contact"
                onClick={handleContactClick}
                className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-[13px] font-bold rounded-full tracking-wider transition-colors duration-200"
              >
                <span>LET&apos;S TALK</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </Link>
            </MagneticButton>
          </div>

          <div className="flex md:hidden items-center gap-3">
            <Link
              href="/#contact"
              onClick={handleContactClick}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-[#A3E635] text-[#0A0A0A] font-mono-label text-xs font-bold rounded-full tracking-wider hover:bg-white transition-colors"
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
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#262626] p-6 md:hidden flex flex-col gap-4 font-mono-label text-sm tracking-widest"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex items-center ${
                  item.active ? "text-[#A3E635]" : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={handleContactClick}
              className="min-h-[44px] flex items-center text-[#A3A3A3] hover:text-white"
            >
              CONTACT
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
