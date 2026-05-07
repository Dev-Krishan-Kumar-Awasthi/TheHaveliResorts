"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

const images = [
  { src: "/images/exterior.png", alt: "Resort Exterior", label: "EXTERIOR" },
  { src: "/images/reception.png", alt: "Reception & Bar", label: "RECEPTION" },
  { src: "/images/dining.png", alt: "Fine Dining", label: "DINING" },
  { src: "/images/lounge.png", alt: "Luxury Lounge", label: "LOUNGE" },
  { src: "/images/sitting-area.png", alt: "Sitting Area", label: "LOBBY" },
  { src: "/images/swimming-pool.png", alt: "Swimming Pool", label: "POOL" },
  { src: "/images/hotel-room.png", alt: "Hotel Room", label: "ROOM" },
  { src: "/images/restaurant-food.png", alt: "Vegetarian Food", label: "CUISINE" },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="gallery" className="py-16 md:py-24 relative z-10" ref={ref}>
        <div className="container-custom">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">// Visual Tour</span>
            <h2 className="font-display heading-h2 font-bold text-[var(--text-primary)] mt-3 mb-4">
              Photo <span className="text-[var(--accent)]">Gallery</span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              Take a visual tour of our resort — from the majestic exterior to
              the intimate dining spaces.
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img, i) => {
              const isLarge = i === 0 || i === 3;
              return (
                <motion.div
                  key={img.src}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                    isLarge ? "md:col-span-2 md:row-span-2" : ""
                  }`}
                  style={{ minHeight: isLarge ? "350px" : "200px" }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  onClick={() => setLightbox(i)}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                      <Expand size={20} className="text-white" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-white uppercase">
                      {img.label}
                    </span>
                  </div>

                  {/* Corner label */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/40 backdrop-blur-sm rounded-full">
                    <span className="font-mono text-[9px] font-bold tracking-[0.15em] text-white uppercase">
                      {img.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="modal-overlay"
          onClick={() => setLightbox(null)}
        >
          <motion.div
            className="relative max-w-4xl w-[90%] aspect-video rounded-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              fill
              className="object-cover"
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
            <div className="absolute bottom-4 left-4 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-lg">
              <span className="font-mono text-xs text-white font-bold tracking-wider uppercase">
                {images[lightbox].label} — {lightbox + 1}/{images.length}
              </span>
            </div>

            {/* Nav arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(lightbox > 0 ? lightbox - 1 : images.length - 1);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 flex items-center justify-center text-lg"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(lightbox < images.length - 1 ? lightbox + 1 : 0);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 flex items-center justify-center text-lg"
              aria-label="Next image"
            >
              ›
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}
