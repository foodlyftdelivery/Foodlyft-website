import React from "react";
import { motion } from "framer-motion";
import { Bike, ArrowRight, Wallet, Clock, MapPin } from "lucide-react";

const perks = [
  { icon: Wallet, title: "Earn per delivery", desc: "Flexible pay-outs, weekly settlements, transparent rates." },
  { icon: Clock, title: "Choose your hours", desc: "Ride mornings, evenings, weekends. Your city, your schedule." },
  { icon: MapPin, title: "Only in Samundri", desc: "Short local routes. Stay close to home while you earn." },
];

const RiderIllustration = () => (
  <div className="relative w-full aspect-[5/6] max-w-[520px] mx-auto">
    <div
      className="absolute inset-0 rounded-[46%_54%_42%_58%/44%_58%_42%_56%] grain overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 120% at 20% 20%, #DFF2FF 0%, #EAF4FF 40%, #4DA3FF 90%, #0D3F9B 120%)",
      }}
    />
    <svg
      viewBox="0 0 320 300"
      className="absolute inset-0 w-full h-full drop-shadow-[0_18px_30px_rgba(13,63,155,0.35)]"
    >
      {/* Delivery bag */}
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="130" y="70" width="70" height="60" rx="10" fill="#ffffff" stroke="#0D3F9B" strokeWidth="3" />
        <rect x="142" y="82" width="46" height="4" rx="2" fill="#1557D6" />
        <rect x="142" y="92" width="36" height="4" rx="2" fill="#4DA3FF" />
      </motion.g>

      {/* Rider body */}
      <circle cx="180" cy="145" r="14" fill="#0D3F9B" />
      <path d="M168 165 L192 165 L200 200 L160 200 Z" fill="#1557D6" />
      <path d="M160 200 L150 220" stroke="#1557D6" strokeWidth="6" strokeLinecap="round" />
      <path d="M200 200 L215 218" stroke="#1557D6" strokeWidth="6" strokeLinecap="round" />

      {/* Bike frame */}
      <path
        d="M70 240 L130 240 L170 200 L220 200 L240 240 L270 240"
        stroke="#111827"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Wheels */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        style={{ originX: "90px", originY: "255px" }}
      >
        <circle cx="90" cy="255" r="24" fill="#111827" />
        <circle cx="90" cy="255" r="9" fill="#4DA3FF" />
        <line x1="90" y1="231" x2="90" y2="279" stroke="#DFF2FF" strokeWidth="2" />
        <line x1="66" y1="255" x2="114" y2="255" stroke="#DFF2FF" strokeWidth="2" />
      </motion.g>
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        style={{ originX: "260px", originY: "255px" }}
      >
        <circle cx="260" cy="255" r="24" fill="#111827" />
        <circle cx="260" cy="255" r="9" fill="#4DA3FF" />
        <line x1="260" y1="231" x2="260" y2="279" stroke="#DFF2FF" strokeWidth="2" />
        <line x1="236" y1="255" x2="284" y2="255" stroke="#DFF2FF" strokeWidth="2" />
      </motion.g>

      {/* Speed lines */}
      <motion.g
        animate={{ x: [-20, 0, -20], opacity: [0, 1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      >
        <line x1="20" y1="240" x2="55" y2="240" stroke="#1557D6" strokeWidth="3" strokeLinecap="round" />
        <line x1="30" y1="255" x2="60" y2="255" stroke="#4DA3FF" strokeWidth="2" strokeLinecap="round" />
        <line x1="15" y1="225" x2="45" y2="225" stroke="#DFF2FF" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
    </svg>

    {/* Floating earnings badge */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="absolute top-8 -right-2 md:right-4 backdrop-blur-lg bg-white/95 border border-[#E5E7EB] shadow-[0_16px_40px_rgba(21,87,214,0.18)] rounded-2xl px-4 py-3 animate-floaty"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#DFF2FF] flex items-center justify-center">
          <Wallet className="w-5 h-5 text-[#1557D6]" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-[#6B7280] font-semibold">Rider earnings</div>
          <div className="text-sm font-bold text-[#111827] leading-tight">Weekly payouts</div>
        </div>
      </div>
    </motion.div>

    {/* Floating hours badge */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="absolute bottom-10 -left-2 md:left-4 backdrop-blur-lg bg-[#0D3F9B]/95 text-white rounded-2xl px-4 py-3 shadow-[0_16px_40px_rgba(13,63,155,0.35)] animate-floaty-slow"
    >
      <div className="flex items-center gap-3">
        <Clock className="w-5 h-5 text-[#DFF2FF]" />
        <div>
          <div className="text-[10px] uppercase tracking-widest text-white/70 font-semibold">Flexible</div>
          <div className="text-sm font-bold leading-tight">Ride when you want</div>
        </div>
      </div>
    </motion.div>
  </div>
);

export const Riders = () => {
  return (
    <section
      id="riders"
      className="relative py-28 md:py-36 overflow-hidden"
      data-testid="riders-section"
    >
      <div className="absolute -top-24 left-0 w-[520px] h-[520px] rounded-full bg-[#DFF2FF] blur-3xl opacity-70 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1fr_1fr] gap-16 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 05</span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[0.95]"
          >
            Become a
            <br />
            <span className="italic font-medium text-[#1557D6]">FoodLyft rider.</span>
          </motion.h2>

          <p className="mt-6 text-lg text-[#6B7280] leading-relaxed max-w-lg">
            Earn money by delivering food across Samundri. Bring a bike, a smartphone, and a smile — we&rsquo;ll bring the orders.
          </p>

          <div className="mt-8 grid gap-4">
            {perks.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl bg-white border border-[#E5E7EB] p-4 shadow-[0_6px_20px_rgba(0,0,0,0.03)]"
                  data-testid={`rider-perk-${i}`}
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#DFF2FF] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#1557D6]" strokeWidth={2.2} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-[#111827] tracking-tight">
                      {p.title}
                    </div>
                    <div className="text-sm text-[#6B7280] mt-0.5">{p.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.a
            href="#notify"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            data-testid="rider-apply-btn"
            className="mt-8 inline-flex items-center gap-2 rounded-full text-white font-semibold px-7 py-4 shadow-[0_12px_30px_rgba(21,87,214,0.3)]"
            style={{ background: "linear-gradient(90deg, #1557D6, #4DA3FF)" }}
          >
            <Bike className="w-5 h-5" />
            Apply as Rider
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>

        <div>
          <RiderIllustration />
        </div>
      </div>
    </section>
  );
};
