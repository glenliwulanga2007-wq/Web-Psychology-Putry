import React from "react";
import { Phone, ExternalLink, HelpCircle, ArrowRight, AppWindow } from "lucide-react";

export default function ResourcesSection() {
  const hotlines = [
    {
      name: "Into The Light Indonesia",
      phone: "119",
      extension: "ext 8",
      desc: "Layanan pencegahan bunuh diri dan panduan penanganan krisis mental darurat di bawah Kemenkes RI.",
      actionLabel: "Hubungi (119 ext 8)",
      telLink: "tel:119",
    },
    {
      name: "Kementerian Kesehatan (Sejiwa)",
      phone: "119",
      extension: "",
      desc: "Layanan konseling psikologis gratis dari pemerintah pusat Republik Indonesia selama masa adaptasi.",
      actionLabel: "Hubungi Sejiwa 119",
      telLink: "tel:119",
    },
    {
      name: "Yayasan Pulih",
      phone: "(021) 788-42580",
      extension: "",
      desc: "Lembaga non-profit penyedia jasa bantuan psikoterapi dan pemulihan trauma sosial terpercaya di Jakarta.",
      actionLabel: "Hubungi Pulih",
      telLink: "tel:02178842580",
    },
  ];

  const appRecommendations = [
    { name: "Riliv (Indonesia)", type: "Meditation & Counseling", desc: "Aplikasi buatan anak bangsa Indonesia yang mempertemukan pengguna dengan psikolog berlisensi secara daring serta sarat ribuan panduan relaksasi audio." },
    { name: "Calm", type: "Ambient Sound & Sleep", desc: "Aplikasi penunjang kesehatan mental global terbaik untuk suara hujan pengantar tidur lelap, binaural beat penenang, serta narasi visual pengantar penat." },
    { name: "Headspace", type: "Guided Mindfulness", desc: "Aplikasi sarat kartun edukatif interaktif menyenangkan yang memandu teknik bersenjang meditasi dari tingkat dasar hingga teknik konsentrasi tinggi." }
  ];

  return (
    <section className="py-20 bg-[#F8F6F1] px-4 sm:px-6 lg:px-8 select-none" id="resources-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D3436] tracking-tight mb-4">
            Bantuan & Sumber Daya
          </h2>
          <p className="text-base text-[#636E72] leading-relaxed">
            Menghadapi masa krisis batin bukanlah aib kelemahan. Berikut adalah kompilasi nomor darurat, panduan profesional, serta alat bantu penunjang ketenangan mental batin gratis Anda.
          </p>
        </div>

        {/* Major Hotline Card Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-6xl mx-auto">
          {hotlines.map((hot, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-2 border-rose-100 hover:border-rose-300 transition-colors shadow-sm"
              style={{ boxShadow: "0 4px 24px rgba(225,50,50,0.01)" }}
              id={`hotline-card-${idx}`}
            >
              <div>
                <div className="flex items-center gap-3 mb-4 text-rose-500">
                  <span className="p-3 bg-rose-50 rounded-2xl">
                    <Phone className="w-5 h-5 fill-current" />
                  </span>
                  <h3 className="font-serif font-bold text-[#2D3436] text-lg sm:text-xl">
                    {hot.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed mb-6">
                  {hot.desc}
                </p>
              </div>

              <a
                href={hot.telLink}
                className="w-full py-3 bg-rose-500 text-white text-xs font-bold rounded-xl hover:bg-rose-600 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                aria-label={`Hubungi telepon ${hot.name}`}
              >
                <span>{hot.actionLabel}</span>
                {hot.extension && <span className="text-[10px] text-rose-100 font-normal">({hot.extension})</span>}
              </a>
            </div>
          ))}
        </div>

        {/* Dual Split: Find Therapist Steps vs Recommended Apps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Column A: How to Consult steps */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#5A7A6A] border-b border-[#EDE8DF] pb-3 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-[#7C9E8F]" />
              <span>Cara Menemukan Psikolog Profesional</span>
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-full bg-[#7C9E8F] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-1">1</span>
                <div>
                  <h4 className="font-bold text-[#2D3436] text-sm sm:text-base">Gunakan BPJS Kesehatan (Gratis)</h4>
                  <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed mt-1">
                    Kunjungi FKTP (Fasilitas Kesehatan Tingkat Pertama) seperti Puskesmas Anda terlebih dahulu untuk konsultasi awal. Minta rujukan tertulis guna mengakses faskes rujukan tingkat lanjut di RSUD terdekat yang memiliki unit poli jiwa berlisensi.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-full bg-[#89A8C2] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-1">2</span>
                <div>
                  <h4 className="font-bold text-[#2D3436] text-sm sm:text-base">Mendaftar Daring (Online App)</h4>
                  <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed mt-1">
                    Gunakan portal telemedika terpercaya seperti Halodoc, Alodokter, atau Riliv untuk menjadwalkan konsultasi psikologis tanpa sekat geografis langsung dari kamar pribadi Anda.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-full bg-[#B8A9D4] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-1">3</span>
                <div>
                  <h4 className="font-bold text-[#2D3436] text-sm sm:text-base">Kunjungi Biro Psikologi Terdekat</h4>
                  <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed mt-1">
                    Mencari klinik biro psikologi swasta resmi yang berada di kabupaten kota Anda melalui database Himpunan Psikologi Indonesia (HIMPSI) terdekat di wilayahmu.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column B: Apps list */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#5A7A6A] border-b border-[#EDE8DF] pb-3 flex items-center gap-2">
              <AppWindow className="w-6 h-6 text-[#89A8C2]" />
              <span>Rekomendasi Aplikasi Kesehatan Jiwa</span>
            </h3>

            <div className="space-y-4">
              {appRecommendations.map((app, aIdx) => (
                <div key={aIdx} className="bg-white p-5 rounded-2xl border border-[#EDE8DF]/80 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-[#2D3436] text-sm sm:text-base">{app.name}</h4>
                      <span className="text-[10px] uppercase font-bold text-[#7C9E8F] bg-[#7C9E8F]/10 px-2 py-0.5 rounded-full">{app.type}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed">
                      {app.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
