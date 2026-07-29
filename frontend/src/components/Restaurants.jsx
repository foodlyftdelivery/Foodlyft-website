import React from "react";
import { motion } from "framer-motion";
import { Store, ArrowRight, Sparkles, Plus, MapPin } from "lucide-react";

const placeholders = [
  {
    label: "Restaurant Name Coming Soon",
    caption: "Onboarding in progress",
    colors: ["#F5B26B", "#E94F4F"],
    letter: "?",
    variant: "soon",
  },
  {
    label: "Your Restaurant Could Be Here",
    caption: "Applications open",
    colors: ["#0D3F9B", "#4DA3FF"],
    letter: "+",
    variant: "cta",
  },
  {
    label: "Partner Applications Open",
    caption: "24hr response",
    colors: ["#59C76B", "#22C55E"],
    letter: "★",
    variant: "soon",
  },
  {
    label: "Restaurant Name Coming Soon",
    caption: "Onboarding in progress",
    colors: ["#F4C542", "#F5B26B"],
    letter: "?",
    variant: "soon",
  },
  {
    label: "Your Restaurant Could Be Here",
    caption: "Applications open",
    colors: ["#1557D6", "#4DA3FF"],
    letter: "+",
    variant: "cta",
  },
  {
    label: "Restaurant Name Coming Soon",
    caption: "Onboarding in progress",
    colors: ["#E94F4F", "#C97636"],
    letter: "?",
    variant: "soon",
  },
];

const Visual = ({ colors, letter }) => (
  <div
    className="relative w-full h-44 rounded-2xl overflow-hidden flex items-center justify-center grain"
    style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
  >
    <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-white/20 blur-2xl" />
    <div className="absolute top-3 left-3 flex gap-1">
      <span className="w-2 h-2 rounded-full bg-white/60" />
      <span className="w-2 h-2 rounded-full bg-white/40" />
      <span className="w-2 h-2 rounded-full bg-white/20" />
    </div>
    <div className="text-white font-display font-black text-8xl tracking-tighter drop-shadow-lg">
      {letter}
    </div>
    <div className="absolute bottom-3 right-3 text-[10px] font-bold text-white/90 uppercase tracking-widest bg-white/15 backdrop-blur px-2.5 py-1 rounded-full border border-white/30">
      Coming Soon
    </div>
  </div>
);

export const Restaurants = () => {
  return (
    <section
      id="restaurants"
      className="relative py-28 md:py-36 bg-[#F8FAFC]"
      data-testid="restaurants-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 03</span>
            <h2 className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[0.95] max-w-2xl">
              Partner
              <br />
              <span className="italic font-medium text-[#1557D6]">Restaurants.</span>
            </h2>
            <p className="mt-5 text-lg text-[#6B7280] max-w-lg">
              We&rsquo;re signing up Samundri&rsquo;s best kitchens. Own a restaurant? Claim your seat before we go live.
            </p>
          </motion.div>
          <motion.a
            href="#notify"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="self-start md:self-end inline-flex items-center gap-2 rounded-full text-white font-semibold px-6 py-3.5 shadow-[0_10px_28px_rgba(21,87,214,0.28)]"
            style={{ background: "linear-gradient(90deg,#1557D6,#4DA3FF)" }}
            data-testid="restaurants-partner-btn"
          >
            <Store className="w-4 h-4" />
            Become a Partner
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholders.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className={`group bg-white rounded-3xl p-4 border transition-all duration-500 ${
                r.variant === "cta"
                  ? "border-[#4DA3FF]/60 shadow-[0_16px_40px_rgba(21,87,214,0.14)] hover:shadow-[0_24px_60px_rgba(21,87,214,0.22)]"
                  : "border-[#E5E7EB] hover:border-[#4DA3FF]/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(21,87,214,0.14)]"
              }`}
              data-testid={`restaurant-card-${i}`}
            >
              <Visual colors={r.colors} letter={r.letter} />

              <div className="p-4 pt-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#111827] tracking-tight leading-tight">
                      {r.label}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B7280]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Samundri &bull; {r.caption}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-[#DFF2FF] rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0D3F9B]">
                    <Sparkles className="w-3 h-3" />
                    Soon
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div className="text-xs text-[#6B7280]">
                    Menu opens on launch day
                  </div>
                  <a
                    href="#notify"
                    data-testid={`restaurant-apply-btn-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-full text-white font-semibold px-4 py-2 text-sm hover:shadow-[0_8px_20px_rgba(21,87,214,0.3)] transition-all group-hover:scale-105"
                    style={{ background: "linear-gradient(90deg, #1557D6, #4DA3FF)" }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Apply
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
