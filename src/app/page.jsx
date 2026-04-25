"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Struggle from "@/components/landing/Struggle";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Testimonials from "@/components/landing/Testimonials";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("oratio-dark");
      if (stored === "false") setDark(false);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem("oratio-dark", String(dark)); } catch {}
    return () => { document.documentElement.removeAttribute("data-theme"); };
  }, [dark]);

  return (
    <div className="o-page">
      <Nav dark={dark} setDark={setDark} />
      <main>
        <Hero />
        <Struggle />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
