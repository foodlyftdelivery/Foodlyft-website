import React from "react";
import { motion } from "framer-motion";
import { Apple, Play, Bell, MapPinned, ChevronRight } from "lucide-react";

const StoreButton = ({ icon: Icon, top, bottom, testId }) => (
  <div
    data-testid={testId}
    className="group relative inline-flex items-center gap-3 rounded-2xl bg-[#111827] text-white pl-4 pr-6 py-3 cursor-default"
  >
    <span className="absolute -top-2 -right-2 text-[9px] font-bold bg-[#4DA3FF] text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
      Soon
    </span>
    <Icon className="w-7 h-7" />
    <div className="text-left leading-tight">
      <div className="text-[10px] opacity-70 uppercase tracking-wider">{top}</div>
      <div className="text-sm font-bold">{bottom}</div>
    </div>
  </div>
);

const PhoneMockup = () => (
  <motion.div
    initial={{ opacity: 0, y: 60, rotate: -6 }}
    whileInView={{ opacity: 1, y: 0, rotate: -6 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    className="relative mx-auto"
    style={{ width: 280 }}
  >
    <div className="absolute -inset-8 rounded-[60px] bg-[#DFF2FF]/60 blur-3xl -z-10" />
    <div
      className="relative w-[280px] h-[560px] rounded-[46px] p-3"
      style={{
        background: "linear-gradient(160deg,#0D3F9B,#1557D6)",
        boxShadow: "0 40px 80px rgba(13,63,155,0.35)",
      }}
    >
      <div className="w-full h-full rounded-[36px] bg-white overflow-hidden relative">
        {/* Status bar */}
        <div className="absolute top-0 inset-x-0 h-6 flex items-center justify-between px-6 text-[10px] font-bold text-[#111827]">
          <span>9:41</span>
          <div className="w-20 h-4 rounded-b-2xl bg-[#111827]" />
          <span>100%</span>
        </div>

        {/* Header */}
        <div className="pt-10 px-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] text-[#6B7280] uppercase">Deliver to</div>
              <div className="text-sm font-bold text-[#111827] flex items-center gap-1">
                <MapPinned className="w-3.5 h-3.5 text-[#1557D6]" />
                Samundri
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#DFF2FF] flex items-center justify-center">
              <Bell className="w-4 h-4 text-[#1557D6]" />
            </div>
          </div>

          {/* Coming soon hero card */}
          <div className="mt-6 rounded-2xl overflow-hidden border border-[#E5E7EB]">
            <div
              className="h-40 relative flex items-center justify-center text-center px-4 grain"
              style={{ background: "linear-gradient(135deg,#0D3F9B,#4DA3FF)" }}
            >
              <div className="absolute top-3 left-3 text-[8px] font-bold text-white uppercase tracking-widest bg-white/15 px-2 py-0.5 rounded-full border border-white/25">
                Preview
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/80 mb-1">
                  Coming Soon
                </div>
                <div className="text-white font-display font-black text-2xl leading-tight">
                  Samundri&rsquo;s first food app
                </div>
              </div>
            </div>
            <div className="p-3">
              <div className="text-[11px] text-[#6B7280]">Restaurants unlock on launch day.</div>
            </div>
          </div>

          {/* Notify banner in app */}
          <div
            className="mt-4 rounded-2xl p-3 flex items-center gap-3"
            style={{ background: "linear-gradient(90deg,#1557D6,#4DA3FF)" }}
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-[9px] text-white/80 uppercase tracking-wider">Notify me</div>
              <div className="text-xs font-bold text-white">Get launch day alert</div>
            </div>
            <ChevronRight className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* Notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#0D3F9B] rounded-b-2xl" />
    </div>
  </motion.div>
);

export const DownloadApp = () => {
  return (
    <section
      id="download"
      className="relative py-28 md:py-36 overflow-hidden"
      data-testid="download-section"
    >
      <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-[#DFF2FF] blur-3xl opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#1557D6]">— Chapter 06</span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-4 font-display font-extrabold text-4xl md:text-6xl tracking-tight text-[#111827] leading-[0.95]"
          >
            The FoodLyft App
            <br />
            <span className="italic font-medium text-[#1557D6]">is almost here.</span>
          </motion.h2>
          <p className="mt-6 text-lg text-[#6B7280] leading-relaxed max-w-lg">
            Available soon on Android and iPhone. Sign up for launch day alerts and be the first to install FoodLyft when it drops.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <StoreButton icon={Play} top="Coming Soon on" bottom="Google Play" testId="play-store-btn" />
            <StoreButton icon={Apple} top="Coming Soon on" bottom="App Store" testId="app-store-btn" />
          </div>

          {/* Notify CTA */}
          <motion.a
            href="#notify"
            whileHover={{ scale: 1.03 }}
            className="mt-10 inline-flex items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(21,87,214,0.14)] transition-all"
            data-testid="download-notify-cta"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#1557D6,#4DA3FF)" }}
            >
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1557D6]">
                Launch alert
              </div>
              <div className="mt-1 font-display font-bold text-lg text-[#111827] leading-tight">
                Notify me when the app is live.
              </div>
            </div>
          </motion.a>
        </div>

        <PhoneMockup />
      </div>
    </section>
  );
};
