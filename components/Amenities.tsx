"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Waves,
  UtensilsCrossed,
  Baby,
  PartyPopper,
  Car,
  Wifi,
  Wind,
  ShieldCheck,
} from "lucide-react";

const amenities = [
  {
    icon: Waves,
    title: "Swimming Pool",
    description:
      "Crystal-clear pool with water slides for adults and kids. The perfect way to cool off and enjoy a refreshing dip.",
    tag: "HIGHLIGHT",
  },
  {
    icon: UtensilsCrossed,
    title: "Pure Veg Restaurant",
    description:
      "Air-conditioned dining hall serving exquisite vegetarian breakfast, lunch, and dinner with authentic flavors.",
    tag: "AC DINING",
  },
  {
    icon: Baby,
    title: "Kids Play Zone",
    description:
      "Safe, supervised garden and play area designed for children with slides, swings, and open space.",
    tag: "FAMILY",
  },
  {
    icon: PartyPopper,
    title: "Event & Wedding Hall",
    description:
      "Spacious banquet hall perfect for weddings, anniversaries, birthday parties, and corporate events.",
    tag: "EVENTS",
  },
  {
    icon: Car,
    title: "Ample Parking",
    description:
      "Large, secure parking area right on the highway for cars, buses, and all vehicle types.",
    tag: "SECURE",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description:
      "High-speed internet throughout the resort to keep you connected during your stay.",
    tag: "CONNECTED",
  },
  {
    icon: Wind,
    title: "Full AC Rooms",
    description:
      "Temperature-controlled rooms with modern air conditioning for year-round comfort.",
    tag: "COMFORT",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Security",
    description:
      "Round-the-clock security with CCTV surveillance ensuring the safety of all our guests.",
    tag: "SAFE",
  },
];

export default function Amenities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="amenities"
      className="py-16 md:py-24 relative z-10 bg-[var(--background-dark)]"
      ref={ref}
    >
      {/* Top Divider */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// World-Class Facilities</span>
          <h2 className="font-display heading-h2 font-bold text-white mt-4 mb-5 leading-tight">
            Resort <span className="text-[var(--accent)]">Amenities</span>
          </h2>
          <p className="text-gray-400 text-lg leading-[1.75] max-w-2xl mx-auto">
            Every detail is crafted for your comfort. From our refreshing
            swimming pool to our pure veg dining — we deliver excellence.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-stretch">
          {amenities.map((amenity, i) => (
            <motion.div
              key={amenity.title}
              className="group relative rounded-2xl bg-[#3a3228]/60 backdrop-blur-sm border border-white/5 p-4 sm:p-6 hover:border-[var(--accent)]/30 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              {/* Tag */}
              <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-[var(--accent)]/70 uppercase">
                {amenity.tag}
              </span>

              {/* Icon Housing */}
              <div className="w-14 h-14 mt-3 mb-4 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center group-hover:bg-[var(--accent)]/20 transition-colors duration-300">
                <amenity.icon
                  size={26}
                  className="text-[var(--accent)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300"
                />
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-3">
                {amenity.title}
              </h3>
              <p className="text-[15px] text-gray-400 leading-relaxed flex-grow">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
