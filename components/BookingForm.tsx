"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Calendar,
  Users,
  Moon,
  BedDouble,
  Phone,
  User,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
} from "lucide-react";

const roomTypes = [
  { value: "deluxe", label: "Deluxe Room", price: 2499 },
  { value: "premium", label: "Premium Suite", price: 4999 },
  { value: "family", label: "Family Room", price: 3499 },
  { value: "pool-pass", label: "Day Pool Pass (per person)", price: 499 },
  { value: "event", label: "Event Hall Enquiry", price: 0 },
];

interface FormData {
  name: string;
  phone: string;
  checkin: string;
  checkout: string;
  guests: string;
  roomType: string;
  message: string;
}

function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

function getNights(checkin: string, checkout: string) {
  if (!checkin || !checkout) return 0;
  const diff = new Date(checkout).getTime() - new Date(checkin).getTime();
  return Math.max(0, Math.ceil(diff / 86400000));
}

export default function BookingForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "2",
    roomType: "deluxe",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selected = roomTypes.find((r) => r.value === formData.roomType);
  const nights = getNights(formData.checkin, formData.checkout);
  const estimatedPrice =
    selected && selected.price > 0 && formData.roomType !== "pool-pass"
      ? selected.price * Math.max(nights, 1)
      : selected?.price ?? 0;
  const showEstimate = selected && selected.price > 0 && formData.roomType !== "event";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    if (formData.phone.trim().length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const roomLabel = selected?.label ?? formData.roomType;
    const nightsText = nights > 0 ? `${nights} night(s)` : "Day visit";
    const priceText = showEstimate ? `₹${estimatedPrice.toLocaleString("en-IN")}` : "To be discussed";

    const msg =
      `🏨 *Booking Request — The Haveli Resort*%0A%0A` +
      `👤 *Name:* ${formData.name}%0A` +
      `📞 *Phone:* ${formData.phone}%0A%0A` +
      `📅 *Check-in:* ${formData.checkin || "Flexible"}%0A` +
      `📅 *Check-out:* ${formData.checkout || "Flexible"}%0A` +
      `🌙 *Stay:* ${nightsText}%0A` +
      `👥 *Guests:* ${formData.guests}%0A` +
      `🛏️ *Room Type:* ${roomLabel}%0A` +
      `💰 *Estimated Total:* ${priceText}%0A%0A` +
      `💬 *Special Request:* ${formData.message || "None"}`;

    window.open(`https://wa.me/919893748655?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="booking" className="py-16 md:py-24 relative z-10" ref={ref}>
      <div className="container-custom flex flex-col items-center">
        <div className="w-full max-w-[900px]">

        {/* WhatsApp prompt above form */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 p-4 rounded-2xl"
          style={{ background: "rgba(39,174,96,0.08)", border: "1px solid rgba(39,174,96,0.2)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-[var(--text-primary)] text-sm">Prefer quick booking?</p>
              <p className="text-xs text-[var(--text-secondary)]">Most guests book directly via WhatsApp for instant confirmation.</p>
            </div>
          </div>
          <a
            href="https://wa.me/919893748655?text=Hi%20I%20want%20to%20book%20a%20room%20at%20The%20Haveli%20Resort"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-green-500 text-white text-sm font-bold hover:bg-green-600 transition-colors"
          >
            WhatsApp Directly
          </a>
        </motion.div>

        <motion.div
          className="neu-flat p-8 md:p-10 rounded-3xl relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {/* Corner screws */}
          {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos) => (
            <div key={pos} className={`absolute ${pos} w-2 h-2 rounded-full bg-[var(--border-dark)]/25`} />
          ))}

          {/* Header */}
          <div className="text-center mb-10">
            <span className="section-label flex items-center justify-center gap-2 mb-3">
              <div className="led led-gold" />
              // Reservation Form
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
              Check Availability & <span className="text-[var(--accent)]">Book</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-sm max-w-lg mx-auto">
              Fill the form and we&apos;ll confirm your booking via WhatsApp within 30 minutes.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1: Name + Phone */}
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <User size={11} /> Full Name *
                </label>
                <input
                  type="text" name="name" value={formData.name}
                  onChange={handleChange} placeholder="Ramesh Kumar"
                  className="form-input" required id="booking-name"
                />
              </div>
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <Phone size={11} /> Phone Number *
                </label>
                <input
                  type="tel" name="phone" value={formData.phone}
                  onChange={handleChange} placeholder="9893748655"
                  className="form-input" required id="booking-phone"
                  maxLength={13}
                />
              </div>
            </div>

            {/* Row 2: Room type */}
            <div>
              <label className="form-label flex items-center gap-1.5">
                <BedDouble size={11} /> Room / Service
              </label>
              <select
                name="roomType" value={formData.roomType}
                onChange={handleChange} className="form-input" id="booking-room-type"
              >
                {roomTypes.map((rt) => (
                  <option key={rt.value} value={rt.value}>
                    {rt.label}{rt.price > 0 ? ` — ₹${rt.price.toLocaleString("en-IN")}${rt.value === "pool-pass" ? "/person" : "/night"}` : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Row 3: Dates + Guests */}
            <div className="grid md:grid-cols-3 gap-5">
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <Calendar size={11} /> Check-in
                </label>
                <input
                  type="date" name="checkin" value={formData.checkin}
                  min={getTodayStr()} onChange={handleChange}
                  className="form-input" id="booking-checkin"
                />
              </div>
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <Moon size={11} /> Check-out
                </label>
                <input
                  type="date" name="checkout" value={formData.checkout}
                  min={formData.checkin || getTodayStr()} onChange={handleChange}
                  className="form-input" id="booking-checkout"
                />
              </div>
              <div>
                <label className="form-label flex items-center gap-1.5">
                  <Users size={11} /> Guests
                </label>
                <select
                  name="guests" value={formData.guests}
                  onChange={handleChange} className="form-input" id="booking-guests"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={String(n)}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                  ))}
                  <option value="10+">10+ (Group)</option>
                </select>
              </div>
            </div>

            {/* Price Estimate Card */}
            {showEstimate && (
              <motion.div
                className="rounded-xl p-4 flex items-center justify-between"
                style={{ background: "rgba(212,145,78,0.06)", border: "1px solid rgba(212,145,78,0.2)" }}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="flex items-center gap-2">
                  <IndianRupee size={16} className="text-[var(--accent)]" />
                  <span className="text-sm text-[var(--text-secondary)]">
                    {formData.roomType === "pool-pass"
                      ? `Pool Pass × ${formData.guests} guests`
                      : `${selected?.label} × ${Math.max(nights, 1)} night${Math.max(nights, 1) > 1 ? "s" : ""}`}
                  </span>
                </div>
                <span className="font-display text-2xl font-bold text-[var(--accent)]">
                  ₹{(formData.roomType === "pool-pass"
                    ? (selected?.price ?? 0) * parseInt(formData.guests)
                    : estimatedPrice
                  ).toLocaleString("en-IN")}
                </span>
              </motion.div>
            )}

            {/* Message */}
            <div>
              <label className="form-label flex items-center gap-1.5">
                <MessageSquare size={11} /> Special Requests (optional)
              </label>
              <textarea
                name="message" value={formData.message}
                onChange={handleChange}
                placeholder="e.g. Early check-in, extra bed, birthday cake, wheelchair access..."
                rows={3} className="form-input resize-none" id="booking-message"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 px-4 py-3 rounded-xl">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            {/* Submit */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto neu-button-accent px-10 py-4 text-sm font-bold tracking-[0.08em] uppercase rounded-xl flex items-center justify-center gap-2 shadow-[0_8px_32px_rgba(212,145,78,0.25)]"
                id="booking-submit"
              >
                <Phone size={16} />
                Send Booking Request
              </button>
              <p className="text-xs text-[var(--text-muted)] text-center">
                Opens WhatsApp for instant confirmation
              </p>
            </div>
          </form>

          {/* Success */}
          {submitted && (
            <motion.div
              className="absolute bottom-6 right-6 flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl"
              style={{ background: "linear-gradient(135deg, #27ae60, #2ecc71)" }}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <CheckCircle2 size={18} /> Booking request sent via WhatsApp!
            </motion.div>
          )}
        </motion.div>
        </div>
      </div>
    </section>
  );
}
