"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Leaf,
  Waves,
  MapPin,
  Trophy,
  Baby,
  Clock,
  Heart,
  ChefHat,
} from "lucide-react";

const reasons = [
  {
    icon: MapPin,
    tag: "LOCATION",
    title: "Prime Highway Location",
    description:
      "Easy to reach on the Jhansi-Shivpuri Highway with plenty of safe parking for all vehicles.",
    highlight: "2 min from Sirsod Chauraha",
  },
  {
    icon: Leaf,
    tag: "PURE VEG",
    title: "100% Vegetarian Excellence",
    description:
      "We serve delicious, 100% pure vegetarian North Indian and local dishes made from fresh ingredients.",
    highlight: "No non-veg items ever served",
  },
  {
    icon: Waves,
    tag: "RECREATION",
    title: "Swimming Pool & Water Slides",
    description:
      "Enjoy our large swimming pool and fun water slides. Perfect for kids and family relaxation.",
    highlight: "Adults + Kids zones",
  },
  {
    icon: Trophy,
    tag: "RATED 4.25★",
    title: "Verified Google Excellence",
    description:
      "Our guests love us! We deliver clean rooms, great food, and excellent service every time.",
    highlight: "500+ verified reviews",
  },
  {
    icon: Baby,
    tag: "FAMILY FIRST",
    title: "Child-Friendly & Safe",
    description:
      "We offer safe gardens and large family rooms, making us the best choice for family stays.",
    highlight: "Safe play garden included",
  },
  {
    icon: ChefHat,
    tag: "EVENTS",
    title: "Complete Event Management",
    description:
      "We handle everything for your weddings and parties, from beautiful decorations to tasty food.",
    highlight: "Capacity up to 500 guests",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 md:py-24 relative z-10 overflow-hidden" ref={ref}>
      {/* Subtle bg pattern */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--border-dark) 1px, transparent 1px), linear-gradient(90deg, var(--border-dark) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label flex items-center justify-center gap-2">
            <Heart size={12} className="text-[var(--accent)]" />
            // Why Guests Love Us
          </span>
          <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-4 mb-5 leading-tight">
            6 Reasons to Choose
            <br />
            <span className="text-[var(--accent)]">The Haveli Resort</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg leading-[1.75] max-w-2xl mx-auto">
            We don&apos;t just provide a stay — we deliver a complete experience that
            makes you want to come back again and again.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className="group relative neu-card p-4 sm:p-8 overflow-hidden h-full flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Tag */}
              <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[var(--accent)] uppercase mb-4 block">
                // {r.tag}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[var(--background)] shadow-[var(--shadow-floating)] flex items-center justify-center mb-5 group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-glow)] transition-all duration-300">
                <r.icon size={26} className="text-[var(--accent)]" />
              </div>

              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-3 leading-tight">
                {r.title}
              </h3>
              <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed mb-6 flex-grow">
                {r.description}
              </p>

              {/* Highlight pill */}
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--accent)]/8 border border-[var(--accent)]/15 mt-auto">
                <Clock size={12} className="text-[var(--accent)]" />
                <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--accent)] uppercase">
                  {r.highlight}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
