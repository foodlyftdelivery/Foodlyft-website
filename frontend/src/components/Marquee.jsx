import React from "react";

const items = [
  "Launching Soon",
  "Notify Me",
  "Coming Soon",
  "Built for Samundri",
  "Restaurants Wanted",
  "Riders Wanted",
  "Download on Launch",
];

const Dot = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" className="inline-block mx-8 opacity-70">
    <circle cx="9" cy="9" r="4" fill="#DFF2FF" />
  </svg>
);

export const Marquee = () => {
  return (
    <div
      className="relative overflow-hidden py-6"
      style={{ background: "linear-gradient(90deg,#0D3F9B 0%,#1557D6 50%,#0D3F9B 100%)" }}
      data-testid="marquee"
    >
      <div className="flex whitespace-nowrap animate-marquee will-change-transform">
        {[...items, ...items, ...items].map((word, i) => (
          <span
            key={i}
            className="font-display font-black text-white uppercase text-4xl md:text-6xl tracking-tighter flex items-center"
          >
            {word}
            <Dot />
          </span>
        ))}
      </div>
    </div>
  );
};
