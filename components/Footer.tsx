"use client";

import {
  Phone,
  MapPin,
  Mail,
  Globe,
  Share2,
  ArrowUp,
  Heart,
  ExternalLink,
} from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Rooms & Suites", href: "#rooms" },
    { label: "Dining", href: "#dining" },
    { label: "Gallery", href: "#gallery" },
    { label: "Book Now", href: "#booking" },
  ],
  Services: [
    { label: "Swimming Pool", href: "#amenities" },
    { label: "Restaurant", href: "#dining" },
    { label: "Event Hall", href: "#events" },
    { label: "Wedding Venue", href: "#events" },
    { label: "Kids Zone", href: "#amenities" },
    { label: "Parking", href: "#amenities" },
  ],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[var(--background-dark)] text-white relative z-10">
      {/* Top Divider */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40" />

      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                <span className="font-display text-[var(--accent)] text-xl font-bold">
                  H
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold leading-none">
                  The Haveli
                </h3>
                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[var(--accent)] uppercase">
                  Resort & Restaurant
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your luxury destination on the Jhansi-Shivpuri Highway. 
              Premium rooms, pure veg dining, swimming pool, and event 
              spaces for unforgettable experiences.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Share2, href: "#", label: "Instagram" },
                { icon: Globe, href: "#", label: "Facebook" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[var(--accent)]/20 hover:text-[var(--accent)] transition-all duration-300"
                >
                  <s.icon size={18} />
                </a>
              ))}
              <a
                href="https://www.google.com/travel/hotels/entity/CgoInOTC7uPg18ldEAE/overview"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Hotels"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[var(--accent)]/20 hover:text-[var(--accent)] transition-all duration-300"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-mono text-xs font-bold tracking-[0.15em] text-[var(--accent)] uppercase mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-[var(--accent)] transition-colors duration-200 flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[var(--accent)]/40" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h4 className="font-mono text-xs font-bold tracking-[0.15em] text-[var(--accent)] uppercase mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+919111004003"
                className="flex items-start gap-3 text-gray-400 text-sm hover:text-[var(--accent)] transition-colors group"
              >
                <Phone
                  size={16}
                  className="text-[var(--accent)] mt-0.5 shrink-0"
                />
                <div>
                  <p>+91 9111004003</p>
                </div>
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin
                  size={16}
                  className="text-[var(--accent)] mt-0.5 shrink-0"
                />
                <p>
                  Amola, Sirsod Chauraha,
                  <br />
                  Jhansi-Shivpuri Highway,
                  <br />
                  Karera, Shivpuri, MP 473660
                </p>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-[var(--accent)] shrink-0" />
                <p>info@thehaveliresort.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-mono tracking-wider text-center md:text-left">
            © {new Date().getFullYear()} The Haveli Resort, Karera. All rights
            reserved.
          </p>
          <div className="flex flex-col items-center md:items-end gap-1 text-gray-500 text-[10px] font-mono tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <span>Design & Developed by</span>
              <span className="text-[var(--accent)] font-bold">Krishan Kumar Awasthi</span>
            </div>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[var(--accent)]/20 hover:text-[var(--accent)] transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
