"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Heart, Cake, Briefcase, Music, PartyPopper, Camera } from "lucide-react";

const events = [
  {
    icon: Heart,
    title: "Weddings",
    description: "Beautiful decor, great food, and full management for your big day.",
  },
  {
    icon: Cake,
    title: "Birthday Parties",
    description: "Fun custom packages and spaces for birthday parties.",
  },
  {
    icon: PartyPopper,
    title: "Anniversaries",
    description: "Celebrate special milestones in our elegant banquet hall.",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    description: "Meeting spaces with good seating, equipment, and food.",
  },
  {
    icon: Music,
    title: "Cultural Programs",
    description: "Large event areas with sound systems for performances.",
  },
  {
    icon: Camera,
    title: "Pre-Wedding Shoots",
    description: "Beautiful resort views for your pre-wedding photos.",
  },
];

export default function Events() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="events" className="py-16 md:py-24 relative z-10" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="neu-flat p-3 rounded-2xl relative">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <Image
                 src="/images/Perfect-Venue.png"
                  alt="Events at The Haveli Resort"
                  fill
                  className="object-cover img-industrial"
                />
              </div>
              {/* Decorative tape label */}
              <div className="absolute -top-3 right-6 bg-[var(--accent)] text-white px-5 py-1.5 rounded-md shadow-lg transform rotate-2">
                <span className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase">
                  Events & Weddings
                </span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="section-label">// Celebrations</span>
            <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-4 mb-6 leading-tight max-w-lg">
              Perfect Venue for
              <br />
              <span className="text-[var(--accent)]">Special</span> Occasions
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-[1.75] mb-8 max-w-xl">
              We host everything from small family parties to grand weddings. Our team will handle all the details to make your event perfect.
            </p>

            {/* Events Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {events.map((event, i) => (
                <motion.div
                  key={event.title}
                  className="flex items-start gap-3 p-4 rounded-xl hover:bg-[var(--muted)]/30 transition-colors group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <div className="w-10 h-10 rounded-lg neu-recessed flex items-center justify-center shrink-0 group-hover:shadow-[var(--shadow-glow)] transition-shadow">
                    <event.icon size={18} className="text-[var(--accent)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[var(--text-primary)] mb-1">
                      {event.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href="#booking"
              className="inline-flex neu-button-accent px-8 py-4 text-xs font-bold tracking-[0.1em] uppercase rounded-xl mt-8"
            >
              Enquire for Events
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
