import React from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Mail, Phone, Heart, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "#home" },
      { label: "Why FoodLyft", href: "#features" },
      { label: "Restaurants", href: "#restaurants" },
      { label: "Riders", href: "#riders" },
      { label: "Download App", href: "#download" },
    ],
  },
  {
    title: "Partners",
    links: [
      { label: "Become a Partner", href: "#restaurants" },
      { label: "Apply as Rider", href: "#riders" },
      { label: "Launch Countdown", href: "#countdown" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Notify Me", href: "#notify" },
      { label: "Contact", href: "#contact" },
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
];

export const Footer = () => {
  return (
    <footer id="contact" className="relative bg-white border-t border-[#E5E7EB]" data-testid="footer">
      {/* Giant wordmark */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-10">
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-black tracking-[-0.05em] text-[24vw] leading-none select-none"
          style={{
            background: "linear-gradient(180deg,#1557D6, #DFF2FF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          FoodLyft
        </motion.h3>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12 grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
        <div>
          <Logo size={32} />
          <p className="mt-5 text-[#6B7280] max-w-sm leading-relaxed">
            Samundri&rsquo;s first food delivery application. Built by locals, for locals — launching soon.
          </p>
          <div className="mt-6 space-y-2">
            <a
              href="mailto:hello@foodlyft.pk"
              data-testid="footer-email"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#1557D6]"
            >
              <Mail className="w-4 h-4" /> hello@foodlyft.pk
            </a>
            <br />
            <a
              href="tel:+920000000000"
              data-testid="footer-phone"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:text-[#1557D6]"
            >
              <Phone className="w-4 h-4" /> +92 000 000 0000
            </a>
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#1557D6] mb-6">{c.title}</div>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-[#111827] hover:text-[#1557D6] transition-colors"
                  >
                    {l.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-y-0.5 group-hover:translate-y-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-[#6B7280]">
            © {new Date().getFullYear()} FoodLyft. All rights reserved.
          </div>
          <div
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D3F9B]"
            data-testid="footer-tagline"
          >
            <Heart className="w-4 h-4 fill-[#E94F4F] text-[#E94F4F]" />
            Proudly Built for Samundri
          </div>
          <div className="flex gap-2">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href="#"
                  data-testid={`social-${s.label.toLowerCase()}`}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827] hover:border-[#1557D6] hover:text-[#1557D6] hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
