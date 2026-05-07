"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is the swimming pool open for day visitors?",
    a: "Yes! We offer Day Pool Passes at ₹499 per person. The pool is open from 9 AM to 6 PM. Water slides are included. Prior booking is recommended on weekends and holidays.",
  },
  {
    q: "Do you serve non-vegetarian food?",
    a: "No. The Haveli Resort is a 100% Pure Vegetarian Resort and Restaurant. We proudly serve only vegetarian food — prepared fresh with quality ingredients. No non-veg items are ever served on our premises.",
  },
  
  {
    q: "Can I book the resort for a wedding or big event?",
    a: "Absolutely! Our event hall accommodates up to 500 guests. We offer complete event management including décor, catering, lighting, and coordination. Contact us on WhatsApp at +91 9893748655 for event packages and pricing.",
  },
  {
    q: "How far is The Haveli Resort from Shivpuri city?",
    a: "We are located on the Jhansi-Shivpuri Highway, approximately 35 km from Shivpuri city and 45 km from Jhansi. We are right at Sirsod Chauraha, Amola, Karera — very easy to find on Google Maps.",
  },
  {
    q: "Do you provide food for large highway bus groups?",
    a: "Yes! We regularly serve large groups including school trips, family buses, and corporate travel groups. Our large AC dining hall can seat 100+ guests at a time. Call ahead for group booking arrangements.",
  },
  {
    q: "What is the check-in and check-out time?",
    a: "Standard check-in is 12:00 PM and check-out is 11:00 AM. Early check-in and late check-out can be arranged subject to availability. Please mention your requirement at the time of booking.",
  },
  {
    q: "Is parking available for cars and buses?",
    a: "Yes, we have a large and secure parking area that comfortably accommodates cars, SUVs, mini-buses, and large buses. Parking is free for all our dining and room guests.",
  },
  {
    q: "How do I confirm my booking?",
    a: "The easiest way is to WhatsApp us at +91 9893748655 or call +91 7394044769. You can also fill the booking form below and we will confirm within 30 minutes. No advance payment is required for most bookings.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 relative z-10 bg-[var(--background-dark)] flex flex-col items-center" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-30" />

      <div className="container-custom max-w-3xl">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label flex items-center justify-center gap-2">
            <HelpCircle size={12} />
            // Frequently Asked Questions
          </span>
          <h2 className="font-display heading-h2 font-bold text-white mt-3 mb-4">
            Got <span className="text-[var(--accent)]">Questions?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Everything you need to know before your visit to The Haveli Resort.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="rounded-xl overflow-hidden"
              style={{
                background: "rgba(58,50,40,0.7)",
                border: open === i
                  ? "1px solid rgba(212,145,78,0.35)"
                  : "1px solid rgba(255,255,255,0.05)",
                transition: "border-color 0.3s",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={open === i}
              >
                <span
                  className={`font-semibold text-base leading-snug transition-colors duration-300 ${
                    open === i ? "text-[var(--accent)]" : "text-white"
                  }`}
                >
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0"
                >
                  <ChevronDown
                    size={20}
                    className={open === i ? "text-[var(--accent)]" : "text-gray-500"}
                  />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-gray-400 leading-relaxed text-sm md:text-base">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-500 text-sm mb-4">Still have questions?</p>
          <a
            href="https://wa.me/919893748655?text=Hi%20I%20have%20a%20question%20about%20The%20Haveli%20Resort"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-[var(--background-dark)] transition-all duration-300 hover:opacity-90"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))" }}
          >
            Ask us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
