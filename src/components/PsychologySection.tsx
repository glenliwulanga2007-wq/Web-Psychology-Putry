import React, { useState } from "react";
import { basicTopics, TopicCard } from "../types";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";

export default function PsychologySection() {
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedCardId === id) {
      setExpandedCardId(null);
    } else {
      setExpandedCardId(id);
      // Wait for React to render card, then scroll smoothly to center it
      setTimeout(() => {
        const openedElement = document.getElementById(`topic-card-${id}`);
        if (openedElement) {
          openedElement.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    }
  };

  return (
    <section className="py-20 bg-[#F8F6F1] px-4 sm:px-6 lg:px-8 scroll-mt-10" id="psikologi">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#7C9E8F]/10 text-[#5A7A6A] rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dasar Ilmu Kesehatan Jiwa</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D3436] tracking-tight mb-4">
            Dasar-Dasar Psikologi
          </h2>
          <p className="text-base text-[#636E72] leading-relaxed">
            Menyelami aspek-aspek utama pembentuk perilaku, dinamika emosi, kepribadian, serta kesehatan mental dari fondasi sains psikologis tepercaya.
          </p>
        </div>

        {/* 6 Topic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {basicTopics.map((topic, index) => {
            const isExpanded = expandedCardId === topic.id;
            
            // Set dynamic border-top color class based on alternating style
            let accentBorderColor = "border-[#7C9E8F]"; // Sage Green
            let bgAccentClass = "bg-[#7C9E8F]/10 text-[#5A7A6A]";
            if (index % 3 === 1) {
              accentBorderColor = "border-[#89A8C2]"; // Soft Blue
              bgAccentClass = "bg-[#89A8C2]/10 text-[#4A6E8D]";
            } else if (index % 3 === 2) {
              accentBorderColor = "border-[#B8A9D4]"; // Lavender
              bgAccentClass = "bg-[#B8A9D4]/10 text-[#6D5A8F]";
            }

            return (
              <div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                className={`bg-white rounded-3xl border-t-8 ${accentBorderColor} p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 focus-within:ring-2 focus-within:ring-[#7C9E8F]/50`}
                style={{
                  boxShadow: "0 4px 24px rgba(0,0,0,0.04)"
                }}
              >
                {/* Header Info */}
                <div className="flex items-center gap-4 mb-4">
                  <span className={`text-3xl p-3 rounded-2xl ${bgAccentClass} select-none`}>
                    {topic.icon}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D3436]">
                    {topic.title}
                  </h3>
                </div>

                {/* Short Paragraph */}
                <p className="text-sm sm:text-base text-[#636E72] leading-relaxed mb-6 select-none">
                  {topic.shortDesc}
                </p>

                {/* Collapsible Expanded Detail Content */}
                {isExpanded && (
                  <div
                    className="mt-6 pt-6 border-t border-[#EDE8DF] text-xs sm:text-sm text-[#636E72] leading-relaxed animate-fade-in"
                    dangerouslySetInnerHTML={{ __html: topic.detailContent }}
                  />
                )}

                {/* Activator Buttons */}
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => toggleExpand(topic.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all duration-250 border ${
                      isExpanded
                        ? "bg-[#2D3436] text-white border-transparent"
                        : "bg-white text-[#5A7A6A] border-[#EDE8DF] hover:bg-[#EDE8DF]/30"
                    }`}
                    aria-expanded={isExpanded}
                    aria-label={`Baca selengkapnya mengenai ${topic.title}`}
                  >
                    <span>{isExpanded ? "Tutup Detail" : "Baca Selengkapnya"}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
