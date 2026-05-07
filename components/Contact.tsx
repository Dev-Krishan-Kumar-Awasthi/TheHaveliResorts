"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  ExternalLink,
} from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 9893748655", "+91 7394044769"],
    action: "tel:+919893748655",
    actionLabel: "Call Now",
  },
  {
    icon: MapPin,
    title: "Location",
    lines: [
      "Amola, Sirsod Chauraha",
      "Jhansi-Shivpuri Highway",
      "Karera, Shivpuri, MP 473660",
    ],
    action:
      "https://maps.google.com/?q=The+Haveli+Resort+Karera+Shivpuri",
    actionLabel: "Get Directions",
  },
  {
    icon: Clock,
    title: "Hours",
    lines: [
      "Restaurant: 7 AM – 11 PM",
      "Pool: 9 AM – 6 PM",
      "Reception: 24/7",
    ],
    action: null,
    actionLabel: "",
  },
  {
    icon: Mail,
    title: "Online",
    lines: ["Instagram: @thehaveli.resort", "Facebook: TheHaveliResort"],
    action: "#",
    actionLabel: "Follow Us",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-16 md:py-24 relative z-10" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Get in Touch</span>
          <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-3 mb-4">
            Contact <span className="text-[var(--accent)]">Us</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            We&apos;d love to hear from you. Reach out for reservations, event
            inquiries, or any questions about your stay.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                className="neu-card p-6 relative"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {/* Screw dots */}
                <div className="absolute top-3 left-3 w-1.5 h-1.5 rounded-full bg-[var(--border-dark)]/30" />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[var(--border-dark)]/30" />

                <div className="w-12 h-12 rounded-xl bg-[var(--background)] shadow-[var(--shadow-floating)] flex items-center justify-center mb-4">
                  <info.icon size={22} className="text-[var(--accent)]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1 mb-4">
                  {info.lines.map((line) => (
                    <p
                      key={line}
                      className="text-sm text-[var(--text-secondary)]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
                {info.action && (
                  <a
                    href={info.action}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--accent)] text-sm font-semibold hover:underline"
                  >
                    {info.actionLabel}
                    <ExternalLink size={12} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>

          {/* Map */}
          <motion.div
            className="neu-flat p-3 rounded-2xl"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative rounded-xl overflow-hidden h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.0!2d78.1!3d25.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39774f000a513a43%3A0x5d935f063dd0b21c!2sThe%20Haveli%20Resort!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Haveli Resort Location Map"
              />
              {/* Map overlay label */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                <Navigation size={14} className="text-[var(--accent)]" />
                <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--text-primary)] uppercase">
                  Sirsod Chauraha, Karera
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Action Bar */}
        <motion.div
          className="mt-16 grid sm:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <a
            href="tel:+919893748655"
            className="neu-button flex items-center justify-center gap-3 py-5 px-6 rounded-xl group"
          >
            <Phone
              size={20}
              className="text-[var(--accent)] group-hover:scale-110 transition-transform"
            />
            <span className="font-bold text-sm text-[var(--text-primary)]">
              Call to Reserve
            </span>
          </a>
          <a
            href="https://wa.me/919893748655"
            target="_blank"
            rel="noopener noreferrer"
            className="neu-button-accent flex items-center justify-center gap-3 py-5 px-6 rounded-xl"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              className="text-white"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="font-bold text-sm">WhatsApp Us</span>
          </a>
          <a
            href="https://maps.google.com/?q=The+Haveli+Resort+Karera+Shivpuri"
            target="_blank"
            rel="noopener noreferrer"
            className="neu-button flex items-center justify-center gap-3 py-5 px-6 rounded-xl group"
          >
            <Navigation
              size={20}
              className="text-[var(--accent)] group-hover:scale-110 transition-transform"
            />
            <span className="font-bold text-sm text-[var(--text-primary)]">
              Get Directions
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
