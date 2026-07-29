import React from "react";
import { motion } from "framer-motion";

const message = "Coming Soon to Samundri — Join the Food Revolution";

export const AnnouncementBar = () => {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-[60] overflow-hidden"
      style={{
        background: "linear-gradient(90deg,#0D3F9B 0%,#1557D6 45%,#4DA3FF 100%)",
      }}
      data-testid="announcement-bar"
    >
      <div className="relative h-9 flex items-center whitespace-nowrap">
        <div className="flex items-center gap-10 animate-marquee will-change-transform">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center gap-3 text-white text-[12px] md:text-[13px] font-semibold tracking-wide"
            >
              <span className="text-base">🎉</span>
              {message}
              <span className="w-1 h-1 rounded-full bg-white/60" />
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
