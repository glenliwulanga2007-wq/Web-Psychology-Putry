import React, { useEffect, useState, useRef } from "react";
import { Brain, BookOpen, Target, Users } from "lucide-react";

interface StatItem {
  id: number;
  icon: React.ReactNode;
  targetNum: number;
  prefixSuff: string; // e.g. "12+", "50+", "8", "12–40 Tahun"
  label: string;
}

export default function StatsBar() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef<boolean>(false);

  const stats: StatItem[] = [
    { id: 0, icon: <Brain className="w-8 h-8" />, targetNum: 12, prefixSuff: "Topik Psikologi", label: "Definisi, emosi, coping batin, kepribadian" },
    { id: 1, icon: <BookOpen className="w-8 h-8" />, targetNum: 50, prefixSuff: "Artikel Edukasi", label: "Tulisan edukatif & kajian kasus klinis" },
    { id: 2, icon: <Target className="w-8 h-8" />, targetNum: 8, prefixSuff: "Quiz Interaktif", label: "Evaluasi diri, stres, kepribadian ilmiah" },
    { id: 3, icon: <Users className="w-8 h-8" />, targetNum: 40, prefixSuff: "Tahun Rentang Usia", label: "Edukasi ramah usia remaja & dewasa muda" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          // Run count-up animations
          const duration = 1500; // ms
          const stepTime = 30; // ms
          const steps = duration / stepTime;

          let currentStep = 0;
          const interval = setInterval(() => {
            currentStep++;
            setCounts(() => {
              return stats.map((stat) => {
                const stepVal = Math.floor((stat.targetNum / steps) * currentStep);
                return stepVal > stat.targetNum ? stat.targetNum : stepVal;
              });
            });

            if (currentStep >= steps) {
              clearInterval(interval);
              setCounts(stats.map((s) => s.targetNum));
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative -mt-16 sm:-mt-24 max-w-6xl mx-auto px-4 z-20 pb-12"
      id="stats-section"
    >
      <div className="bg-gradient-to-r from-[#5A7A6A] to-[#7C9E8F] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center gap-4 py-4 sm:py-2 first:pt-0 last:pb-0 lg:px-6 transition-transform hover:scale-[1.03] duration-300"
            >
              <div className="p-3 bg-white/10 rounded-2xl shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-sans font-bold flex items-baseline tracking-tight">
                  <span>{counts[stat.id] === stat.targetNum ? (stat.id === 3 ? "12–40" : counts[stat.id] + "+") : counts[stat.id]}</span>
                </div>
                <div className="text-sm font-serif font-semibold text-white/95 mt-0.5">
                  {stat.prefixSuff}
                </div>
                <p className="text-xs text-[#EDE8DF]/90 mt-1 font-sans leading-relaxed">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
