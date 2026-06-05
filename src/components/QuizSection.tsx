import React, { useState } from "react";
import { quizList, Quiz, QuizQuestion } from "../types";
import { Award, ArrowRight, RotateCcw, Share2, CornerDownRight, BarChart3, CheckSquare, Sparkles } from "lucide-react";

export default function QuizSection() {
  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]); // Keeps track of chosen options or scores
  const [showResults, setShowResults] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentQuiz = quizList.find((q) => q.id === selectedQuizId);

  const handleStartQuiz = (id: string) => {
    setSelectedQuizId(id);
    setCurrentIdx(0);
    setAnswers([]);
    setShowResults(false);
    setCopied(false);
  };

  const handleSelectAnswer = (option: any) => {
    const updated = [...answers];
    updated[currentIdx] = option;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (!currentQuiz) return;
    if (currentIdx < currentQuiz.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleResetQuiz = () => {
    setCurrentIdx(0);
    setAnswers([]);
    setShowResults(false);
    setCopied(false);
  };

  const handleExitQuiz = () => {
    setSelectedQuizId(null);
    setCurrentIdx(0);
    setAnswers([]);
    setShowResults(false);
    setCopied(false);
  };

  // ─── QUIZ CALCULATING UTILS ───

  // 1. Emotion Quiz MCQ Calculation
  const calculateEmotionQuiz = () => {
    const score = answers.reduce((sum, item) => sum + (item?.points || 0), 0);
    let level = "";
    let color = "";
    let description = "";
    let tips: string[] = [];

    if (score >= 10 && score <= 18) {
      level = "Rendah: Kebingungan Emosional (Emotional Disconnection)";
      color = "text-rose-500 bg-rose-50 border-rose-200";
      description = "Kamu cenderung memendam emosi, menutup diri dari perasaan rentan, atau belum terbiasa memaknai sinyal-sinyal emosional tubuhmu.";
      tips = [
        "Mulai luangkan waktu menulis jurnal harian untuk mengurai ketakutan hati.",
        "Praktikkan melabeli emosi harian secara spesifik alih-alih menganggap 'biasa saja'.",
        "Belajar merangkul perasaan sedih atau marah sebagai komponen biologis manusiawi yang sah."
      ];
    } else if (score >= 19 && score <= 27) {
      level = "Sedang: Cukup Sadar Emosi (Emerging Awareness)";
      color = "text-amber-600 bg-amber-50 border-amber-200";
      description = "Kamu sudah menyadari adanya getaran emosi batin, namun terkadang masih kesulitan menyalurkan kemarahan atau kegelisahan secara seimbang.";
      tips = [
        "Latih pernapasan lambat (seperti teknik Box Breathing) saat amigdala emosimu tersulut.",
        "Terapkan asertivitas saat harus mengomunikasikan batasan personal kepada orang dekat.",
        "Refleksikan pola-pola pikiran otomatis negatif sebelum bereaksi meledak-ledak."
      ];
    } else if (score >= 28 && score <= 35) {
      level = "Baik: Cerdas Emosional Stabil (Highly Emotionally Aware)";
      color = "text-[#5A7A6A] bg-[#7C9E8F]/10 border-[#7C9E8F]/30";
      description = "Selamat. Kamu memiliki keselarasan emosi yang baik. Mampu menengahi konflik interpersonal tanpa gegabah menyakiti batin batin sendiri maupun batin sesamu.";
      tips = [
        "Konsisten asah empati dengan rutin mendengarkan aktif keluhan curhat kawan sekitar.",
        "Tepuk batinmu sebagai bentuk apresiasi (self-compassion) saat berhasil melewati masa sulit.",
        "Eksplorasi meditasi hening tingkat lanjut untuk mengokohkan kestabilan jiwa."
      ];
    } else {
      level = "Sangat Baik: Guru Emosional (Exceptional Emotional Intuition)";
      color = "text-indigo-600 bg-indigo-50 border-indigo-200";
      description = "Luar biasa. Pemahaman emosimu sangat kaya dan dalam. Kamu peka terhadap pergeseran batin sekecil apa pun dan memiliki kecakapan empati luhur yang tinggi.";
      tips = [
        "Jadilah lentera pendukung bagi teman sebayamu yang sedang bingung mencari jati diri.",
        "Terus pertahankan kejernihan batin dengan membiasakan gaya komunikasi I-Statement.",
        "Lengkapi kepedulian sosialmu dengan mempelajari konsep-konsep asuh klinis modern."
      ];
    }

    return { score, max: 40, level, color, description, tips };
  };

  // 2. Stress Quiz Likert calculation (0 to 4 points per q, total max 40)
  const calculateStressQuiz = () => {
    const score = answers.reduce((sum, item) => sum + (item?.score || 0), 0);
    let level = "";
    let color = "";
    let description = "";
    let tips: string[] = [];

    if (score >= 0 && score <= 13) {
      level = "Tingkat Stres Rendah (Low Stress)";
      color = "text-[#5A7A6A] bg-[#EDE8DF] border-[#7C9E8F]";
      description = "Batinmu berada dalam kondisi yang sangat kondusif, rileks, dan memiliki kendali yang luar biasa terhadap gejolak pemicu khawatir.";
      tips = [
        "Teruskan olahraga teratur dan kebiasaan tidur seimbang yang saat ini Anda jalani.",
        "Jaga batasan produktivitas harianmu tetap sehat.",
        "Sempatkan mengonsumsi buku menarik atau bincang hangat bersama sanak saudara."
      ];
    } else if (score >= 14 && score <= 26) {
      level = "Tingkat Stres Sedang (Moderate Stress)";
      color = "text-amber-600 bg-amber-50 border-amber-300";
      description = "Ada penumpukan ketegangan mental di pundak Anda saat ini. Kapasitas adaptasimu agak kewalahan merespons tumpukan beban hidup harian.";
      tips = [
        "Atur ulang manajemen tugas dengan Metode Pomodoro dan singkirkan penunda kerja.",
        "Praktikkan meditasi Body Scan atau relaksasi otot PMR secara berkala seminggu 3 kali.",
        "Batasi konsumsi sosmed demi meredam kecemburuan batin (Digital Detox)."
      ];
    } else {
      level = "Tingkat Stres Tinggi (High Stress Severity)";
      color = "text-rose-600 bg-rose-50 border-rose-300";
      description = "Peringatan Darurat. Saraf mental batinmu terlalu tegang karena tertekan tuntutan tinggi yang melampaui cadangan energimu. Berisiko memicu migrain atau lesu fatal.";
      tips = [
        "Hentikan sementara aktivitas belajar/kerja kaku, sediakan jeda libur minimal 2 hari penuh.",
        "Kurangi asupan minuman berkafein, lakukan olahraga kardio ringan agar saraf melepas dopamin.",
        "Sangat disarankan berkonsultasi secara tatap muka dengan Konselor klinis atau Psikolog."
      ];
    }

    return { score, max: 40, level, color, description, tips };
  };

  // 3. Personality Big Five OCEAN calculation
  const calculateBigFiveQuiz = () => {
    // 5 Traits: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism
    // Map points to corresponding trait
    const scores = {
      Openness: 0,
      Conscientiousness: 0,
      Extraversion: 0,
      Agreeableness: 0,
      Neuroticism: 0,
    };

    answers.forEach((ans) => {
      if (ans && ans.trait) {
        const t = ans.trait as keyof typeof scores;
        scores[t] += ans.score || 0;
      }
    });

    // Each trait max score is 15 (3 questions * 5)
    // Find dominant trait
    let dominant: keyof typeof scores = "Openness";
    let maxVal = -1;

    (Object.keys(scores) as (keyof typeof scores)[]).forEach((key) => {
      if (scores[key] > maxVal) {
        maxVal = scores[key];
        dominant = key;
      }
    });

    const oceanDetails = {
      Openness: {
        title: "Openness to Experience (Keterbukaan Berpikir)",
        desc: "Kamu berjiwa seni, penasaran tinggi, dipenuhi letupan imajinasi kreatif, senang berkelana ke gagasan filosofis baru, dan menentang rutinitas kaku berulang.",
        career: "Sutradara, Ilmuwan, Desainer, Seniman, Penulis Konten Kreatif."
      },
      Conscientiousness: {
        title: "Conscientiousness (Keteraturan & Disiplin)",
        desc: "Kamu adalah pribadi yang sangat rapi, berdisiplin tinggi, bertanggung jawab, gigih di meja belajar, memikirkan jangka panjang, dan dapat diandalkan.",
        career: "Manajer, Auditor, Akuntan, Insinyur, Dokter Klinis."
      },
      Extraversion: {
        title: "Extraversion (Antusiasme Sosial)",
        desc: "Kamu ramah, lincah bersenjang, gampang mencairkan kesunyian gerbang, dan memperoleh letupan amunisi energi segar setiap berkumpul bersama orang ramai.",
        career: "Humas, Sales, Penyiar, MC Acara, Pengusaha Hubungan Internasional."
      },
      Agreeableness: {
        title: "Agreeableness (Kepedulian & Keharmonisan)",
        desc: "Kamu dipenuhi kebaikan hati, toleransi luhur, berempati tebal, senang merajut kohesi sosial tanpa pertengkaran, dan dapat mendengarkan secara tulus.",
        career: "Konselor Psikologi, Guru, Pekerja Sosial, Dokter Anak, Mediator Hukum."
      },
      Neuroticism: {
        title: "Neuroticism (Kerentanan Emosional)",
        desc: "Kamu memiliki kedalaman rasa, sangat perasa dan mudah cemas. Hal ini membuatmu sangat peka terhadap ketidakberesan lingkungan, namun rentan dilanda khawatir berlebih.",
        career: "Analis Risiko, Kurator Galeri Seni, Penyair Sastra, Peneliti Kualitatif Batin."
      }
    };

    return { scores, dominant, details: oceanDetails[dominant] };
  };

  // 4. Burnout dimensions calculation (Exhaustion, Cynicism, Inefficacy)
  const calculateBurnoutQuiz = () => {
    const dimensions = {
      Exhaustion: 0, // Q1-Q4 (max 20)
      Cynicism: 0,   // Q5-Q8 (max 20)
      Inefficacy: 0, // Q9-Q12 (max 20)
    };

    answers.forEach((ans) => {
      if (ans && ans.dimension) {
        const d = ans.dimension as keyof typeof dimensions;
        dimensions[d] += ans.score || 0;
      }
    });

    // High severity is score > 14 in any dimension
    return { dimensions };
  };

  // Clipboard share action helper
  const handleShare = (quizId: string) => {
    let text = `MindSpace ID - Hasil Evaluasi Batin saya:\n`;
    if (quizId === "quiz-emosi") {
      const res = calculateEmotionQuiz();
      text += `📌 Tes: ${currentQuiz?.title}\n🔹 Skor: ${res.score}/${res.max}\n🔹 Hasil: ${res.level}\n👉 Edukasi psikologi gratis di: ${window.location.href}`;
    } else if (quizId === "quiz-stres") {
      const res = calculateStressQuiz();
      text += `📌 Tes: ${currentQuiz?.title}\n🔹 Skor: ${res.score}/${res.max}\n🔹 Tingkat: ${res.level}\n👉 Edukasi psikologi gratis di: ${window.location.href}`;
    } else if (quizId === "quiz-kepribadian") {
      const res = calculateBigFiveQuiz();
      text += `📌 Tes: ${currentQuiz?.title}\n🔹 Trait Dominan: ${res.details.title}\n🔹 Karakter: ${res.details.desc}\n👉 Kenali dirimu di: ${window.location.href}`;
    } else {
      const res = calculateBurnoutQuiz();
      text += `📌 Tes: ${currentQuiz?.title}\n🔹 Kelelahan Fisik: ${res.dimensions.Exhaustion}/20\n🔹 Sinisme Sosial: ${res.dimensions.Cynicism}/20\n🔹 Penurunan Produktif: ${res.dimensions.Inefficacy}/20\n👉 Edukasi burnout gratis di: ${window.location.href}`;
    }

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="py-20 bg-[#EDE8DF]/30 px-4 sm:px-6 lg:px-8 scroll-mt-10" id="quiz">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Block if no quiz is open */}
        {!selectedQuizId ? (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#B8A9D4]/15 text-[#6D5A8F] rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Uji Kesadaran Mental</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D3436] tracking-tight mb-4">
                Uji Pemahamanmu
              </h2>
              <p className="text-base text-[#636E72] leading-relaxed">
                Tersedia 4 opsi instrumen bimbingan psikometri ilmiah tepercaya. Pilih satu kuis dan evaluasi getaran jiwamu secara transparan demi menunjang pengasuhan diri batin yang luhur.
              </p>
            </div>

            {/* 4 Cards Selector Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {quizList.map((quiz, idx) => {
                let badgeColor = "bg-[#7C9E8F]/10 text-[#5A7A6A]";
                if (idx === 1) badgeColor = "bg-[#89A8C2]/10 text-[#4A6E8D]";
                if (idx === 2) badgeColor = "bg-[#B8A9D4]/10 text-[#6D5A8F]";
                if (idx === 3) badgeColor = "bg-rose-500/10 text-rose-600";

                return (
                  <div
                    key={quiz.id}
                    className="bg-white rounded-3xl p-6 flex flex-col justify-between shrink-0 hover:scale-[1.02] duration-300 transition-all border border-[#EDE8DF]/50 shadow-sm"
                    style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.02)" }}
                    id={`quiz-selector-card-${quiz.id}`}
                  >
                    <div>
                      <span className={`inline-block px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-xl mb-4 ${badgeColor}`}>
                        KUIS 0{idx + 1}
                      </span>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-[#2D3436] mb-2 leading-snug">
                        {quiz.title}
                      </h3>
                      <p className="text-xs text-[#636E72] leading-relaxed mb-6 font-sans">
                        {quiz.description}
                      </p>
                    </div>

                    <button
                      onClick={() => handleStartQuiz(quiz.id)}
                      className="w-full py-3 bg-[#7C9E8F] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#5A7A6A] shadow-sm transition-all cursor-pointer"
                    >
                      <span>Mulai Kuis</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Active Quiz Interface */
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-[#EDE8DF]/80">
            
            {/* Header / Nav-bar back */}
            <div className="flex justify-between items-center pb-4 border-b border-[#EDE8DF] mb-8 select-none">
              <h3 className="text-sm font-bold text-[#5A7A6A] font-serif pr-2">
                📂 {currentQuiz?.title}
              </h3>
              <button
                onClick={handleExitQuiz}
                className="text-xs font-semibold text-[#636E72] hover:text-[#2D3436] transition-colors border border-[#EDE8DF] px-3 py-1.5 rounded-xl block shrink-0"
              >
                Kembali ke Menu
              </button>
            </div>

            {!showResults ? (
              /* Play Mode layout */
              <div>
                {/* Question progress */}
                <div className="flex justify-between items-center text-xs text-[#636E72] font-semibold mb-2 select-none">
                  <span>Sisa: {currentQuiz!.questions.length - currentIdx - 1} Soal</span>
                  <span>Soal {currentIdx + 1} dari {currentQuiz?.questions.length}</span>
                </div>

                {/* Main Progress bar */}
                <div className="w-full bg-[#EDE8DF] h-2 rounded-full overflow-hidden mb-8">
                  <div
                    className="bg-[#7C9E8F] h-full transition-all duration-300"
                    style={{ width: `${((currentIdx + 1) / currentQuiz!.questions.length) * 100}%` }}
                  />
                </div>

                {/* Question Text */}
                <div className="bg-[#F8F6F1] p-5 sm:p-8 rounded-2xl mb-8 min-h-[7rem] flex items-center shadow-inner">
                  <p className="text-base sm:text-lg text-[#2D3436] font-medium leading-relaxed font-sans">
                    {currentQuiz?.questions[currentIdx].question}
                  </p>
                </div>

                {/* Option Buttons */}
                <div className="space-y-3" id={`quiz-options-${currentIdx}`}>
                  {currentQuiz?.questions[currentIdx].options.map((opt, oIdx) => {
                    const isSelected = answers[currentIdx] === opt;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectAnswer(opt)}
                        className={`w-full text-left p-4 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all duration-150 flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? "bg-[#7C9E8F]/15 border-[#7C9E8F] text-[#5A7A6A] font-semibold"
                            : "bg-white border-[#EDE8DF] text-[#636E72] hover:bg-[#EDE8DF]/30 hover:border-[#636E72]/40"
                        }`}
                      >
                        <span className="pr-4">{opt.text}</span>
                        {isSelected && <span className="w-2.5 h-2.5 bg-[#7C9E8F] rounded-full" />}
                      </button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div className="mt-10 flex justify-between items-center pt-4 border-t border-[#EDE8DF]">
                  <button
                    onClick={handlePrev}
                    disabled={currentIdx === 0}
                    className="px-4 py-2 text-xs font-semibold text-[#636E72] border border-[#EDE8DF] rounded-xl hover:bg-[#EDE8DF]/30 disabled:opacity-45 disabled:pointer-events-none transition-colors"
                  >
                    Kembali
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={answers[currentIdx] === undefined}
                    className="px-6 py-2.5 text-xs font-bold text-white bg-[#7C9E8F] rounded-xl hover:bg-[#5A7A6A] disabled:opacity-45 disabled:pointer-events-none transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <span>{currentIdx === currentQuiz!.questions.length - 1 ? "Lihat Hasil" : "Selanjutnya"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              /* Results Dashboard layout */
              <div className="space-y-8 animate-scale-in">
                
                {/* Result header icon */}
                <div className="text-center py-6">
                  <div className="inline-flex p-4 bg-[#7C9E8F]/15 rounded-full mb-3 text-[#5A7A6A]">
                    <Award className="w-12 h-12" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-[#2D3436]">Evaluasi Jiwa Selesai</h4>
                  <p className="text-xs text-[#636E72] mt-1 font-sans">Interpretasi berbasis teori & indikator kejiwaan.</p>
                </div>

                {/* 1. EMOTION QUIZ RESULT VIEW */}
                {selectedQuizId === "quiz-emosi" && (() => {
                  const data = calculateEmotionQuiz();
                  return (
                    <div className="space-y-6">
                      <div className={`p-6 rounded-2xl border-2 ${data.color}`}>
                        <span className="text-xs font-bold uppercase tracking-widest block mb-1">TINGKAT KECERDASAN:</span>
                        <h5 className="text-lg font-bold">{data.level}</h5>
                        <p className="text-xs sm:text-sm leading-relaxed mt-2 text-stone-700">
                          {data.description}
                        </p>
                      </div>

                      {/* Tips list */}
                      <div>
                        <h6 className="text-xs font-bold text-[#5A7A6A] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                          <CheckSquare className="w-4 h-4" /> Recommended Action Plan:
                        </h6>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#636E72]">
                          {data.tips.map((tip, tIdx) => (
                            <li key={tIdx} className="flex gap-2 p-2.5 bg-[#F8F6F1] rounded-xl">
                              <CornerDownRight className="w-4 h-4 text-[#7C9E8F] shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })()}

                {/* 2. STRESS QUIZ RESULT VIEW */}
                {selectedQuizId === "quiz-stres" && (() => {
                  const data = calculateStressQuiz();
                  return (
                    <div className="space-y-6">
                      <div className={`p-6 rounded-2xl border-2 ${data.color}`}>
                        <span className="text-xs font-bold uppercase tracking-widest block mb-1">SKOR EVALUASI: {data.score}/40</span>
                        <h5 className="text-lg font-bold">{data.level}</h5>
                        <p className="text-xs sm:text-sm leading-relaxed mt-2">
                          {data.description}
                        </p>
                      </div>

                      {/* Tips list */}
                      <div>
                        <h6 className="text-xs font-bold text-[#5A7A6A] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                          <CheckSquare className="w-4 h-4" /> Langkah Latihan Reduksi Stres:
                        </h6>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#636E72]">
                          {data.tips.map((tip, tIdx) => (
                            <li key={tIdx} className="flex gap-2 p-2.5 bg-[#F8F6F1] rounded-xl">
                              <CornerDownRight className="w-4 h-4 text-[#7C9E8F] shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })()}

                {/* 3. BIG FIVE OCEAN RESULT VIEW */}
                {selectedQuizId === "quiz-kepribadian" && (() => {
                  const data = calculateBigFiveQuiz();
                  const traitsArr = [
                    { key: "Openness", name: "Openness (O)", color: "bg-[#7C9E8F]" },
                    { key: "Conscientiousness", name: "Conscientiousness (C)", color: "bg-[#89A8C2]" },
                    { key: "Extraversion", name: "Extraversion (E)", color: "bg-[#B8A9D4]" },
                    { key: "Agreeableness", name: "Agreeableness (A)", color: "bg-amber-400" },
                    { key: "Neuroticism", name: "Neuroticism (N)", color: "bg-rose-400" },
                  ];

                  return (
                    <div className="space-y-8">
                      {/* Dominant banner */}
                      <div className="p-6 rounded-2xl border-2 border-[#7C9E8F] bg-[#EDE8DF]/30">
                        <span className="text-xs font-bold uppercase tracking-widest block text-[#5A7A6A] mb-1">ASPEK KEPRIBADIAN DOMINAN:</span>
                        <h5 className="text-lg font-bold text-[#2D3436] font-serif">{data.details.title}</h5>
                        <p className="text-xs sm:text-sm leading-relaxed mt-2 text-[#636E72]">
                          {data.details.desc}
                        </p>
                        <div className="mt-4 pt-3 border-t border-[#EDE8DF]/80 text-xs">
                          💼 <strong>Kecocokan Profesi:</strong> <span className="text-[#5A7A6A] font-semibold">{data.details.career}</span>
                        </div>
                      </div>

                      {/* Custom Vector Graph Bar Chart representing scores */}
                      <div>
                        <h6 className="text-xs font-bold text-[#5A7A6A] uppercase tracking-wider mb-4 flex items-center gap-1.5 select-none">
                          <BarChart3 className="w-4 h-4" /> Distribusi Dimensi Kepribadianmu:
                        </h6>
                        <div className="space-y-4">
                          {traitsArr.map((trait) => {
                            const val = data.scores[trait.key as keyof typeof data.scores] || 0;
                            const percentage = Math.round((val / 15) * 100);
                            return (
                              <div key={trait.key}>
                                <div className="flex justify-between items-center text-xs text-[#636E72] font-semibold mb-1">
                                  <span>{trait.name}</span>
                                  <span>{percentage}% ({val}/15)</span>
                                </div>
                                <div className="w-full bg-[#EDE8DF] h-3 rounded-full overflow-hidden">
                                  <div
                                    className={`${trait.color} h-full transition-all duration-500`}
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* 4. BURNOUT RESULTS VIEW */}
                {selectedQuizId === "quiz-burnout" && (() => {
                  const data = calculateBurnoutQuiz();
                  const dimsArr = [
                    { key: "Exhaustion", name: "Exhaustion (Kehabisan Tenaga Emosional)", desc: "Menilai kelumpuhan energi vital karena bekerja nonstop." },
                    { key: "Cynicism", name: "Cynicism & Depersonalization (Sikap Sinis)", desc: "Menilai jarak dingin kemanusiaan batin Anda terhadap peran kerja harian." },
                    { key: "Inefficacy", name: "Inefficacy (Penurunan Rasa Kompetensi)", desc: "Menilai lunturnya rasa bangga berkarya & rasa mampu bekerja batin." },
                  ];

                  return (
                    <div className="space-y-8">
                      {/* Graph Display */}
                      <div>
                        <h6 className="text-xs font-bold text-[#5A7A6A] uppercase tracking-wider mb-4 flex items-center gap-1.5 select-none font-serif">
                          <BarChart3 className="w-4 h-4" /> Grafik Tingkat Keparahan 3 Dimensi Burnout:
                        </h6>
                        <div className="space-y-5">
                          {dimsArr.map((dim) => {
                            const val = data.dimensions[dim.key as keyof typeof data.dimensions] || 0;
                            const pct = Math.round((val / 20) * 100);
                            
                            // Color code based on severity
                            let barColor = "bg-emerald-400";
                            let status = "Ringan/Normal";
                            if (val >= 10 && val <= 14) {
                              barColor = "bg-amber-400";
                              status = "Moderat (Butuh Restu Kurangi Kerja)";
                            } else if (val > 14) {
                              barColor = "bg-rose-500";
                              status = "Klinis Tinggi (Peringatan Bahaya)";
                            }

                            return (
                              <div key={dim.key} className="bg-[#F8F6F1] p-4 rounded-2xl border border-[#EDE8DF]">
                                <div className="flex justify-between items-center text-xs text-[#2D3436] font-bold mb-1">
                                  <span>{dim.name}</span>
                                  <span className="text-stone-800 font-mono">{pct}% ({val}/20)</span>
                                </div>
                                <p className="text-[10px] text-[#636E72] mb-3 leading-relaxed">
                                  {dim.desc}
                                </p>
                                <div className="w-full bg-[#EDE8DF] h-2.5 rounded-full overflow-hidden mb-2">
                                  <div
                                    className={`${barColor} h-full transition-all duration-500`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <div className="flex justify-end select-none">
                                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                    val > 14 ? "bg-rose-100 text-rose-600" : val >= 10 ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-[#5A7A6A]"
                                  }`}>
                                    Status: {status}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Burnout specific solutions action plan */}
                      <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200">
                        <h6 className="text-xs font-bold text-[#2D3436] uppercase tracking-wider mb-2 flex items-center gap-1">
                          🛠️ Rencana Tindakan Pemulihan Burnout:
                        </h6>
                        <ul className="text-xs text-[#636E72] leading-relaxed list-disc pl-5 space-y-1">
                          <li><strong>Dimensi Kelelahan Tinggi:</strong> Batasi lembur ketat, tidur tepat waktu 7-8 jam, matikan semua kontak kantor di hari minggu.</li>
                          <li><strong>Dimensi Sinis Tinggi:</strong> Lakukan bincang santai dari hati ke hati bersama sahabat, asah hobi kesenian luar kantor.</li>
                          <li><strong>Dimensi Inefficacy Tinggi:</strong> Tulis 3 pencapaian sesele apa pun setiap malam di buku batin, kurangi mengevaluasi diri terlalu keras.</li>
                        </ul>
                      </div>

                    </div>
                  );
                })()}

                {/* Share action buttons */}
                <div className="mt-10 pt-6 border-t border-[#EDE8DF] flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <div className="flex gap-2">
                    <button
                      onClick={handleResetQuiz}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#EDE8DF] text-xs font-bold rounded-xl hover:bg-[#EDE8DF]/30 text-[#636E72] transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Ulangi Kuis</span>
                    </button>
                    
                    <button
                      onClick={handleExitQuiz}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#EDE8DF] text-xs font-bold rounded-xl hover:bg-[#EDE8DF]/30 text-[#636E72] transition-colors"
                    >
                      <span>Menu Kuis Lain</span>
                    </button>
                  </div>

                  <button
                    onClick={() => handleShare(selectedQuizId)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#7C9E8F] text-white text-xs font-bold rounded-xl hover:bg-[#5A7A6A] shadow-sm transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{copied ? "Salinan Berhasil!" : "Bagikan Hasil Temuan"}</span>
                  </button>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
