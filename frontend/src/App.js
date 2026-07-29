import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import "@/App.css";

import { Loader } from "./components/Loader";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Marquee } from "./components/Marquee";
import { Countdown } from "./components/Countdown";
import { Restaurants } from "./components/Restaurants";
import { Riders } from "./components/Riders";
import { DownloadApp } from "./components/DownloadApp";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      lerp: 0.09,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);

    // Anchor click smooth scroll integration
    const handleAnchor = (e) => {
      const t = e.target.closest("a[href^='#']");
      if (!t) return;
      const href = t.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80, duration: 1.2 });
      }
    };
    document.addEventListener("click", handleAnchor);

    // Loader
    const to = setTimeout(() => setLoaded(true), 1600);

    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", handleAnchor);
      clearTimeout(to);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App bg-white text-[#111827] font-body overflow-x-hidden" data-testid="app-root">
      <Loader done={loaded} />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Marquee />
        <Countdown />
        <Restaurants />
        <Riders />
        <DownloadApp />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
