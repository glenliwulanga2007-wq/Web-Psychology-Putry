import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Check, Sparkles, RefreshCw } from "lucide-react";

export default function RelaxationSection() {
  // ─── 1. BOX BREATHING STATE ───
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<"Hirup" | "Tahan" | "Buang" | "Tahan_Out">("Hirup");
  const [breathingSec, setBreathingSec] = useState(4);
  const [breathingCycles, setBreathingCycles] = useState(0);
  const breathingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // ─── 2. BODY SCAN STATE ───
  const [bodyScanActive, setBodyScanActive] = useState(false);
  const [bodyScanStep, setBodyScanStep] = useState(0);
  const [bodyScanTotalSec, setBodyScanTotalSec] = useState(600); // 10 minutes (600s)
  const bodyScanTimerRef = useRef<NodeJS.Timeout | null>(null);

  const bodyScanSteps = [
    "Jejakkan kaki di lantai, pejamkan mata, mulailah berfokus pada tarikan napas halus teratur.",
    "Bawa atensi ketenangan ke telapak kaki kiri & kanan Anda secara bergilir. Rasakan sentuhannya.",
    "Naik perlahan ke area betis, paha, bokong. Lepaskan seluruh ketegangan otot sendi di kaki.",
    "Pindahkan fokus ke bagian organ perut dan rongga dada. Amati kembang kuncup napas alami.",
    "Amati area pundak, bahu, serta leher. Rasakan ketegangan bahu meluruh jatuh seketika.",
    "Kirimkan rasa relaks ke wajah, kendurkan dahi yang mengernyit, katupkan bibir & rahang santai.",
    "Alirkan rasa syukur ke telapak lengan hingga ujung kuku tangan Anda yang telah setia bersenjang.",
    "Sadarilah kesatuan fisik tubuhmu secara utuh, nikmati kedamaian batin seutuhnya di sini."
  ];

  // ─── 3. GROUNDING STATE ───
  const [groundingChecks, setGroundingChecks] = useState<boolean[]>(new Array(15).fill(false));
  const [groundingSuccess, setGroundingSuccess] = useState(false);

  const groundingItems = [
    { id: 0, text: "Benda 1: Cari benda berwarna hijau di sekitarmu.", label: "1. Warna Hijau" },
    { id: 1, text: "Benda 2: Perhatikan sebuah buku atau tumpukan kertas.", label: "2. Lembar Kertas" },
    { id: 2, text: "Benda 3: Cari benda yang memantulkan cahaya (cermin/layar).", label: "3. Pantulan Cahaya" },
    { id: 3, text: "Benda 4: Perhatikan gagang pintu atau sudut meja.", label: "4. Sudut Meja" },
    { id: 4, text: "Benda 5: Temukan tanaman atau elemen kayu alami.", label: "5. Elemen Tanaman" },
    
    { id: 5, text: "Sentuhan 1: Rasakan tekstur dan berat kain celana/rok Anda.", label: "1. Serat Kain" },
    { id: 6, text: "Sentuhan 2: Raba dinginnya ujung meja kayu/besi saat disentuh.", label: "2. Meja Dingin" },
    { id: 7, text: "Sentuhan 3: Elus kelembutan rambut atau kulit lengan Anda sendiri.", label: "3. Rambut/Kulit" },
    { id: 8, text: "Sentuhan 4: Rasakan kerasnya permukaan lantai yang mengampu kakimu.", label: "4. Lantai Kokoh" },
    
    { id: 9, text: "Suara 1: Dengarkan gemerisik tipis kipas angin atau AC di kamar.", label: "1. Hum Kipas/AC" },
    { id: 10, text: "Suara 2: Amati desau lamat kendaraan jauh yang lalu-lalang.", label: "2. Deru Kendaraan" },
    { id: 11, text: "Suara 3: Berfokuslah mencari detak berulang jam dinding terdekat.", label: "3. Detik Jam" },
    
    { id: 12, text: "Aroma 1: Hirup aroma udara segar di hidungmu saat ini.", label: "1. Udara Ruangan" },
    { id: 13, text: "Aroma 2: Cium aroma wangi baju, sabun, atau kafein kopi.", label: "2. Aroma Parfum/Sabun" },
    
    { id: 14, text: "Rasa 1: Basahi lidahmu, sadari rasa netral sisa air yang tersisa.", label: "1. Rasa Netral Lidah" }
  ];

  // ─── 4. PMR STATE ───
  const [pmrActive, setPMRActive] = useState(false);
  const [pmrStep, setPMRStep] = useState(0);
  const [pmrSec, setPmrSec] = useState(7);
  const [pmrState, setPmrState] = useState<"Tegang" | "Rileks">("Tegang");
  const pmrTimerRef = useRef<NodeJS.Timeout | null>(null);

  const pmrSteps = [
    { title: "Tangan (Kepalan)", instruction: "Genggam kuat-kuat kedua telapak tangan Anda sekencang-kencangnya seolah memeras spon keras.", muscleGroup: "hands" },
    { title: "Lengan & Bisep", instruction: "Tekuk siku kedua lengan Anda ke atas, kencangkan otot bisepmu sekeras tenaga.", muscleGroup: "arms" },
    { title: "Bahu & Leher", instruction: "Angkat kedua bahu Anda ke atas setinggi-tingginya sampai hampir menyentuh telinga.", muscleGroup: "shoulders" },
    { title: "Wajah & Mata", instruction: "Kerutkan kening, pejamkan kelopak mata erat-erat, katupkan bibir dan rahang gigimu kencang.", muscleGroup: "face" },
    { title: "Rongga Perut", instruction: "Tarik napas, kencangkan seluruh otot dinding perutmu sekeras kayu seakan menahan benturan.", muscleGroup: "stomach" },
    { title: "Paha & Betis", instruction: "Luruskan kedua kaki Anda ke depan sekencang mungkin, tarik jemari kaki mengarah ke dada.", muscleGroup: "legs" },
    { title: "Telapak Kaki", instruction: "Cengkeram dan tekuk seluruh jari-jari telapak kakimu menekuk masuk ke arah telapak.", muscleGroup: "feet" }
  ];

  // ─── BOX BREATHING EFFECT ───
  useEffect(() => {
    if (breathingActive) {
      breathingTimerRef.current = setInterval(() => {
        setBreathingSec((prev) => {
          if (prev <= 1) {
            // Transition phase
            setBreathingPhase((currentPhase) => {
              if (currentPhase === "Hirup") {
                return "Tahan";
              } else if (currentPhase === "Tahan") {
                return "Buang";
              } else if (currentPhase === "Buang") {
                return "Tahan_Out";
              } else {
                setBreathingCycles((c) => c + 1);
                return "Hirup";
              }
            });
            return 4; // Reset to 4s of next phase
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (breathingTimerRef.current) clearInterval(breathingTimerRef.current);
    }

    return () => {
      if (breathingTimerRef.current) clearInterval(breathingTimerRef.current);
    };
  }, [breathingActive]);

  // ─── BODY SCAN EFFECT ───
  useEffect(() => {
    if (bodyScanActive) {
      bodyScanTimerRef.current = setInterval(() => {
        // Decrement overall timer
        setBodyScanTotalSec((prevTotal) => {
          if (prevTotal <= 1) {
            setBodyScanActive(false);
            return 0;
          }
          
          // Auto-advance step every 75 seconds (600s / 8 steps = 75s per step)
          const currentStepCalc = Math.floor((600 - (prevTotal - 1)) / 75);
          if (currentStepCalc >= 0 && currentStepCalc < 8) {
            setBodyScanStep(currentStepCalc);
          }

          return prevTotal - 1;
        });
      }, 1000);
    } else {
      if (bodyScanTimerRef.current) clearInterval(bodyScanTimerRef.current);
    }
    return () => {
      if (bodyScanTimerRef.current) clearInterval(bodyScanTimerRef.current);
    };
  }, [bodyScanActive]);

  // ─── PMR EFFECT ───
  useEffect(() => {
    if (pmrActive) {
      pmrTimerRef.current = setInterval(() => {
        setPmrSec((prev) => {
          if (prev <= 1) {
            if (pmrState === "Tegang") {
              setPmrState("Rileks");
              return 7; // Rileks phase lasts 7 seconds
            } else {
              // Move to next step in Tegang phase
              setPmrState("Tegang");
              setPMRStep((currStep) => {
                if (currStep >= 6) {
                  // Fully finished!
                  setPMRActive(false);
                  return 0;
                }
                return currStep + 1;
              });
              return 7;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (pmrTimerRef.current) clearInterval(pmrTimerRef.current);
    }
    return () => {
      if (pmrTimerRef.current) clearInterval(pmrTimerRef.current);
    };
  }, [pmrActive, pmrState]);

  // ─── GROUNDING HANDLERS ───
  const handleGroundingClick = (index: number) => {
    const updated = [...groundingChecks];
    updated[index] = !updated[index];
    setGroundingChecks(updated);

    // Filter to check if all 15 items are true
    if (updated.every((val) => val === true)) {
      setGroundingSuccess(true);
    }
  };

  const resetGrounding = () => {
    setGroundingChecks(new Array(15).fill(false));
    setGroundingSuccess(false);
  };

  // Helper formatting for seconds to MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? "0" : ""}${remainingSecs}`;
  };

  return (
    <section className="py-20 bg-[#F8F6F1] px-4 sm:px-6 lg:px-8 scroll-mt-10" id="relaksasi">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D3436] tracking-tight mb-4">
            Teknik Relaksasi & Mindfulness
          </h2>
          <p className="text-base text-[#636E72] leading-relaxed">
            Redakan letusan kepanikan batin seketika menggunakan modul-modul interaktif interaktif yang didesain tulus melatih kedamaian di mana pun Anda bersenjang.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card 1: Box Breathing */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm border border-[#EDE8DF]/60">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl p-3.5 bg-[#7C9E8F]/15 text-[#5A7A6A] rounded-2xl select-none">🌬️</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D3436]">Box Breathing (4-4-4-4)</h3>
                  <p className="text-xs text-[#636E72] font-sans">Teknik pernapasan taktis Navy Seal untuk regulasi saraf darurat.</p>
                </div>
              </div>

              {/* Breathing Loop SVG */}
              <div className="flex flex-col items-center justify-center my-8 bg-[#F8F6F1] p-6 rounded-3xl relative overflow-hidden min-h-[22rem]">
                
                {/* Expanding circle based on phase */}
                <div
                  className={`absolute rounded-full transition-all duration-[4000ms] ease-linear mix-blend-multiply flex items-center justify-center ${
                    !breathingActive
                      ? "w-24 h-24 bg-[#7C9E8F]/10 scale-100"
                      : breathingPhase === "Hirup"
                      ? "w-64 h-64 bg-[#7C9E8F]/20 scale-110"
                      : breathingPhase === "Tahan"
                      ? "w-64 h-64 bg-amber-200/20 scale-110 border-4 border-amber-400/25"
                      : breathingPhase === "Buang"
                      ? "w-24 h-24 bg-[#89A8C2]/20 scale-100"
                      : "w-24 h-24 bg-rose-200/20 scale-100 border-4 border-rose-400/25"
                  }`}
                />

                {/* Main countdown displays */}
                <div className="z-10 text-center select-none">
                  <div className="text-sm font-semibold uppercase tracking-widest text-[#5A7A6A] mb-1">
                    {!breathingActive ? "SIAP LATIHAN" : breathingPhase === "Tahan_Out" ? "TAHAN (HEMBUSAN)" : breathingPhase.toUpperCase()}
                  </div>
                  <div className="text-5xl font-sans font-bold text-[#2D3436]">
                    {breathingSec} <span className="text-2xl font-normal text-[#636E72]">dtk</span>
                  </div>
                  <p className="text-xs text-[#636E72] mt-4 max-w-[15rem] leading-relaxed mx-auto">
                    {!breathingActive
                      ? "Klik Mulai untuk menata siklus paru-paru Anda."
                      : breathingPhase === "Hirup"
                      ? "Hirup udara segar perlahan melalui hidungmu..."
                      : breathingPhase === "Tahan"
                      ? "Kunci napas dalam perutmu, tenangkan saraf..."
                      : breathingPhase === "Buang"
                      ? "Hembuskan perlahan letupan beban melewati celah bibir..."
                      : "Tahan paru-paru dalam keadaan kempes, rasakan keheningan..."}
                  </p>
                </div>

                {/* Stats absolute indicator */}
                <div className="absolute bottom-4 right-4 bg-white/80 px-3 py-1.5 rounded-xl border border-[#EDE8DF] text-xs font-semibold text-[#5A7A6A]">
                  Siklus: {breathingCycles}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4">
              <button
                onClick={() => setBreathingActive(!breathingActive)}
                className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  breathingActive
                    ? "bg-[#2D3436] text-white hover:bg-black"
                    : "bg-[#7C9E8F] text-white hover:bg-[#5A7A6A] shadow-md"
                }`}
              >
                {breathingActive ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Jeda Latihan</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mulai Latihan</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => {
                  setBreathingActive(false);
                  setBreathingPhase("Hirup");
                  setBreathingSec(4);
                  setBreathingCycles(0);
                }}
                className="p-3 bg-white border border-[#EDE8DF] hover:bg-[#EDE8DF]/30 text-[#636E72] rounded-xl transition-all cursor-point"
                aria-label="Atur Ulang Pernapasan"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Card 2: Body Scan Meditation */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm border border-[#EDE8DF]/60">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl p-3.5 bg-[#89A8C2]/15 text-[#4A6E8D] rounded-2xl select-none">🧘</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D3436]">Body Scan Meditation</h3>
                  <p className="text-xs text-[#636E72] font-sans">Lacak kesiagaan fisik & rilis akumulasi beban letih di tubuh.</p>
                </div>
              </div>

              {/* Progress display dashboard */}
              <div className="bg-[#F8F6F1] p-6 rounded-3xl my-8 min-h-[22rem] flex flex-col justify-between">
                
                {/* Header info */}
                <div className="flex justify-between items-center pb-3 border-b border-[#EDE8DF]">
                  <span className="text-xs font-bold text-[#4A6E8D] uppercase tracking-wider select-none">
                    Langkah {bodyScanStep + 1} dari 8
                  </span>
                  <span className="text-sm font-mono font-bold text-[#2D3436]">
                    {formatTime(bodyScanTotalSec)}
                  </span>
                </div>

                {/* Step guide content text */}
                <div className="py-6 flex-grow flex items-center justify-center text-center">
                  <div className="space-y-4">
                    <p className="text-base sm:text-lg font-serif italic text-text-dark leading-relaxed font-semibold px-2 animate-fade-in">
                      "{bodyScanSteps[bodyScanStep]}"
                    </p>
                    <p className="text-[11px] text-[#636E72] font-sans">
                      (Beralih langkah otomatis setiap 1 menit 15 detik)
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full">
                  <div className="flex justify-between text-[11px] text-[#636E72] mb-1">
                    <span>Mulai</span>
                    <span>Selesai (10m)</span>
                  </div>
                  <div className="w-full bg-[#EDE8DF] h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#89A8C2] h-full transition-all duration-1000 ease-linear"
                      style={{ width: `${Math.min(100, ((600 - bodyScanTotalSec) / 600) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4">
              <button
                onClick={() => setBodyScanActive(!bodyScanActive)}
                className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  bodyScanActive
                    ? "bg-[#2D3436] text-white hover:bg-black"
                    : "bg-[#89A8C2] text-white hover:bg-[#4A6E8D] shadow-md"
                }`}
              >
                {bodyScanActive ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Jeda Meditasi</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mulai Meditasi</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => {
                  setBodyScanActive(false);
                  setBodyScanStep(0);
                  setBodyScanTotalSec(600);
                }}
                className="p-3 bg-white border border-[#EDE8DF] hover:bg-[#EDE8DF]/30 text-[#636E72] rounded-xl transition-all cursor-point"
                aria-label="Atur Ulang Meditasi"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Card 3: 5-4-3-2-1 Grounding */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm border border-[#EDE8DF]/60">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl p-3.5 bg-[#B8A9D4]/15 text-[#6D5A8F] rounded-2xl select-none">🌿</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D3436]">5-4-3-2-1 Grounding</h3>
                  <p className="text-xs text-[#636E72] font-sans">Koneksikan indramu ke masa kini saat cemas & disosiasi melanda.</p>
                </div>
              </div>

              {/* Checklist scrolling lists */}
              <div className="bg-[#F8F6F1] p-5 rounded-3xl my-8 min-h-[22rem] max-h-[22rem] overflow-y-auto scrollbar-thin">
                {groundingSuccess ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4 animate-scale-in">
                    <span className="text-5xl">🏆</span>
                    <h4 className="text-xl font-serif font-bold text-[#5A7A6A]">Grounding Selesai!</h4>
                    <p className="text-sm text-[#636E72] max-w-[18rem] leading-relaxed mx-auto">
                      Sempurna. Anda berhasil melacak pemicu, melambatkan laju batin, dan menghubungkan kesadaranmu kembali ke bumi. Ambil napas panjang yang segar.
                    </p>
                    <button
                      onClick={resetGrounding}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7C9E8F] text-white text-xs font-semibold rounded-xl hover:bg-[#5A7A6A] shadow-sm transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Ulangi Latihan</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Groups split by senses */}
                    <div>
                      <h4 className="text-xs font-bold text-[#6D5A8F] uppercase tracking-wide mb-2 select-none">👁️ 5 Hal Dilihat:</h4>
                      <div className="space-y-2">
                        {groundingItems.slice(0, 5).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleGroundingClick(item.id)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                              groundingChecks[item.id]
                                ? "bg-[#B8A9D4]/10 border-[#B8A9D4] text-[#2D3436]"
                                : "bg-white border-[#EDE8DF] text-[#636E72] hover:bg-[#EDE8DF]/20"
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                              groundingChecks[item.id] ? "bg-[#B8A9D4] border-transparent text-white" : "border-[#EDE8DF]"
                            }`}>
                              {groundingChecks[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[#6D5A8F] uppercase tracking-wide mb-2 select-none">🤝 4 Hal Disentuh:</h4>
                      <div className="space-y-2">
                        {groundingItems.slice(5, 9).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleGroundingClick(item.id)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                              groundingChecks[item.id]
                                ? "bg-[#B8A9D4]/10 border-[#B8A9D4] text-[#2D3436]"
                                : "bg-white border-[#EDE8DF] text-[#636E72] hover:bg-[#EDE8DF]/20"
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                              groundingChecks[item.id] ? "bg-[#B8A9D4] border-transparent text-white" : "border-[#EDE8DF]"
                            }`}>
                              {groundingChecks[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[#6D5A8F] uppercase tracking-wide mb-2 select-none">👂 3 Hal Didengar:</h4>
                      <div className="space-y-2">
                        {groundingItems.slice(9, 12).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleGroundingClick(item.id)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                              groundingChecks[item.id]
                                ? "bg-[#B8A9D4]/10 border-[#B8A9D4] text-[#2D3436]"
                                : "bg-white border-[#EDE8DF] text-[#636E72] hover:bg-[#EDE8DF]/20"
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                              groundingChecks[item.id] ? "bg-[#B8A9D4] border-transparent text-white" : "border-[#EDE8DF]"
                            }`}>
                              {groundingChecks[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[#6D5A8F] uppercase tracking-wide mb-2 select-none">👃 2 Hal Dicium:</h4>
                      <div className="space-y-2">
                        {groundingItems.slice(12, 14).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleGroundingClick(item.id)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                              groundingChecks[item.id]
                                ? "bg-[#B8A9D4]/10 border-[#B8A9D4] text-[#2D3436]"
                                : "bg-white border-[#EDE8DF] text-[#636E72] hover:bg-[#EDE8DF]/20"
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                              groundingChecks[item.id] ? "bg-[#B8A9D4] border-transparent text-white" : "border-[#EDE8DF]"
                            }`}>
                              {groundingChecks[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[#6D5A8F] uppercase tracking-wide mb-2 select-none">👅 1 Hal Dirasakan:</h4>
                      <div className="space-y-2">
                        {groundingItems.slice(14, 15).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleGroundingClick(item.id)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                              groundingChecks[item.id]
                                ? "bg-[#B8A9D4]/10 border-[#B8A9D4] text-[#2D3436]"
                                : "bg-white border-[#EDE8DF] text-[#636E72] hover:bg-[#EDE8DF]/20"
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                              groundingChecks[item.id] ? "bg-[#B8A9D4] border-transparent text-white" : "border-[#EDE8DF]"
                            }`}>
                              {groundingChecks[item.id] && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            </div>

            {/* Checklist summary percentage bar */}
            <div className="w-full">
              <div className="flex justify-between text-xs text-[#2D3436] font-semibold mb-1.5 select-none">
                <span>Progress Grounding:</span>
                <span>{Math.round((groundingChecks.filter(Boolean).length / 15) * 100)}%</span>
              </div>
              <div className="w-full bg-[#EDE8DF] h-3 rounded-full overflow-hidden">
                <div
                  className="bg-[#B8A9D4] h-full transition-all duration-300"
                  style={{ width: `${(groundingChecks.filter(Boolean).length / 15) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Card 4: Progressive Muscle Relaxation (PMR) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm border border-[#EDE8DF]/60">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl p-3.5 bg-[#7C9E8F]/15 text-[#5A7A6A] rounded-2xl select-none">💪</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D3436]">Muscle Relaxation (PMR)</h3>
                  <p className="text-xs text-[#636E72] font-sans">Kramkan lalu rilis sirkulasi ketegangan sendi motorik badan.</p>
                </div>
              </div>

              {/* Dynamic Muscle Highlight SVG Visualizer */}
              <div className="bg-[#F8F6F1] p-6 rounded-3xl my-8 min-h-[22rem] flex flex-col sm:flex-row items-center gap-6 justify-between relative">
                
                {/* SVG Figure Diagram */}
                <div className="w-32 h-64 flex items-center justify-center shrink-0 select-none">
                  <svg viewBox="0 0 100 200" className="w-full h-full max-h-[15rem]">
                    {/* Head / Face */}
                    <circle
                      cx="50"
                      cy="25"
                      r="12"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "face"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    {/* Neck / Shoulders */}
                    <path
                      d="M 35 45 C 40 40, 60 40, 65 45 L 75 55 L 70 65 L 60 55 L 40 55 L 30 65 L 25 55 Z"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "shoulders"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    {/* Stomach / Chest */}
                    <rect
                      x="35"
                      y="58"
                      width="30"
                      height="50"
                      rx="4"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "stomach"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    {/* Arms */}
                    <path
                      d="M 23 58 Q 12 90 14 110"
                      className={`transition-all duration-300 fill-none stroke-3 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "arms"
                          ? "stroke-red-400 stroke-[5px]"
                          : "stroke-stone-300"
                      }`}
                    />
                    <path
                      d="M 77 58 Q 88 90 86 110"
                      className={`transition-all duration-300 fill-none stroke-3 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "arms"
                          ? "stroke-red-400 stroke-[5px]"
                          : "stroke-stone-300"
                      }`}
                    />
                    {/* Hands */}
                    <circle
                      cx="14"
                      cy="114"
                      r="5"
                      className={`transition-all duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "hands"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    <circle
                      cx="86"
                      cy="114"
                      r="5"
                      className={`transition-all duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "hands"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    {/* Legs */}
                    <rect
                      x="36"
                      y="112"
                      width="11"
                      height="65"
                      rx="3"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "legs"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    <rect
                      x="53"
                      y="112"
                      width="11"
                      height="65"
                      rx="3"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "legs"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    {/* Feet */}
                    <ellipse
                      cx="41"
                      cy="181"
                      rx="8"
                      ry="4"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "feet"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                    <ellipse
                      cx="59"
                      cy="181"
                      rx="8"
                      ry="4"
                      className={`transition-colors duration-300 ${
                        pmrActive && pmrState === "Tegang" && pmrSteps[pmrStep].muscleGroup === "feet"
                          ? "fill-red-400 stroke-red-500 stroke-2"
                          : "fill-stone-300 stroke-stone-400"
                      }`}
                    />
                  </svg>
                </div>

                {/* Info Text */}
                <div className="flex-grow flex flex-col justify-between h-48 py-2 text-center sm:text-left">
                  <div>
                    <span className="text-[10px] font-bold text-[#5A7A6A] bg-[#7C9E8F]/15 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Langkah {pmrStep + 1} dari 7
                    </span>
                    <h4 className="text-lg font-serif font-bold text-[#2D3436] mt-3 tracking-tight">
                      {pmrSteps[pmrStep].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed mt-2 p-1 bg-white/70 rounded-xl max-w-[17rem]">
                      {pmrSteps[pmrStep].instruction}
                    </p>
                  </div>

                  {/* Active Step Phase Timer Badge */}
                  <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                    <span className={`px-3 py-1 rounded-xl text-xs font-semibold ${
                      !pmrActive
                        ? "bg-stone-100 text-stone-500"
                        : pmrState === "Tegang"
                        ? "bg-rose-100 text-rose-600 animate-pulse"
                        : "bg-emerald-100 text-emerald-600"
                    }`}>
                      {!pmrActive ? "READY" : pmrState === "Tegang" ? "KENCANGKAN OTOT" : "RELAX JEDA"}
                    </span>
                    <span className="text-3xl font-bold text-[#2D3436]">
                      {pmrSec}<span className="text-sm font-normal text-[#636E72] ml-0.5">dtk</span>
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4">
              <button
                onClick={() => setPMRActive(!pmrActive)}
                className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  pmrActive
                    ? "bg-[#2D3436] text-white hover:bg-black"
                    : "bg-[#7C9E8F] text-white hover:bg-[#5A7A6A] shadow-md"
                }`}
              >
                {pmrActive ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Jeda Latihan</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mulai Latihan</span>
                  </>
                )}
              </button>
              
              <button
                onClick={() => {
                  setPMRActive(false);
                  setPMRStep(0);
                  setPmrSec(7);
                  setPmrState("Tegang");
                }}
                className="p-3 bg-white border border-[#EDE8DF] hover:bg-[#EDE8DF]/30 text-[#636E72] rounded-xl transition-all cursor-point"
                aria-label="Atur Ulang PMR"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
