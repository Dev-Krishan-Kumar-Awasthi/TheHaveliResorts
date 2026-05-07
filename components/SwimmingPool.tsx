"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Waves, SlidersHorizontal, Umbrella, Sun } from "lucide-react";

export default function SwimmingPool() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-24 relative z-10 overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-blue-50/20 to-[var(--background)]" />

      <div className="container-custom relative">
        {/* Full width image card */}
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-16 neu-flat p-2"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[21/9]">
            <Image
              src="/images/swimming-pool.png"
              alt="Swimming Pool at The Haveli Resort"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-dark)]/70 via-transparent to-transparent" />

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-center">
              <motion.div
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="led led-gold" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[var(--accent)] uppercase">
                    Premium Facility
                  </span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-3">
                  Swimming <span className="text-[var(--accent)]">Pool</span> &<br />
                  Water Slides
                </h2>
                <p className="text-gray-300 max-w-xl text-lg mx-auto">
                  Dive into crystal-clear waters and enjoy thrilling water slides 
                  — fun for the whole family!
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              icon: Waves,
              title: "Large Pool",
              desc: "Spacious swimming area with separate zones for adults and children.",
            },
            {
              icon: SlidersHorizontal,
              title: "Water Slides",
              desc: "Exciting water slides that deliver thrills for all age groups.",
            },
            {
              icon: Umbrella,
              title: "Poolside Lounge",
              desc: "Comfortable loungers and shaded seating around the pool area.",
            },
            {
              icon: Sun,
              title: "Seasonal Hours",
              desc: "Pool open during peak hours with lifeguard supervision.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="neu-card p-6 relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-[var(--accent)]/10 transition-colors">
                <item.icon
                  size={24}
                  className="text-blue-500 group-hover:text-[var(--accent)] transition-colors"
                />
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
