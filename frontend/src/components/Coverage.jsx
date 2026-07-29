import React from "react";
import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";

const cities = [
  { name: "Samundri", status: "Live", accent: "linear-gradient(135deg,#1557D6,#4DA3FF)" },
  { name: "Faisalabad", status: "Coming Soon", accent: "linear-gradient(135deg,#0D3F9B,#1557D6)" },
  { name: "Lahore", status: "Coming Soon", accent: "linear-gradient(135deg,#4DA3FF,#DFF2FF)" },
];

export const Coverage = () => {
  return (
    <section className="relative py-28 md:py-36 bg-[#F8FAFC]" data-testid="coverage-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-end mb-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 05</span>
            <h2 className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[0.95]">
              A map of
              <br />
              <span className="italic font-medium text-[#1557D6]">hunger, covered.</span>
            </h2>
          </div>
          <p className="text-lg text-[#6B7280] leading-relaxed max-w-lg">
            We&rsquo;re starting close to home and rolling out fast. If your city
            isn&rsquo;t here yet, it&rsquo;s next on the list.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cities.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-[28px] p-8 h-64 flex flex-col justify-between border border-white/40 shadow-[0_10px_40px_rgba(21,87,214,0.1)] group"
              style={{ background: c.accent }}
              data-testid={`city-card-${i}`}
            >
              <div className="absolute -bottom-16 -right-14 w-52 h-52 rounded-full bg-white/15 blur-2xl" />

              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                  <MapPin className="w-5 h-5 text-white" strokeWidth={2.4} />
                </div>
                <span
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest border ${
                    c.status === "Live"
                      ? "bg-white text-[#0D3F9B] border-white"
                      : "bg-white/15 text-white border-white/30"
                  }`}
                >
                  {c.status}
                </span>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-white/70 mb-2">City</p>
                <h3 className="font-display font-extrabold text-4xl text-white tracking-tight">
                  {c.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future expansion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex items-center gap-4 justify-center text-sm text-[#6B7280]"
        >
          <Sparkles className="w-4 h-4 text-[#1557D6]" />
          <span>Islamabad, Karachi, Multan and 12+ more cities rolling out next quarter.</span>
        </motion.div>
      </div>
    </section>
  );
};
