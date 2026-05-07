"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const slides = [
  '/images/exterior.png',
  '/images/hotel-room.png',
  '/images/Perfect-Venue.png',
  '/images/dining.png'
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-[100vh] lg:min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      {/* Background Slideshow */}
      {slides.map((slide, index) => (
        <div
          key={slide}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out z-0 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          style={{
            backgroundImage: `url(${slide})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover'
          }}
        />
      ))}

      {/* Rich layered gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1008]/90 via-[#1a1008]/40 to-black/30 z-0" />

      {/* Content */}
      <div className="relative z-10 container-custom flex flex-col items-center text-center mt-0 lg:mt-[-10vh] px-4">
        
        {/* Main Headline */}
        <motion.h1
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight mb-8 drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Where the Highway
          <br />
          Meets Luxury
        </motion.h1>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap justify-center gap-5 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <a
            href="#booking"
            className="neu-button-accent px-10 py-4 text-[15px] md:text-base font-bold tracking-[0.08em] uppercase rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition-transform"
          >
            Book Your Stay
          </a>
          <a
            href="https://wa.me/919893748655?text=Hi%20I%20want%20to%20know%20more%20about%20The%20Haveli%20Resort"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-10 py-4 text-[15px] md:text-base font-bold tracking-[0.08em] uppercase rounded-full text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:scale-105"
            style={{ border: "1px solid rgba(255,255,255,0.3)" }}
          >
            {/* Whatsapp icon */}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-green-400">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Floating Bottom Widget */}
      <motion.div 
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 md:gap-y-0 bg-[#2c2417]/85 backdrop-blur-md rounded-2xl md:rounded-[1.5rem] p-5 md:p-6 shadow-2xl border" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <div className="flex flex-col items-center justify-center text-center border-r-0 md:border-r border-white/10 pb-4 md:pb-0">
            <span className="font-display text-2xl md:text-3xl text-[var(--accent)] mb-1">4.25</span>
            <span className="font-mono text-[9px] md:text-[11px] font-bold text-gray-300 uppercase tracking-widest">Google Rating</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-r-0 md:border-r border-white/10 pb-4 md:pb-0">
            <span className="font-display text-2xl md:text-3xl text-[var(--accent)] mb-1">10K+</span>
            <span className="font-mono text-[9px] md:text-[11px] font-bold text-gray-300 uppercase tracking-widest">Happy Guests</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center border-r-0 md:border-r border-white/10 pt-4 md:pt-0 border-t md:border-t-0">
            <span className="font-display text-2xl md:text-3xl text-[var(--accent)] mb-1">24/7</span>
            <span className="font-mono text-[9px] md:text-[11px] font-bold text-gray-300 uppercase tracking-widest">Service</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center pt-4 md:pt-0 border-t border-white/10 md:border-t-0">
            <span className="font-display text-2xl md:text-3xl text-[var(--accent)] mb-1">100%</span>
            <span className="font-mono text-[9px] md:text-[11px] font-bold text-gray-300 uppercase tracking-widest">Pure Veg</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
