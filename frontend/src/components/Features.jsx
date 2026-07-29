import React from "react";
import { motion } from "framer-motion";
import {
  PhoneOff,
  LayoutGrid,
  Zap,
  MapPinned,
  CreditCard,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

const features = [
  { icon: PhoneOff, title: "No more calling restaurants", desc: "Skip busy phone lines. Order silently from your couch in seconds." },
  { icon: LayoutGrid, title: "One app for every restaurant", desc: "All of Samundri's kitchens under a single, beautifully simple menu." },
  { icon: Zap, title: "Fast local delivery", desc: "Riders across the city, so your food arrives hot — every time." },
  { icon: MapPinned, title: "Live order tracking", desc: "Watch your rider move on the map from kitchen to your doorstep." },
  { icon: CreditCard, title: "Easy online payments", desc: "Cards, wallets, or cash on delivery — pay whichever way you like." },
  { icon: HeartHandshake, title: "Support local businesses", desc: "Every order lifts a Samundri restaurant, rider, and family." },
];

export const Features = () => {
  return (
    <section id="features" className="relative py-28 md:py-36" data-testid="features-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 02</span>
            <h2 className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] max-w-2xl leading-[0.95]">
              Why Samundri
              <br />
              <span className="italic font-medium text-[#1557D6]">needs FoodLyft.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#6B7280] max-w-sm text-lg leading-relaxed"
          >
            Six reasons Samundri is about to eat differently — starting the day FoodLyft goes live.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group relative bg-white rounded-[28px] p-8 border border-[#E5E7EB] shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(21,87,214,0.12)] hover:border-[#4DA3FF]/60 transition-all duration-500 overflow-hidden"
                data-testid={`feature-card-${i}`}
              >
                {/* Corner arrow */}
                <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-[#6B7280] group-hover:text-[#1557D6] group-hover:rotate-12 transition-all" />

                {/* Icon block */}
                <div className="relative mb-8">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #DFF2FF 0%, #ffffff 100%)" }}
                  >
                    <Icon className="w-7 h-7 text-[#1557D6]" strokeWidth={2.2} />
                  </div>
                  <div className="absolute -inset-2 rounded-3xl bg-[#DFF2FF]/50 -z-10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="text-xs font-bold tracking-widest text-[#6B7280]">
                  0{i + 1}
                </div>
                <h3 className="mt-2 font-display font-bold text-2xl text-[#111827] tracking-tight leading-tight">
                  {f.title}
                </h3>
                <p className="mt-3 text-[#6B7280] leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
