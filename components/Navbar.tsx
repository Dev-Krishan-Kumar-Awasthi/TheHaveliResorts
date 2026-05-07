"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X, Phone, MapPin, Star } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#rooms", label: "Rooms" },
  { href: "#amenities", label: "Amenities" },
  { href: "#dining", label: "Dining" },
  { href: "#gallery", label: "Gallery" },
  { href: "#events", label: "Events" },
  { href: "#booking", label: "Book" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      {/* Top Info Bar */}
      <div className="hidden md:block bg-[var(--background-dark)] text-[var(--text-light)] py-2 px-6 z-50 relative">
        <div className="container-custom flex items-center justify-between">
          <div className="flex items-center gap-6 text-xs font-mono tracking-wide">
            <a href="tel:+919111004003" className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors">
              <Phone size={11} className="text-[var(--accent)]" />
              +91 9111004003
            </a>
            <span className="text-white/20">|</span>
            <a
              href="https://maps.google.com/?q=The+Haveli+Resort+Karera+Shivpuri"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
            >
              <MapPin size={11} className="text-[var(--accent)]" />
              Sirsod Chauraha, Karera, Shivpuri MP
            </a>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono">
            <Star size={11} className="text-[var(--accent)] fill-[var(--accent)]" />
            <span className="text-gray-300">4.25 / 5 · Google Verified</span>
            <span className="w-px h-3 bg-white/20" />
            <div className="flex items-center gap-1.5">
              <div className="led led-green" />
              <span className="text-green-400 text-[10px] font-bold tracking-[0.15em]">OPEN NOW</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--background)]/96 backdrop-blur-2xl shadow-[0_2px_24px_rgba(0,0,0,0.08)] border-b border-[var(--muted)]/40"
            : "bg-[var(--background)]"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-[72px]">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[var(--background-dark)] flex items-center justify-center shadow-[var(--shadow-floating)] group-hover:shadow-[0_0_20px_rgba(212,145,78,0.4)] transition-all duration-400">
                <Image src="/images/logo.png" alt="The Haveli Resort Logo" fill className="object-cover" />
                <div className="absolute -top-0.5 -right-0.5 z-10 led led-gold" />
              </div>
              <div className="leading-none">
                <p className="font-display text-[19px] font-bold tracking-tight text-[var(--text-primary)]">The Haveli</p>
                <span className="font-mono text-[9.5px] font-bold tracking-[0.22em] text-[var(--accent)] uppercase">Resort & Restaurant</span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-2 lg:gap-4 xl:gap-6 justify-center flex-1 mx-4">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-all duration-200 ${
                      isActive
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--muted)]/50"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[var(--accent)]"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right CTAs */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+919111004003"
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg neu-button text-sm font-medium text-[var(--text-primary)]"
              >
                <Phone size={14} className="text-[var(--accent)]" />
                <span className="font-mono text-xs font-bold">Call</span>
              </a>
              <a
                href="#booking"
                className="hidden sm:inline-flex neu-button-accent px-5 py-2.5 text-xs font-bold tracking-[0.1em] uppercase rounded-lg"
              >
                Book Now
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden neu-button p-2.5 rounded-xl"
                aria-label="Toggle menu"
                id="mobile-menu-toggle"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isOpen ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="lg:hidden overflow-hidden bg-[var(--background)] border-t border-[var(--muted)]/50"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => {
                  const id = link.href.replace("#", "");
                  const isActive = activeSection === id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[var(--accent)]/8 text-[var(--accent)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--muted)]/40"
                      }`}
                    >
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />}
                      {link.label}
                    </a>
                  );
                })}
                <div className="pt-2 grid grid-cols-2 gap-3">
                  <a
                    href="tel:+919111004003"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl neu-button text-sm font-bold text-[var(--text-primary)]"
                  >
                    <Phone size={15} className="text-[var(--accent)]" /> Call
                  </a>
                  <a
                    href="#booking"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center neu-button-accent py-3 text-xs font-bold tracking-[0.1em] uppercase rounded-xl"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
