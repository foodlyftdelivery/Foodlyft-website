import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bell, Store, Utensils, Bike, MapPin } from "lucide-react";
import { HeroIllustration } from "./HeroIllustration";

const line = {
  hidden: { y: "110%" },
  visible: (i = 0) => ({
    y: "0%",
    transition: { delay: 0.2 + i * 0.09, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Line = ({ children, i }) => (
  <span className="mask-line">
    <motion.span
      className="block"
      variants={line}
      initial="hidden"
      animate="visible"
      custom={i}
    >
      {children}
    </motion.span>
  </span>
);

const trustItems = [
  { icon: Utensils, label: "Local Restaurants" },
  { icon: Bike, label: "Delivery Riders" },
  { icon: MapPin, label: "Built for Samundri" },
];

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative pt-40 md:pt-48 pb-24 overflow-hidden"
      data-testid="hero-section"
    >
      {/* Ambient shapes */}
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#DFF2FF] blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-[400px] h-[400px] rounded-full bg-[#4DA3FF]/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
        {/* LEFT */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full bg-white border border-[#E5E7EB] pl-2 pr-4 py-2 shadow-sm mb-8"
            data-testid="hero-badge"
          >
            <span
              className="inline-flex items-center justify-center w-6 h-6 rounded-full text-white text-xs"
              style={{ background: "linear-gradient(135deg,#1557D6,#4DA3FF)" }}
            >
              🚀
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase text-[#0D3F9B]">
              Launching Soon in Samundri
            </span>
          </motion.div>

          <h1
            className="font-display font-extrabold text-[#111827] tracking-[-0.03em] leading-[0.95] text-[44px] sm:text-6xl md:text-7xl lg:text-[80px]"
            data-testid="hero-heading"
          >
            <Line i={0}>Samundri&rsquo;s First</Line>
            <Line i={1}>
              <span className="italic font-medium text-[#1557D6]">Food Delivery</span>
            </Line>
            <Line i={2}>Application.</Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 text-lg md:text-xl text-[#6B7280] leading-relaxed max-w-xl"
            data-testid="hero-subtitle"
          >
            FoodLyft is bringing your favorite local restaurants together in one place.
            Order food with just a few taps and get it delivered fast across Samundri.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#notify"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              data-testid="hero-notify-btn"
              className="group inline-flex items-center gap-2 rounded-full text-white font-semibold px-7 py-4 shadow-[0_12px_30px_rgba(21,87,214,0.3)]"
              style={{ background: "linear-gradient(90deg, #1557D6, #4DA3FF)" }}
            >
              <Bell className="w-4 h-4" />
              Notify Me on Launch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#restaurants"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              data-testid="hero-partner-btn"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#111827] font-semibold px-7 py-4 border border-[#E5E7EB] hover:border-[#1557D6] hover:text-[#1557D6] transition-colors"
            >
              <Store className="w-4 h-4" />
              Become a Restaurant Partner
            </motion.a>
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="mt-14 flex flex-wrap items-center gap-6 md:gap-10"
            data-testid="hero-trust"
          >
            {trustItems.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFF2FF] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#1557D6]" strokeWidth={2.2} />
                  </div>
                  <span className="text-sm font-semibold text-[#111827]">{t.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative"
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
};
