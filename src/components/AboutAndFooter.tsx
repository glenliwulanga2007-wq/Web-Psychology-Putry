import React, { useState, useEffect } from "react";
import { Brain, Heart, ArrowUp, Github, Sparkles, Mail, MessageCircle } from "lucide-react";

export default function AboutAndFooter() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* 1. ABOUT SECTION */}
      <section className="py-20 bg-[#EDE8DF]/30 px-4 sm:px-6 lg:px-8 select-none border-t border-[#EDE8DF]/60" id="tentang">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EDE8DF]/80 shadow-sm relative overflow-hidden">
            
            {/* Top right decorative background blur */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#7C9E8F]/10 rounded-full blur-2xl" />

            <div className="flex flex-col items-center text-center space-y-6">
              
              <div className="p-3 bg-[#7C9E8F]/15 rounded-2xl text-[#5A7A6A] inline-block">
                <Brain className="w-10 h-10 animate-pulse" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D3436] tracking-tight">
                Tentang MindSpace ID
              </h2>

              <p className="text-sm sm:text-base text-[#636E72] leading-relaxed max-w-2xl">
                <strong>MindSpace ID</strong> adalah inisiatif platform psikoedukasi independen yang didesain tulus untuk menjembatani jurang stigma kesehatan mental di Indonesia. Berfokus menyajikan kajian klinis dasar tepercaya yang dikemas secara ramah visual demi menunjang kesejahteraan emosi remaja dan dewasa muda (usia 12–40 tahun).
              </p>

              {/* Mission list cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-6 text-left">
                <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#EDE8DF] space-y-1">
                  <h4 className="font-bold text-xs sm:text-sm text-[#5A7A6A] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Misi Kami:
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#636E72] leading-relaxed">
                    Menyediakan modul bimbingan stres, kepribadian, serta mekanisme krisis pemulihan mandiri yang bersandar murni pada literatur sains psikologi sahih.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#EDE8DF] space-y-1">
                  <h4 className="font-bold text-xs sm:text-sm text-[#89A8C2] uppercase tracking-wider flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> Nilai luhur:
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#636E72] leading-relaxed">
                    Mengajarkan asih ke batin sendiri (self-compassion) guna menjangkau harmoni keseimbangan batin yang asri bebas dari prasangka negatif.
                  </p>
                </div>
              </div>

              {/* Creator credit note */}
              <div className="text-center pt-8 border-t border-[#EDE8DF] w-full text-xs text-[#B2BEC3] font-sans">
                <p>Website ini dibuat beralih asas pendidikan psikometrik di Indonesia.</p>
                <p className="mt-1">Saran & Masukan: <a href="mailto:glenliwulanga2007@gmail.com" className="text-[#7C9E8F] underline hover:text-[#5A7A6A]">glenliwulanga2007@gmail.com</a></p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN FOOTER */}
      <footer className="bg-[#2D3436] text-[#B2BEC3] py-12 px-4 sm:px-6 lg:px-8 border-t border-[#EDE8DF]/10 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 pb-8 border-b border-[#B2BEC3]/10">
          
          {/* Logo tagline */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-white font-serif font-bold text-2xl flex items-center justify-center md:justify-start gap-2">
              <Brain className="w-6 h-6 text-[#7C9E8F]" />
              <span>MindSpace ID</span>
            </h3>
            <p className="text-xs text-[#B2BEC3]/80 max-w-sm leading-relaxed">
              Platform psikoedukasi andalan kesehatan jiwa terpercaya untuk generasi sehat mental di Indonesia.
            </p>
          </div>

          {/* Social Vector Icons */}
          <div className="flex gap-4">
            <a
              href="mailto:glenliwulanga2007@gmail.com"
              className="p-3 bg-white/5 rounded-2xl hover:bg-[#7C9E8F] hover:text-white transition-all text-[#B2BEC3]"
              aria-label="Email MindSpace ID"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white/5 rounded-2xl hover:bg-[#7C9E8F] hover:text-white transition-all text-[#B2BEC3]"
              aria-label="GitHub MindSpace ID Source"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me"
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white/5 rounded-2xl hover:bg-[#7C9E8F] hover:text-white transition-all text-[#B2BEC3]"
              aria-label="Hubungi WhatsApp Pengembang"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Copy footnote */}
        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-[#B2BEC3]/60">
          <p>© {currentYear} MindSpace ID. All Rights Reserved. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-4">
            <a href="#beranda" className="hover:underline hover:text-white transition-colors">Beranda</a>
            <a href="#psikologi" className="hover:underline hover:text-white transition-colors">Psikologi</a>
            <a href="#gangguan" className="hover:underline hover:text-white transition-colors">Gangguan</a>
            <a href="#quiz" className="hover:underline hover:text-white transition-colors">Uji Kuis</a>
          </div>
        </div>
      </footer>

      {/* 3. FLOATING BACK TO TOP BUTTON */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-4.5 rounded-full shadow-lg bg-[#7C9E8F] text-white hover:bg-[#5A7A6A] hover:scale-105 z-50 cursor-pointer duration-300 transition-all ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
        }`}
        aria-label="Kembali ke atas halaman"
        id="back-to-top-button"
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5]" />
      </button>
    </>
  );
}
