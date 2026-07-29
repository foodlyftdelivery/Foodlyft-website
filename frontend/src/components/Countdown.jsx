import React from "react";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

const Pill = ({ label, testId, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    className="relative flex-1 min-w-[140px] rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 md:p-8 overflow-hidden text-center"
    data-testid={testId}
  >
    <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
    <div className="relative font-display font-black text-white tracking-tight text-[38px] md:text-[56px] leading-none">
      Soon
    </div>
    <div className="relative mt-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.28em] text-white/60">
      {label}
    </div>
  </motion.div>
);

export const Countdown = () => {
  return (
    <section
      id="countdown"
      className="relative py-28 md:py-36 overflow-hidden"
      data-testid="countdown-section"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[40px] p-10 md:p-16 lg:p-20 grain overflow-hidden"
          style={{
            background:
              "radial-gradient(80% 100% at 50% 0%, #4DA3FF 0%, #1557D6 40%, #0D3F9B 100%)",
          }}
        >
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />

          <div className="relative text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/25 backdrop-blur px-4 py-2 text-[11px] font-bold uppercase tracking-[0.28em] text-white">
              <Rocket className="w-3.5 h-3.5" />
              Launching Soon
            </div>
            <h2 className="mt-6 font-display font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95]">
              FoodLyft is{" "}
              <span className="italic font-medium">launching soon.</span>
            </h2>
            <p className="mt-5 text-white/75 text-base md:text-lg">
              Launch date to be announced &middot;{" "}
              <span className="font-semibold text-white">Stay tuned</span>
            </p>
          </div>

          <div className="relative mt-12 flex flex-wrap justify-center gap-3 md:gap-5">
            <Pill label="Restaurants" testId="countdown-restaurants" delay={0.0} />
            <Pill label="Riders" testId="countdown-riders" delay={0.08} />
            <Pill label="The App" testId="countdown-app" delay={0.16} />
            <Pill label="Launch Day" testId="countdown-launch" delay={0.24} />
          </div>

          <p className="relative mt-12 text-center text-white/75 max-w-2xl mx-auto text-base md:text-lg">
            Be among the first people to experience Samundri&rsquo;s first food
            delivery platform.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
