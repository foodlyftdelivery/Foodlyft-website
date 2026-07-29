import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Malik",
    role: "Home baker, Samundri",
    quote:
      "FoodLyft has replaced my kitchen on lazy Sundays. Everything arrives hot, the rider always calls before he knocks — it feels personal.",
    color: "#1557D6",
  },
  {
    name: "Bilal Ahmed",
    role: "Software engineer, Faisalabad",
    quote:
      "The live tracking is genuinely fun to watch. I ordered biryani during standup and it landed on my desk before wrap-up.",
    color: "#0D3F9B",
  },
  {
    name: "Hira Sheikh",
    role: "Design student, Lahore",
    quote:
      "As a broke student, the exclusive deals are magic. My wallet is thanking me and my taste buds are on tour.",
    color: "#4DA3FF",
  },
  {
    name: "Umer Farooq",
    role: "Restaurant owner",
    quote:
      "Partnering with FoodLyft doubled our weeknight orders in two months. Their dashboard is clean and support is instant.",
    color: "#1557D6",
  },
];

export const Testimonials = () => {
  const [i, setI] = useState(0);
  const t = testimonials[i];

  return (
    <section className="relative py-28 md:py-36" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 07</span>
          <h2 className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[0.95]">
            Loved by <span className="italic font-medium text-[#1557D6]">real</span> people.
          </h2>
        </div>

        <div className="relative rounded-[36px] bg-gradient-to-br from-[#F8FAFC] to-white border border-[#E5E7EB] p-10 md:p-16 overflow-hidden">
          <Quote className="absolute top-8 left-8 w-24 h-24 text-[#DFF2FF]" strokeWidth={1} />

          <div className="relative min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                data-testid={`testimonial-${i}`}
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="w-5 h-5 fill-[#1557D6] text-[#1557D6]" />
                  ))}
                </div>

                <p className="font-display text-2xl md:text-4xl text-[#111827] leading-[1.2] tracking-tight max-w-4xl">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-white"
                    style={{ background: t.color }}
                  >
                    {t.name.split(" ").map((s) => s[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-[#111827]">{t.name}</div>
                    <div className="text-sm text-[#6B7280]">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  data-testid={`testimonial-dot-${k}`}
                  className={`h-1.5 rounded-full transition-all ${
                    k === i ? "w-10 bg-[#1557D6]" : "w-4 bg-[#E5E7EB]"
                  }`}
                  aria-label={`Testimonial ${k + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                data-testid="testimonial-prev"
                onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
                className="w-11 h-11 rounded-full border border-[#E5E7EB] bg-white hover:border-[#1557D6] hover:text-[#1557D6] flex items-center justify-center transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                data-testid="testimonial-next"
                onClick={() => setI((v) => (v + 1) % testimonials.length)}
                className="w-11 h-11 rounded-full text-white flex items-center justify-center hover:shadow-[0_8px_20px_rgba(21,87,214,0.3)]"
                style={{ background: "linear-gradient(90deg,#1557D6,#4DA3FF)" }}
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
