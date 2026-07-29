import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, ArrowRight, CheckCircle2 } from "lucide-react";

export const CTA = () => {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("customer");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email && !phone) return;
    // Static demo — capture would happen server-side once backend is wired.
    setDone(true);
  };

  return (
    <section id="notify" className="relative py-28 md:py-36" data-testid="cta-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[40px] p-10 md:p-20 text-center grain"
          style={{
            background:
              "radial-gradient(80% 100% at 50% 0%, #4DA3FF 0%, #1557D6 40%, #0D3F9B 100%)",
          }}
        >
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />

          <span className="relative text-xs font-bold uppercase tracking-[0.3em] text-[#DFF2FF]">— Chapter 09</span>

          <h2 className="relative mt-6 font-display font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[0.9]">
            Be first in line
            <br />
            <span className="italic font-medium">on launch day.</span>
          </h2>

          <p className="relative mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Get a launch alert the moment FoodLyft goes live in Samundri. Early users get exclusive first-order discounts.
          </p>

          {/* Signup form */}
          {!done ? (
            <form
              onSubmit={submit}
              className="relative mt-10 max-w-2xl mx-auto"
              data-testid="notify-form"
            >
              <div className="flex flex-col md:flex-row gap-3 p-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl md:rounded-full">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  data-testid="notify-email-input"
                  className="flex-1 bg-transparent text-white placeholder-white/60 px-5 py-3 text-base outline-none min-w-0"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 phone (optional)"
                  data-testid="notify-phone-input"
                  className="flex-1 bg-transparent text-white placeholder-white/60 px-5 py-3 text-base outline-none min-w-0 border-t md:border-t-0 md:border-l border-white/10"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid="notify-submit-btn"
                  className="inline-flex items-center justify-center gap-2 rounded-xl md:rounded-full bg-white text-[#0D3F9B] font-semibold px-6 py-3 whitespace-nowrap"
                >
                  <Bell className="w-4 h-4" />
                  Notify Me
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Role picker */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {[
                  { key: "customer", label: "I want to order" },
                  { key: "restaurant", label: "I own a restaurant" },
                  { key: "rider", label: "I want to be a rider" },
                ].map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setRole(r.key)}
                    data-testid={`notify-role-${r.key}`}
                    className={`text-xs md:text-sm font-semibold px-4 py-2 rounded-full transition-colors border ${
                      role === r.key
                        ? "bg-white text-[#0D3F9B] border-white"
                        : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative mt-10 inline-flex items-center gap-3 rounded-2xl bg-white text-[#0D3F9B] px-6 py-4 font-semibold shadow-[0_16px_40px_rgba(0,0,0,0.2)]"
              data-testid="notify-success"
            >
              <CheckCircle2 className="w-6 h-6 text-[#22C55E]" />
              You&rsquo;re on the list — we&rsquo;ll ping you the moment FoodLyft launches.
            </motion.div>
          )}

          <p className="relative mt-8 text-xs text-white/60 tracking-wider uppercase">
            No spam &middot; Launch alert only &middot; Unsubscribe anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};
