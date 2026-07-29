import React from "react";
import { motion } from "framer-motion";
import { Store, UtensilsCrossed, CreditCard, Bike } from "lucide-react";

const steps = [
  { num: "01", title: "Choose Restaurant", desc: "Browse curated kitchens near you.", icon: Store },
  { num: "02", title: "Select Food", desc: "Pick your favorite dishes, tailor the sides.", icon: UtensilsCrossed },
  { num: "03", title: "Pay Securely", desc: "Cards, wallets or cash — encrypted end-to-end.", icon: CreditCard },
  { num: "04", title: "Fast Delivery", desc: "Track the rider till your doorbell rings.", icon: Bike },
];

export const HowItWorks = () => {
  return (
    <section className="relative py-28 md:py-36 bg-gradient-to-b from-[#F8FAFC] to-white" data-testid="how-it-works-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 03</span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[1]"
          >
            Four steps.{" "}
            <span className="italic font-medium text-[#1557D6]">Hot food.</span>
          </motion.h2>
          <p className="mt-6 text-lg text-[#6B7280]">
            A ridiculously smooth journey from craving to first bite.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Dotted line desktop */}
          <svg
            className="hidden lg:block absolute top-14 left-[8%] right-[8%] w-[84%] h-4 -z-0"
            viewBox="0 0 1000 20"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0 10 L1000 10"
              stroke="#4DA3FF"
              strokeWidth="2"
              strokeDasharray="2 8"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.num}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                  className="relative flex flex-col items-center text-center"
                  data-testid={`step-card-${i}`}
                >
                  <div className="relative w-28 h-28 flex items-center justify-center mb-6">
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{ background: "linear-gradient(135deg, #1557D6, #4DA3FF)" }}
                    />
                    <div className="absolute inset-1.5 rounded-full bg-white flex items-center justify-center">
                      <Icon className="w-10 h-10 text-[#1557D6]" strokeWidth={2} />
                    </div>
                    <div className="absolute -top-3 -right-2 w-10 h-10 rounded-full bg-[#0D3F9B] text-white text-xs font-bold flex items-center justify-center shadow-lg">
                      {s.num}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#111827] tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B7280] max-w-[220px] mx-auto">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
