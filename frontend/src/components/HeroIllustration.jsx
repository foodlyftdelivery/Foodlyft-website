import React from "react";
import { motion } from "framer-motion";
import { Star, Clock, Zap, MapPin } from "lucide-react";

/*
 Editorial hero illustration:
 - Blue "spotlight" clipped frame with grain
 - Abstract SVG scooter drawn with framer-motion path animation
 - Floating rating & delivery cards
 - Geometric food shapes drifting
*/
export const HeroIllustration = () => {
  return (
    <div className="relative w-full aspect-square max-w-[560px] mx-auto" data-testid="hero-illustration">
      {/* Backdrop clip frame */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 rounded-[42%_58%_46%_54%/48%_42%_58%_52%] overflow-hidden grain"
        style={{
          background:
            "radial-gradient(120% 120% at 15% 20%, #DFF2FF 0%, #EAF4FF 40%, #4DA3FF 90%, #1557D6 120%)",
        }}
      >
        {/* Subtle grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 400">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#grid)" />
        </svg>
      </motion.div>

      {/* Big number chapter */}
      <div className="absolute -top-6 -left-4 text-[140px] leading-none font-display font-black text-[#1557D6]/10 select-none">
        01
      </div>

      {/* Animated scooter */}
      <motion.svg
        viewBox="0 0 300 200"
        className="absolute inset-x-0 top-1/3 mx-auto w-[76%] drop-shadow-[0_20px_30px_rgba(13,63,155,0.35)]"
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Delivery box */}
        <motion.rect
          x="80" y="40" width="70" height="55" rx="8"
          fill="#FFFFFF" stroke="#0D3F9B" strokeWidth="3"
          animate={{ y: [40, 36, 40] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <rect x="90" y="52" width="50" height="4" rx="2" fill="#1557D6" />
        <rect x="90" y="62" width="35" height="4" rx="2" fill="#4DA3FF" />
        <circle cx="132" cy="80" r="4" fill="#1557D6" />

        {/* Scooter body */}
        <path d="M60 130 L110 130 L150 100 L200 100 L220 130 L240 130" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* Rider */}
        <circle cx="165" cy="72" r="12" fill="#0D3F9B" />
        <path d="M155 90 L175 90 L182 115 L148 115 Z" fill="#1557D6" />
        <path d="M148 115 L140 130" stroke="#1557D6" strokeWidth="5" strokeLinecap="round" />

        {/* Wheels */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          style={{ originX: "80px", originY: "150px" }}
        >
          <circle cx="80" cy="150" r="22" fill="#111827" />
          <circle cx="80" cy="150" r="8" fill="#4DA3FF" />
          <line x1="80" y1="128" x2="80" y2="172" stroke="#DFF2FF" strokeWidth="2" />
          <line x1="58" y1="150" x2="102" y2="150" stroke="#DFF2FF" strokeWidth="2" />
        </motion.g>
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
          style={{ originX: "230px", originY: "150px" }}
        >
          <circle cx="230" cy="150" r="22" fill="#111827" />
          <circle cx="230" cy="150" r="8" fill="#4DA3FF" />
          <line x1="230" y1="128" x2="230" y2="172" stroke="#DFF2FF" strokeWidth="2" />
          <line x1="208" y1="150" x2="252" y2="150" stroke="#DFF2FF" strokeWidth="2" />
        </motion.g>

        {/* Speed lines */}
        <motion.g
          animate={{ x: [-20, 0, -20], opacity: [0, 1, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          <line x1="10" y1="130" x2="45" y2="130" stroke="#1557D6" strokeWidth="3" strokeLinecap="round" />
          <line x1="20" y1="145" x2="50" y2="145" stroke="#4DA3FF" strokeWidth="2" strokeLinecap="round" />
          <line x1="5" y1="115" x2="35" y2="115" stroke="#DFF2FF" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      </motion.svg>

      {/* Floating burger */}
      <motion.div
        className="absolute top-8 right-6 w-20 h-20 rounded-3xl bg-white shadow-[0_20px_50px_rgba(21,87,214,0.18)] flex items-center justify-center animate-floaty"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <svg viewBox="0 0 40 40" className="w-11 h-11">
          <ellipse cx="20" cy="10" rx="14" ry="4.5" fill="#F5B26B" />
          <rect x="6" y="14" width="28" height="4" rx="2" fill="#59C76B" />
          <rect x="6" y="19" width="28" height="4" rx="2" fill="#E94F4F" />
          <rect x="6" y="24" width="28" height="4" rx="2" fill="#F4C542" />
          <ellipse cx="20" cy="30" rx="14" ry="4" fill="#C97636" />
        </svg>
      </motion.div>

      {/* Floating rating badge */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute top-1/2 right-0 translate-x-2 backdrop-blur-lg bg-white/95 border border-[#E5E7EB] shadow-[0_16px_40px_rgba(21,87,214,0.15)] rounded-2xl px-4 py-3 animate-floaty-slow"
      >
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-[#DFF2FF] flex items-center justify-center">
            <Star className="w-5 h-5 fill-[#1557D6] text-[#1557D6]" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#111827] leading-tight">4.9 Rating</div>
            <div className="text-[11px] text-[#6B7280]">from 18k+ orders</div>
          </div>
        </div>
      </motion.div>

      {/* Floating ETA badge */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-6 left-0 -translate-x-2 backdrop-blur-lg bg-white/95 border border-[#E5E7EB] shadow-[0_16px_40px_rgba(21,87,214,0.15)] rounded-2xl px-4 py-3 animate-floaty-fast"
      >
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-xl" style={{ background: "linear-gradient(135deg,#1557D6,#4DA3FF)" }} />
            <Clock className="w-5 h-5 text-white absolute inset-0 m-auto" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest text-[#6B7280] font-semibold">Arriving</div>
            <div className="text-sm font-bold text-[#111827] leading-tight">in 22 mins</div>
          </div>
        </div>
      </motion.div>

      {/* Floating tag */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute top-2 left-6 flex items-center gap-2 backdrop-blur-lg bg-[#0D3F9B]/95 text-white rounded-full pl-2 pr-4 py-1.5 animate-floaty"
      >
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
          <Zap className="w-4 h-4 text-[#DFF2FF] fill-[#DFF2FF]" />
        </div>
        <span className="text-xs font-semibold tracking-wide">Live tracking on</span>
      </motion.div>

      {/* Floating pin */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        className="absolute bottom-14 right-8 w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-[0_16px_40px_rgba(21,87,214,0.2)] animate-floaty-slow"
      >
        <MapPin className="w-6 h-6 text-[#1557D6]" strokeWidth={2.4} />
      </motion.div>
    </div>
  );
};
