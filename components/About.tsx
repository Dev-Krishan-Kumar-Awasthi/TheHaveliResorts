"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Award, Users, Clock, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Award, value: "4.25", label: "Google Rating", suffix: "★" },
  { icon: Users, value: "10K+", label: "Happy Guests" },
  { icon: Clock, value: "24/7", label: "Service" },
  { icon: ShieldCheck, value: "100%", label: "Pure Veg" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-16 md:py-24 relative z-10" ref={ref}>
      <div className="container-custom">
        {/* Stats Strip */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="neu-card p-6 text-center relative screws"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--background)] shadow-[var(--shadow-floating)] flex items-center justify-center">
                <stat.icon size={22} className="text-[var(--accent)]" />
              </div>
              <div className="font-display text-3xl font-bold text-[var(--text-primary)]">
                {stat.value}
                {stat.suffix && (
                  <span className="text-[var(--accent)]">{stat.suffix}</span>
                )}
              </div>
              <p className="font-mono text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--text-muted)] mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="neu-flat p-3 rounded-2xl">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/images/reception.png"
                  alt="The Haveli Resort Reception"
                  fill
                  className="object-cover img-industrial"
                />
                {/* Scanline overlay */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-10"
                  style={{
                    background:
                      "linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%)",
                    backgroundSize: "100% 4px",
                  }}
                />
              </div>
              {/* Label tape */}
              <div className="absolute -bottom-3 left-6 bg-[var(--accent)] text-white px-5 py-1.5 rounded-md shadow-lg transform -rotate-1">
                <span className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase">
                  EST. 2019 — Karera
                </span>
              </div>
            </div>
            {/* Vent Slots */}
            <div className="absolute top-6 right-6 flex gap-1">
              <div className="vent-slot" />
              <div className="vent-slot" />
              <div className="vent-slot" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="section-label">// About The Haveli</span>
            <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-4 mb-8 leading-tight max-w-lg">
              Where Tradition
              <br />
              Meets <span className="text-[var(--accent)]">Luxury</span>
            </h2>
            <div className="space-y-6 text-[var(--text-secondary)] text-lg leading-[1.8] max-w-xl">
              <p>
                The Haveli Resort is a premium getaway located on the Jhansi-Shivpuri Highway in Karera. 
              </p>
              <p>
                We offer modern comfort, elegant interiors, and warm hospitality. Enjoy a great meal at our pure vegetarian restaurant or cool off in our fun swimming pool with water slides.
              </p>
              <p>
                Whether you are relaxing on a road trip, enjoying a family vacation, or planning a grand wedding, we promise you an unforgettable and comfortable stay.
              </p>
            </div>

            {/* Feature Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "AC Restaurant",
                "Swimming Pool",
                "Water Slides",
                "Kids Garden",
                "Event Hall",
                "Highway Access",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-lg neu-recessed font-mono text-[11px] font-bold tracking-wider uppercase text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
