"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Family Trip",
    rating: 5,
    text: "Amazing experience! The rooms were beautiful and clean. The swimming pool was the highlight for our kids. Pure veg food was delicious. Highly recommended for families!",
    initials: "RS",
  },
  {
    name: "Priya Gupta",
    role: "Wedding Anniversary",
    text: "We celebrated our anniversary here and the staff made it so special. The ambience is premium, the food was exceptional. The Haveli truly is a gem on the highway!",
    rating: 5,
    initials: "PG",
  },
  {
    name: "Amit Jain",
    role: "Business Traveler",
    text: "Stopped here during my highway journey and was pleasantly surprised. Clean rooms, great AC restaurant, and very warm hospitality. Will definitely come back!",
    rating: 4,
    initials: "AJ",
  },
  {
    name: "Sunita Patel",
    role: "Birthday Party",
    text: "Hosted my son's birthday party here. The garden space is beautiful and the team helped with all the arrangements. The kids absolutely loved the water slides!",
    rating: 5,
    initials: "SP",
  },
  {
    name: "Deepak Verma",
    role: "Weekend Getaway",
    text: "A perfect getaway from city life. The resort has a peaceful environment, excellent food, and the pool is very well maintained. Great value for money.",
    rating: 4,
    initials: "DV",
  },
  {
    name: "Meena Agrawal",
    role: "Family Dinner",
    text: "The restaurant is outstanding — pure vegetarian food that tastes homemade yet premium. The marble interiors and chandeliers add a royal touch. Love this place!",
    rating: 5,
    initials: "MA",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? testimonials : testimonials.slice(0, 3);

  return (
    <section className="py-16 md:py-24 relative z-10 bg-[var(--background-dark)]" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Guest Reviews</span>
          <h2 className="font-display heading-h2 font-bold text-white mt-3 mb-4">
            What Our <span className="text-[var(--accent)]">Guests</span> Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from the families,
            travelers, and couples who have experienced The Haveli.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {displayed.map((t, i) => (
            <motion.div
              key={t.name}
              className="relative rounded-2xl bg-[#3a3228]/60 backdrop-blur-sm border border-white/5 p-5 sm:p-6 group hover:border-[var(--accent)]/30 transition-all duration-300"
              style={{ transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)` }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              {/* Push Pin */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[var(--accent)] shadow-[0_2px_8px_rgba(200,149,62,0.4)]">
                <div className="absolute top-1 left-1.5 w-2 h-1.5 rounded-full bg-white/40" />
              </div>

              {/* Quote Icon */}
              <Quote size={24} className="text-[var(--accent)]/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    size={14}
                    className={`${
                      si < t.rating
                        ? "text-[var(--accent)] fill-[var(--accent)]"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>

              <p className="text-gray-300 text-base leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs font-mono">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More */}
        {!showAll && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-3 rounded-xl border border-white/20 text-white font-mono text-xs font-bold tracking-[0.1em] uppercase hover:border-[var(--accent)]/50 hover:text-[var(--accent)] transition-all"
            >
              View All Reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
