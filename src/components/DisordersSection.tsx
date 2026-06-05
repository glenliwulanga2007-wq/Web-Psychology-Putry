import React, { useState } from "react";
import { listDisorders } from "../types";
import { AlertCircle, CheckCircle2, ShieldAlert, Heart, Calendar } from "lucide-react";

type TabType = "umum" | "remaja" | "dewasa";

export default function DisordersSection() {
  const [activeTab, setActiveTab] = useState<TabType>("umum");

  const tabs = [
    { id: "umum", name: "Umum", label: "Masyarakat Umum" },
    { id: "remaja", name: "Remaja", label: "Pelajar & Masa Remaja (12-18)" },
    { id: "dewasa", name: "Dewasa", label: "Karir & Dewasa Muda (18-40)" },
  ];

  return (
    <section className="py-20 bg-[#EDE8DF]/30 px-4 sm:px-6 lg:px-8 scroll-mt-10" id="gangguan">
      <div className="max-w-7xl mx-auto">
        
        {/* Title & Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D3436] tracking-tight mb-4">
            Memahami Gangguan Mental
          </h2>
          <p className="text-base text-[#636E72] leading-relaxed">
            Mengenal lebih dalam berbagai macam spektrum tantangan psikologi klinis harian guna menepis stigma sosial negatif di Indonesia.
          </p>
        </div>

        {/* Disclaimer Banner */}
        <div className="max-w-4xl mx-auto mb-10 bg-amber-50 border-l-4 border-amber-400 p-4 sm:p-5 rounded-2xl shadow-sm flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-sm">
            <h4 className="font-bold text-amber-900 uppercase tracking-wide">Pemberitahuan Konten Edukasi</h4>
            <p className="text-amber-800 mt-1 leading-relaxed">
              Seluruh informasi di situs ini murni diproduksi untuk tujuan edukasi dasar psikologis secara teoretis. Menilai batin pribadi tidak setara dengan <strong>diagnosis medis</strong> resmi. Apabila Anda atau orang terdekat merasakan keluhan mental akut berkelanjutan, mohon segera berkonsultasi secara patut ke Psikolog Klinis profesional.
            </p>
          </div>
        </div>

        {/* Tab Buttons Container */}
        <div className="flex justify-center max-w-md mx-auto mb-12 bg-white rounded-2xl p-1.5 shadow-sm border border-[#EDE8DF]">
          <div className="flex w-full" role="tablist">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`w-full text-center py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#7C9E8F] text-white shadow-sm"
                      : "text-[#636E72] hover:bg-[#EDE8DF]/40 hover:text-[#5A7A6A]"
                  }`}
                  role="tab"
                  aria-selected={isSelected}
                  id={`tab-btn-${tab.id}`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {listDisorders[activeTab].map((disorder) => (
            <div
              key={disorder.id}
              className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-transform hover:translate-y-[-2px] duration-300"
              style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}
              id={`disorder-card-${disorder.id}`}
            >
              <div>
                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#5A7A6A] pb-4 border-b border-[#EDE8DF] mb-6 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#7C9E8F] rounded-full shrink-0" />
                  {disorder.title}
                </h3>

                {/* Grid Lists */}
                <div className="space-y-6">
                  {/* Symptoms */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7C9E8F] mb-2 select-none">🚨 Gejala Umum:</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#636E72] text-sm leading-relaxed">
                      {disorder.symptoms.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Causes */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#89A8C2] mb-2 select-none">🧪 Faktor Pemicu:</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#636E72] text-sm leading-relaxed">
                      {disorder.causes.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Coping */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B8A9D4] mb-2 select-none">🧘 Pertolongan Pertama (Coping):</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#636E72] text-sm leading-relaxed">
                      {disorder.coping.map((cop, idx) => (
                        <li key={idx}>{cop}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Professional Recommendation */}
                  <div className="bg-[#F8F6F1] rounded-2xl p-4 border-l-4 border-[#7C9E8F]">
                    <h5 className="font-bold text-[#5A7A6A] text-xs uppercase tracking-wide flex items-center gap-1.5 mb-1 select-none">
                      <Heart className="w-3.5 h-3.5 shrink-0" />
                      Intervensi Profesional:
                    </h5>
                    <p className="text-[#636E72] text-xs sm:text-sm leading-relaxed">
                      {disorder.professionalHelp}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mitos vs Fakta segment if present */}
              {disorder.mitosFakta && (
                <div className="mt-8 pt-6 border-t border-[#EDE8DF]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-4 select-none">🎭 Mitos vs Fakta Klinis:</h4>
                  <div className="space-y-4">
                    {disorder.mitosFakta.map((item, idx) => (
                      <div key={idx} className="bg-rose-50/25 p-4 rounded-2xl border border-rose-100 space-y-2">
                        <p className="text-xs leading-relaxed text-[#2D3436]">
                          ❌ <strong className="text-rose-600">MITOS:</strong> <em>{item.mitos}</em>
                        </p>
                        <p className="text-xs leading-relaxed text-[#636E72]">
                          ✅ <strong className="text-emerald-600">FAKTA:</strong> {item.fakta}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
