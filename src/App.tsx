import React, { useState, useEffect } from "react";
import HeaderNavbar from "./components/HeaderNavbar";
import StatsBar from "./components/StatsBar";
import PsychologySection from "./components/PsychologySection";
import DisordersSection from "./components/DisordersSection";
import RelaxationSection from "./components/RelaxationSection";
import QuizSection from "./components/QuizSection";
import ResourcesSection from "./components/ResourcesSection";
import AboutAndFooter from "./components/AboutAndFooter";
import { HeroScrollDemo } from "../components/ui/demo";
import { ArrowRight, HelpCircle, Heart, Check, Sparkles } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("beranda");

  // Intersection Observer for scroll-highlighting the Navbar
  useEffect(() => {
    const sections = ["beranda", "psikologi", "gangguan", "relaksasi", "quiz", "tentang"];
    const observers = sections.map((secId) => {
      const element = document.getElementById(secId);
      if (!element) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(secId);
            }
          });
        },
        {
          rootMargin: "-40% 0px -50% 0px", // Active zone in vertical middle of viewport
        }
      );

      observer.observe(element);
      return { element, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // adjust offset for sticky glassmorphism navbar
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] selection:bg-[#7C9E8F]/30 selection:text-[#2D3436] font-sans antialiased text-[#2D3436]" id="app-root">
      
      {/* 1. STICKY GLASSMORPHISM NAVBAR */}
      <HeaderNavbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* 2. HERO SECTION */}
      <section
        className="relative min-h-screen pt-24 pb-20 overflow-hidden flex flex-col items-center justify-center mesh-gradient select-none"
        id="beranda"
      >
        {/* Floating Blurry Decorative Orbs */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-white/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#B8A9D4]/25 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#89A8C2]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          
          {/* Clinical Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur-md text-white border border-white/25 rounded-full text-xs font-semibold uppercase tracking-wider mb-8 animate-fade-in shadow-sm">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>Berbasis Ilmu Psikologi Klinis</span>
          </div>

          {/* Subtitle */}
          <p className="text-white/90 text-sm sm:text-base md:text-lg font-medium max-w-2xl tracking-wide leading-relaxed animate-fade-in font-sans mb-1 select-none">
            Platform edukasi psikologi terpercaya untuk generasi sehat mental.
          </p>

          {/* Integration of Aceternity 3D Perspective Scroll Card */}
          <div className="w-full max-w-5xl -mx-4 sm:mx-0">
            <HeroScrollDemo />
          </div>

          {/* Prompt CTA Section below the scroll animation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center -mt-36 md:-mt-48 mb-8 w-full max-w-md px-4 shrink-0">
            <button
              onClick={() => handleScrollTo("psikologi")}
              className="w-full sm:w-auto py-4 px-8 bg-white text-[#5A7A6A] font-bold text-sm rounded-2xl hover:bg-[#EDE8DF] shadow-md transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Mulai Belajar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo("quiz")}
              className="w-full sm:w-auto py-4 px-8 bg-transparent border-2 border-white text-white font-bold text-sm rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Ikuti Quiz</span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-8 animate-bounce flex flex-col items-center select-none opacity-80 shrink-0">
            <span className="text-[10px] uppercase font-bold text-white tracking-widest mb-1.5">Skrol ke bawah</span>
            <div className="w-1.5 h-6 bg-white rounded-full relative overflow-hidden">
              <div className="w-full h-1/2 bg-[#5A7A6A] rounded-full absolute top-0 animate-infinite" />
            </div>
          </div>

        </div>
      </section>

      {/* 3. TRANSITIONAL STATISTICS BAR */}
      <StatsBar />

      {/* 4. PSYCHOLOGY SECTION */}
      <PsychologySection />

      {/* 5. MENTAL DISORDERS SECTION */}
      <DisordersSection />

      {/* 6. RELAXATION TIMERS SECTION */}
      <RelaxationSection />

      {/* 7. PLAYABLE QUIZ SECTION */}
      <QuizSection />

      {/* 8. HELP & LOCAL HOTLINES SECTION */}
      <ResourcesSection />

      {/* 9. ABOUT & FULL FOOTER SECTION */}
      <AboutAndFooter />

    </div>
  );
}
