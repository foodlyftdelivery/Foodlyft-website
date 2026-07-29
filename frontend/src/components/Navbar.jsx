import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Bell } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Why FoodLyft", href: "#features" },
  { label: "Restaurants", href: "#restaurants" },
  { label: "Riders", href: "#riders" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-9 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-white/75 border-b border-white/40 shadow-[0_4px_30px_rgba(21,87,214,0.06)]"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <a href="#home" data-testid="navbar-logo-link" className="flex items-center">
          <Logo size={30} />
        </a>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/60 backdrop-blur-md rounded-full px-2 py-1.5 border border-[#E5E7EB]">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="relative px-4 py-2 text-sm font-medium text-[#111827] hover:text-[#1557D6] transition-colors rounded-full hover:bg-[#DFF2FF]/60"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#riders"
            data-testid="navbar-partner-link"
            className="text-sm font-semibold text-[#111827] hover:text-[#1557D6] px-4 py-2 transition-colors"
          >
            Partner With Us
          </a>
          <motion.a
            href="#notify"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            data-testid="navbar-notify-btn"
            className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(21,87,214,0.25)] transition-all"
            style={{ background: "linear-gradient(90deg, #1557D6, #4DA3FF)" }}
          >
            <Bell className="w-4 h-4" />
            Notify Me
          </motion.a>
        </div>

        {/* Mobile toggle */}
        <button
          data-testid="navbar-mobile-toggle"
          className="md:hidden w-11 h-11 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b border-[#E5E7EB] px-6 py-6"
            data-testid="navbar-mobile-menu"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-2 py-3 rounded-xl text-base font-medium text-[#111827] hover:bg-[#DFF2FF]"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex gap-3 pt-4">
                <a
                  href="#riders"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full py-3 border border-[#E5E7EB] font-semibold text-center"
                >
                  Partner With Us
                </a>
                <a
                  href="#notify"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full py-3 text-white font-semibold text-center"
                  style={{ background: "linear-gradient(90deg, #1557D6, #4DA3FF)" }}
                >
                  Notify Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
