"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  Bed,
  Wifi,
  Wind,
  Tv,
  ShowerHead,
  Coffee,
  Users,
  Check,
} from "lucide-react";

const rooms = [
  {
    name: "Deluxe Room",
    description:
      "Comfortable AC room for couples and solo travelers.",
    price: "₹2,499",
    per: "/ night",
    image: "/images/hotel-room.png",
    capacity: "2 Guests",
    amenities: ["King Bed", "AC", "Wi-Fi", "TV", "Attached Bath"],
    popular: false,
  },
  {
    name: "Premium Suite",
    description:
      "Large suite with living area and garden views for ultimate luxury.",
    price: "₹4,999",
    per: "/ night",
    image: "/images/sitting-area.png",
    capacity: "4 Guests",
    amenities: ["2 King Beds", "AC", "Wi-Fi", "TV", "Living Area", "Mini Bar"],
    popular: true,
  },
  {
    name: "Family Room",
    description:
      "Extra space and child-friendly amenities for your family.",
    price: "₹3,499",
    per: "/ night",
    image: "/images/lounge.png",
    capacity: "4 Guests",
    amenities: ["Twin Beds", "AC", "Wi-Fi", "TV", "Kids Play"],
    popular: false,
  },
];

const amenityIcons: Record<string, React.ElementType> = {
  "King Bed": Bed,
  "2 King Beds": Bed,
  "Twin Beds": Bed,
  AC: Wind,
  "Wi-Fi": Wifi,
  TV: Tv,
  "Attached Bath": ShowerHead,
  "Living Area": Coffee,
  "Mini Bar": Coffee,
  "Kids Play": Users,
};

export default function Rooms() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeRoom, setActiveRoom] = useState(1);

  return (
    <section id="rooms" className="py-16 md:py-24 relative z-10" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Accommodation</span>
          <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-4 mb-5 leading-tight">
            Our <span className="text-[var(--accent)]">Rooms</span> & Suites
          </h2>
          <p className="text-[var(--text-secondary)] text-lg leading-[1.75] max-w-2xl mx-auto">
            Relax in our beautiful and comfortable rooms, featuring modern amenities and Haveli charm.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              className={`neu-card relative overflow-hidden group cursor-pointer ${activeRoom === i
                  ? "ring-2 ring-[var(--accent)] ring-offset-4 ring-offset-[var(--background)]"
                  : ""
                }`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              onClick={() => setActiveRoom(i)}
            >
              {/* Popular Badge */}
              {room.popular && (
                <div className="absolute top-4 right-4 z-20 bg-[var(--accent)] text-white px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-wider uppercase shadow-lg">
                  Popular Choice
                </div>
              )}

              {/* Screws */}
              <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-[var(--border-dark)]/30" />
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[var(--border-dark)]/30" />

              {/* Image */}
              <div className="relative h-56 overflow-hidden rounded-t-[var(--radius-lg)]">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-dark)]/60 to-transparent" />
                {/* Capacity */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Users size={12} className="text-white" />
                  <span className="font-mono text-[10px] text-white font-bold">
                    {room.capacity}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
                  {room.name}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity] || Check;
                    return (
                      <span
                        key={amenity}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--muted)]/50 text-[var(--text-secondary)]"
                      >
                        <Icon size={12} />
                        <span className="font-mono text-[9px] font-bold tracking-wider uppercase">
                          {amenity}
                        </span>
                      </span>
                    );
                  })}
                </div>

                {/* Price + CTA */}
                <div className="flex items-end justify-between pt-4 border-t border-[var(--muted)]">
                  <div>
                    <span className="font-display text-2xl font-bold text-[var(--accent)]">
                      {room.price}
                    </span>
                    <span className="text-sm text-[var(--text-muted)]">
                      {room.per}
                    </span>
                  </div>
                  <a
                    href="#booking"
                    className="neu-button-accent px-5 py-2.5 text-[10px] font-bold tracking-[0.15em] uppercase rounded-lg"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
