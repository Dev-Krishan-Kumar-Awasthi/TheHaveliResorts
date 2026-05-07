"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Leaf, Clock, Award, Flame } from "lucide-react";

const menuItems = [
  { name: "Paneer Butter Masala", price: "₹280", tag: "BESTSELLER" },
  { name: "Dal Makhani", price: "₹220", tag: "CHEF SPECIAL" },
  { name: "Veg Biryani", price: "₹250", tag: "POPULAR" },
  { name: "Malai Kofta", price: "₹260", tag: "" },
  { name: "Thali Special", price: "₹350", tag: "RECOMMENDED" },
  { name: "Chole Bhature", price: "₹180", tag: "" },
];

export default function Dining() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="dining" className="py-16 md:py-24 relative z-10" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">// Pure Vegetarian</span>
            <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-4 mb-6 leading-tight max-w-lg">
              Exquisite
              <br />
              <span className="text-[var(--accent)]">Dining</span> Experience
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-[1.75] mb-8 max-w-xl">
              Enjoy delicious, 100% pure vegetarian food in our AC restaurant. We serve fresh, tasty North Indian and local dishes every day.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Leaf, label: "100% Pure Veg" },
                { icon: Clock, label: "Breakfast to Dinner" },
                { icon: Award, label: "Premium Quality" },
                { icon: Flame, label: "Fresh & Hot" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl neu-recessed flex items-center justify-center">
                    <f.icon size={18} className="text-[var(--accent)]" />
                  </div>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Menu Preview */}
            <div className="neu-flat p-6 rounded-2xl relative">
              <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-[var(--border-dark)]/30" />
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[var(--border-dark)]/30" />
              
              <h3 className="font-mono text-xs font-bold tracking-[0.15em] text-[var(--accent)] uppercase mb-4 flex items-center gap-2">
                <div className="led led-gold" />
                Popular Menu Items
              </h3>
              <div className="space-y-3">
                {menuItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between py-2 border-b border-[var(--muted)]/50 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {item.name}
                      </span>
                      {item.tag && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--accent)]/10 font-mono text-[8px] font-bold tracking-wider text-[var(--accent)] uppercase">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="neu-flat p-3 rounded-2xl">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/images/dining.png"
                  alt="The Haveli Restaurant Dining"
                  fill
                  className="object-cover img-industrial"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="neu-flat p-2 rounded-xl">
                <div className="relative rounded-lg overflow-hidden aspect-square">
                  <Image
                    src="/images/restaurant-food.png"
                    alt="Pure Vegetarian Food"
                    fill
                    className="object-cover img-industrial"
                  />
                </div>
              </div>
              <div className="neu-flat p-2 rounded-xl">
                <div className="relative rounded-lg overflow-hidden aspect-square">
                  <Image
                    src="/images/lounge.png"
                    alt="Resort Lounge"
                    fill
                    className="object-cover img-industrial"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
