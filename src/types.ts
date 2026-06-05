// Data types and quiz questions for MindSpace ID (Calm & Mindful Psych Education)

export interface TopicCard {
  id: string;
  title: string;
  icon: string;
  color: string; // Tailwind border color class
  shortDesc: string;
  detailContent: string;
}

export interface DisorderCard {
  id: string;
  title: string;
  symptoms: string[];
  causes: string[];
  coping: string[];
  professionalHelp: string;
  mitosFakta?: { mitos: string; fakta: string }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    score?: number; // Used for Likert, Big Five, and Burnout
    trait?: string; // Used for Big Five (O, C, E, A, N)
    dimension?: string; // Used for Burnout (Exhaustion, Cynicism, Inefficacy)
    letter?: string; // A, B, C, D for MCQs
    points?: number; // Points for MCQs
  }[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. PSYCHOLOGY BASIC TOPICS DATA
// ─────────────────────────────────────────────────────────────────────────────
export const basicTopics: TopicCard[] = [
  {
    id: "definisi",
    title: "Apa itu Psikologi?",
    icon: "🔬",
    color: "border-sage-green",
    shortDesc: "Psikologi adalah ilmu ilmiah yang mempelajari pikiran, emosi, mental, dan perilaku manusia.",
    detailContent: `
      <p class="mb-3">Kata <strong>Psikologi</strong> berasal dari bahasa Yunani Kuno: <em>psyche</em> yang berarti jiwa, dan <em>logos</em> yang berarti ilmu. Secara ilmiah, psikologi mempelajari bagaimana pikiran kita bekerja, mengapa kita merasakan emosi tertentu, dan apa yang mendorong tindakan kita sehari-hari.</p>
      
      <h4 class="font-bold text-sage-dark mb-2 mt-4 text-sm uppercase tracking-wider">5 Cabang Utama Psikologi:</h4>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li><strong>Psikologi Klinis:</strong> Berfokus pada diagnosis, penanganan, dan penyembuhan gangguan mental.</li>
        <li><strong>Psikologi Pendidikan:</strong> Mempelajari bagaimana orang belajar dan cara meningkatkan efektivitas sistem pendidikan.</li>
        <li><strong>Psikologi Sosial:</strong> Menganalisis pengaruh masyarakat, kelompok, dan interaksi sosial terhadap pemikiran kelompok dan individu.</li>
        <li><strong>Psikologi Forensik:</strong> Penerapan ilmu psikologi pada ranah hukum, investigasi kriminal, dan pengadilan.</li>
        <li><strong>Psikologi Industri & Organisasi (PIO):</strong> Mengamati perilaku karyawan dan cara memajukan produktivitas serta keseimbangan kerja-kehidupan.</li>
      </ul>
      
      <h4 class="font-bold text-sage-dark mb-2 text-sm uppercase tracking-wider">Mengapa ini Sangat Penting?</h4>
      <p class="mb-2">Memahami dasar-dasar psikologi membantu kita mengembangkan kesadaran diri (self-awareness), melatih empati kepada orang lain, mempermudah resolusi konflik, dan membangun hubungan sosial yang lebih harmonis.</p>
    `
  },
  {
    id: "emosi",
    title: "Emosi & Perasaan",
    icon: "💭",
    color: "border-soft-blue",
    shortDesc: "Pahami perbedaan emosi dan suasana hati, serta cara melabeli emosi dengan bijak.",
    detailContent: `
      <p class="mb-3">Banyak dari kita menyamakan emosi dan perasaan, padahal keduanya berbeda secara biologis. <strong>Emosi</strong> adalah respons neurobiologis instan tubuh terhadap stimulus (misalnya jantung berdegup saat takut). Sementara <strong>Perasaan</strong> adalah interpretasi sadar dari emosi tersebut.</p>
      
      <h4 class="font-bold text-soft-blue mb-2 mt-4 text-sm uppercase tracking-wider">Teori Emosi Dasar Paul Ekman:</h4>
      <p class="mb-2">Psikolog Paul Ekman menemukan <strong>6 emosi universal</strong> yang diekspresikan sama di seluruh budaya dunia:</p>
      <div class="grid grid-cols-3 gap-2 mb-4 text-xs font-semibold text-center text-text-dark">
        <div class="bg-blue-light/20 p-2 rounded-lg">😊 Bahagia</div>
        <div class="bg-blue-light/20 p-2 rounded-lg">😢 Sedih</div>
        <div class="bg-blue-light/20 p-2 rounded-lg">😠 Marah</div>
        <div class="bg-blue-light/20 p-2 rounded-lg">😱 Takut</div>
        <div class="bg-blue-light/20 p-2 rounded-lg">🤢 Jijik</div>
        <div class="bg-blue-light/20 p-2 rounded-lg">😲 Terkejut</div>
      </div>

      <h4 class="font-bold text-soft-blue mb-2 text-sm uppercase tracking-wider">Teknik Regulasi: Emotional Labeling</h4>
      <p class="mb-2">Saat merasa kewalahan, gunakan teknik <em>naming to taming</em>. Alih-alih berkata <em>"Aku merasa kacau"</em>, cobalah labeli emosi itu secara spesifik: <em>"Aku merasa cemas karena presentasi besok"</em> atau <em>"Aku merasa kecewa karena harapanku tidak terpenuhi"</em>. Melabeli emosi secara presisi secara ilmiah terbukti menurunkan keaktifan amigdala (pusat emosi khawatir) dan menumbuhkan bagian prefrontal cortex (pusat logika).</p>
    `
  },
  {
    id: "perilaku",
    title: "Perilaku Manusia",
    icon: "🧩",
    color: "border-lavender",
    shortDesc: "Jelajahi faktor pembentuk tindakan kita melalui lensa teori behaviorisme hingga kognitif.",
    detailContent: `
      <p class="mb-3">Perilaku manusia tidak pernah acak; ia dibentuk oleh interaksi anatomi tubuh, lingkungan, dan kesadaran batin.</p>
      
      <h4 class="font-bold text-lavender mb-2 mt-4 text-sm uppercase tracking-wider">3 Aliran Pendekatan Utama:</h4>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li><strong>Behaviorisme:</strong> Berargumen perilaku dibentuk murni dari pengondisian luar (stimulus dan respons) serta penguatan (rewards & punishment).</li>
        <li><strong>Kognitif:</strong> Berfokus pada proses berpikir batiniah. Bagaimana kita mengolah, mengingat, dan menginterpretasikan informasi akan memengaruhi tindakan kita.</li>
        <li><strong>Humanistik:</strong> Percaya bahwa setiap manusia memiliki potensi kebaikan bawaan dan didorong oleh keinginan luhur untuk mengaktualisasikan diri.</li>
      </ul>
      
      <h4 class="font-bold text-lavender mb-2 text-sm uppercase tracking-wider">Faktor Pengaruh:</h4>
      <ol class="list-decimal pl-5 mb-2 space-y-1">
        <li><strong>Biologis:</strong> Genetika, ketidakseimbangan neurotransmiter di otak, dan struktur sistem saraf.</li>
        <li><strong>Lingkungan (Fisik):</strong> Tempat tinggal, iklim, paparan media, dan tingkat keamanan.</li>
        <li><strong>Sosial (Kultural):</strong> Pola asuh keluarga, teman sebaya (peer pressure), dan norma budaya dalam masyarakat.</li>
      </ol>
    `
  },
  {
    id: "kepribadian",
    title: "Kepribadian (OCEAN)",
    icon: "🌟",
    color: "border-sage-green",
    shortDesc: "Ukur dan kenali 5 dimensi kepribadian universal yang membentuk kepribadian unikmu.",
    detailContent: `
      <p class="mb-3">Dalam dunia psikologi klinis dan akademik modern, model kepribadian paling teruji secara ilmiah adalah <strong>The Big Five Personality Factors (OCEAN Model)</strong>.</p>
      
      <h4 class="font-bold text-sage-dark mb-2 mt-4 text-sm uppercase tracking-wider">5 Dimensi Kepribadian OCEAN:</h4>
      <ul class="list-disc pl-5 mb-4 space-y-2 text-sm">
        <li><strong>O - Openness to Experience:</strong> Tingkat keterbukaan pada hal baru, imajinasi, seni, dan ide-ide orisinal intelektual.</li>
        <li><strong>C - Conscientiousness:</strong> Tingkat keteraturan, disiplin diri, tanggung jawab, ketekunan, dan orientasi pada pencapaian tujuan.</li>
        <li><strong>E - Extraversion:</strong> Tingkat antusiasme dalam mencari stimulasi sosial, keramahan, keaktifan, dan kepercayaan diri di depan umum.</li>
        <li><strong>A - Agreeableness:</strong> Tingkat kepedulian sosial, kebaikan hati, toleransi, kemudahan bekerja sama, serta empati kepada sesama.</li>
        <li><strong>N - Neuroticism:</strong> Tingkat kerentanan terhadap ketakutan, kecemasan, perubahan suasana hati, stres, dan emosi negatif lainnya (sering disebut kestabilan emosi).</li>
      </ul>
      
      <p class="font-semibold text-text-medium mb-1">Cara Mengenali Kepribadian:</p>
      <p class="mb-2">Kepribadian bukanlah kotak yang membatasi tindakan kita, melainkan spektrum kecenderungan alami kita saat merespons kehidupan. Kamu bisa mengevaluasi spektrum pribadimu dengan mengikuti <strong>Quiz 3</strong> di bawah!</p>
    `
  },
  {
    id: "stres",
    title: "Stres & Coping",
    icon: "🌊",
    color: "border-soft-blue",
    shortDesc: "Ketahui fase reaksi stres di tubuhmu serta cara mengadaptasi strategi penyelesaian masalah.",
    detailContent: `
      <p class="mb-3">Stres tidak selalu buruk. <strong>Stres</strong> adalah mekanisme pertahanan biologis yang memberi energi ekstra untuk bertahan menghadapi bahaya.</p>
      
      <h4 class="font-bold text-soft-blue mb-2 mt-4 text-sm uppercase tracking-wider">Eustress vs Distress:</h4>
      <ul class="list-disc pl-5 mb-4 space-y-1">
        <li><strong>Eustress:</strong> Stres positif yang memotivasi (misalnya tantangan kompetisi sehat atau promosi jabatan baru).</li>
        <li><strong>Distress:</strong> Stres negatif berkepanjangan yang melumpuhkan vitalitas, memicu kecemasan, dan melelahkan hati.</li>
      </ul>

      <h4 class="font-bold text-soft-blue mb-2 text-sm uppercase tracking-wider">3 Fase Reaksi Stres (GAS Model):</h4>
      <ol class="list-decimal pl-5 mb-4 space-y-1">
        <li><strong>Alarm Reaction:</strong> Tubuh merespons ancaman secara mendadak (adrenaline naik, jantung berdebar).</li>
        <li><strong>Resistance:</strong> Tubuh mengerahkan energi batin untuk beradaptasi dan berjuang melawan pemicu stres tersebut.</li>
        <li><strong>Exhaustion (Kelelahan):</strong> Jika stresor terus berlanjut tanpa istirahat, cadangan energi habis, memicu kelelahan fisik-mental parah.</li>
      </ol>

      <h4 class="font-bold text-soft-blue mb-2 text-sm uppercase tracking-wider">Strategi Coping (Penyelesaian):</h4>
      <ul class="list-none mb-2 space-y-2">
        <li class="bg-[#F8F6F1] p-2.5 rounded-lg border-l-4 border-sage-green">💡 <strong>Problem-Focused Coping:</strong> Langsung mengatasi sumber stres (membuat perencanaan belajar, menyingkirkan pengalih perhatian).</li>
        <li class="bg-[#F8F6F1] p-2.5 rounded-lg border-l-4 border-lavender">🧘 <strong>Emotion-Focused Coping:</strong> Mengelola ketegangan emosional saat situasi luar tak bisa diubah (meditasi mindfulness, curhat, menulis jurnal).</li>
      </ul>
    `
  },
  {
    id: "perkembangan",
    title: "Perkembangan Manusia",
    icon: "🌱",
    color: "border-lavender",
    shortDesc: "Pahami dinamika krisis jati diri dari masa remaja hingga masa dewasa produktif.",
    detailContent: `
      <p class="mb-3">Setiap manusia melangkah melewati siklus perkembangan psikososial dengan krisis identitas masing-masing. Psikolog Erik Erikson merumuskan <strong>8 Tahapan Perkembangan Sosial</strong> sepanjang hayat.</p>
      
      <h4 class="font-bold text-lavender mb-2 mt-4 text-sm uppercase tracking-wider">Fokus Rentang Usia Target MindSpace (12–40 tahun):</h4>
      <ul class="list-disc pl-5 mb-4 space-y-3">
        <li>
          <strong>Masa Remaja (Usia 12–18 Tahun)</strong><br />
          <em>Krisis: Identitas vs Kebingungan Peran</em><br />
          Remaja berjuang mencari jati diri mereka sendiri, mendefinisikan keyakinan, nilai-nilai pribadi, dan arah masa depan kelompok sosial. Kurangnya arahan memicu kebingungan jati diri.
        </li>
         <li>
          <strong>Masa Dewasa Muda (Usia 18–40 Tahun)</strong><br />
          <em>Krisis: Intimasi vs Isolasi</em><br />
          Fokus bergeser untuk membangun hubungan yang mendalam, bermakna, dan setia dengan pasangan hidup, teman, serta rekan karier profesional. Kegagalan memicu rasa kesepian dan isolasi batin.
        </li>
      </ul>
      
      <p class="font-semibold text-text-medium mb-1">Pentingnya Memahami Fase Ini:</p>
      <p class="mb-2">Mengetahui fase ini membebaskan kita dari perasaan bersalah berlebih saat menghadapi krisis eksistensial, karena krisis tersebut adalah tahap wajar dari kedewasaan psikologis manusia.</p>
    `
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 2. MENTAL HEALTH DISORDERS DATA
// ─────────────────────────────────────────────────────────────────────────────
export const listDisorders = {
  umum: [
    {
      id: "anxiety",
      title: "Anxiety Disorder (Gangguan Kecemasan)",
      symptoms: [
        "Rasa khawatir, cemas, atau takut berlebih dan terus-menerus terhadap situasi harian.",
        "Gejala fisik seperti jantung berdebar kencang, gemetar, keringat dingin, atau sesak napas rasa tercekik.",
        "Sulit fokus karena dibombardir oleh pemikiran 'Bagaimana jika hal buruk terjadi?'",
        "Menghindari situasi sosial atau tempat tertentu karena ketakutan ekstrem."
      ],
      causes: [
        "Faktor genetik/riwayat keluarga dengan gangguan kecemasan.",
        "Ketidakseimbangan zat kimia penenang di otak (neurotransmiter gamma-aminobutyric acid / GABA).",
        "Trauma masa lalu atau stresor menahun yang menumpuk."
      ],
      coping: [
        "Latih teknik pernapasan lambat (seperti Box Breathing 4-4-4-4).",
        "Lakukan teknik Grounding 5-4-3-2-1 untuk menarik kesadaran kembali ke masa kini.",
        "Batasi asupan kafein dan gula yang tinggi karena dapat mempercepat detak jantung dan memperparah reaksi cemas."
      ],
      professionalHelp: "Cari bantuan jika cemas mengganggu produktivitas harian Anda selama lebih dari 2 minggu. Berkonsultasilah dengan Psikolog Klinis atau Psikiater untuk terapi CBT (Cognitive Behavioral Therapy)."
    },
    {
      id: "depresi",
      title: "Depresi (Major Depressive Disorder)",
      symptoms: [
        "Rasa sedih yang mendalam, kosong, keputusasaan ekstrem yang berlanjut lebih dari 2 minggu.",
        "Anhedonia: kehilangan ketertarikan total pada hobi yang dulunya disukai.",
        "Kelelahan fisik parah (fatigue) meskipun sudah cukup tidur, atau insomnia akut.",
        "Muncul pikiran untuk mengakhiri hidup atau tindakan menyakiti diri sendiri."
      ],
      causes: [
        "Perubahan biologis struktur otak & penurunan sensitivitas serotonin.",
        "Peristiwa hidup yang sangat traumatis (kehilangan orang terkasih, perceraian, kegagalan besar).",
        "Gabungan stres kronis tanpa sistem pendukung (peer support) yang baik."
      ],
      coping: [
        "Pecah tugas besar menjadi bagian-bagian yang jauh lebih kecil dan kerjakan perlahan demi perlahan.",
        "Cobalah berjalan kaki di bawah sinar matahari pagi selama 10-15 menit untuk meningkatkan pelepasan endorfin.",
        "Bicarakan perasaan Anda secara jujur kepada setidaknya satu orang terdekat yang Anda percayai."
      ],
      professionalHelp: "Depresi adalah kondisi medis medis yang nyata, bukan sekadar kelemahan iman atau kurang bersyukur. Segera hubungi Hotline Kesehatan Mental Indonesia (Into The Light: 119 ext 8 / Sejiwa: 119) atau buat janji temu konsultasi psikologis medis.",
      mitosFakta: [
        {
          mitos: "Orang dengan depresi hanyalah orang manja yang kurang beribadah dan kurang bersyukur.",
          fakta: "Depresi adalah penyakit neurobiologis klinis di otak yang diakui secara medis, mirip seperti asma atau diabetes, tidak ada hubungannya dengan tingkat keimanan seseorang."
        },
        {
          mitos: "Jika seseorang terlihat tersenyum dan ceria, itu berarti dia tidak mungkin mengalami depresi.",
          fakta: "Ada yang disebut 'Smiling Depression', di mana penderita menutupi kekosongan dan kesedihan hatinya di balik senyum lebar demi tidak membebani orang sekitar."
        },
        {
          mitos: "Mengalami depresi berarti Anda akan gila selamanya.",
          fakta: "Depresi sangat bisa dipulihkan dengan psikoterapi berkelanjutan, dukungan sosial, dan penanganan medis yang tepat."
        }
      ]
    },
    {
      id: "stres-kronis",
      title: "Stres Kronis (Chronic Stress)",
      symptoms: [
        "Merasa kewalahan luar biasa sepanjang waktu.",
        "Sakit kepala konstan, ketegangan otot di bahu/leher, atau masalah pencernaan (maag/GERD) berulang.",
        "Sangat sensitif, mudah tersinggung, serta dipenuhi keputusasaan.",
        "Sering mengalami gangguan tidur dan kekebalan tubuh menurun (mudah sakit)."
      ],
      causes: [
        "Beban kerja atau beban akademis yang melampaui kapasitas adaptasimu.",
        "Masalah keuangan keluarga yang melilit berkepanjangan.",
        "Konflik interpersonal yang tak kunjung terselesaikan dengan pasangan atau keluarga."
      ],
      coping: [
        "Terapkan prioritas ketat (Time Management) menggunakan teknik Kuadran Eisenhower.",
        "Luangkan waktu istirahat (digital detox) minimal 1 jam sebelum tidur malam.",
        "Lakukan peregangan fisik lembut atau Progressive Muscle Relaxation (PMR) untuk merilis ketegangan saraf motorik."
      ],
      professionalHelp: "Apabila stres memicu rasa lelah luar biasa (burnt out) dan memengaruhi fungsi fisik (maag akut berkelanjutan, sesak napas), kunjungi psikolog untuk bimbingan manajemen stres (Stress Management Therapy)."
    },
    {
      id: "burnout",
      title: "Burnout Syndrome",
      symptoms: [
        "Kelelahan emosional yang luar biasa, merasa sisa energi habis total untuk bekerja atau belajar.",
        "Sinisme & Depersonalisasi: memupuk rasa benci, skeptis, menjaga jarak, atau dingin terhadap tugas dan pekerjaan sendiri.",
        "Inefficacy: penurunan rasa kompetensi, merasa apa pun yang dikerjakan selalu sia-sia dan hasilnya buruk."
      ],
      causes: [
        "Ekspektasi pekerjaan yang tidak realistis tanpa otonomi tugas.",
        "Bekerja berlebihan tanpa istirahat memadai dan hilangnya batasan kerja-kehidupan (work-life boundaries).",
        "Kurangnya apresiasi dari atasan, guru, atau lingkungan sekitar."
      ],
      coping: [
        "Lakukan reorientasi tugas: catat batasan kerja yang sehat, tolak tugas di luar batas kerja wajar secara asertif.",
        "Pastikan libur akhir pekan digunakan murni untuk rekreasi dan meremajakan tenaga fisik.",
        "Lakukan teknik relaksasi rutin atau meditasi pernapasan guna menstabilkan ritme jantung."
      ],
      professionalHelp: "Organisasi Kesehatan Dunia (WHO) menggolongkan burnout sebagai fenomena okupasional yang butuh intervensi lingkungan kerja. Psikolog karir atau konselor psikologi dapat membantumu menyusun langkah pemulihan diri."
    }
  ],
  remaja: [
    {
      id: "social-anxiety",
      title: "Kecemasan Sosial pada Remaja (Social Anxiety)",
      symptoms: [
        "Ketakutan ekstrem dihakimi, dipermalukan, atau ditertawakan di depan umum.",
        "Menolak berbicara di kelas, menghindari kerja kelompok, atau makan sendirian.",
        "Gejala fisik berupa gemetar, wajah memerah, mual, atau suara bergetar saat diajak berbicara."
      ],
      causes: [
        "Pengalaman buruk masa lalu seperti intimidasi (bullying) atau penolakan sosial.",
        "Tuntutan kesempurnaan sosial dari media sosial atau pengasuhan yang terlalu protektif.",
        "Perubahan hormon selama masa pubertas yang memengaruhi kepekaan emosional."
      ],
      coping: [
        "Uji pikiran negatifmu: apakah mereka mengamati setiap kekuranganmu, atau itu hanya distorsi kognitif rasa takut Anda?",
        "Mulailah mengambil langkah sosial kecil secara perlahan, misalnya menyapa satu teman sebangkumu.",
        "Gunakan teknik pernapasan dalam setiap kali jantung mulai berdegup tidak karuan."
      ],
      professionalHelp: "Jika kecemasan sosial menghalangi remaja bersekolah, bersosialisasi, atau menonjolkan bakat terbaiknya, psikoterapi CBT khusus remaja akan membantu menata kembali pikiran otomatisnya."
    },
    {
      id: "self-harm",
      title: "Self-Harm Awareness (Mengatasi Keinginan Menyakiti Diri)",
      symptoms: [
        "Sengaja melakukan goresan, luka, atau benturan fisik di tubuh sebagai penyaluran rasa sakit emosional.",
        "Menyembunyikan bekas luka dengan selalu mengenakan pakaian lengan panjang di cuaca hangat.",
        "Merasa hampa secara ekstrem di mana luka fisik dirasa satu-satunya cara untuk merasakan sesuatu."
      ],
      causes: [
        "Kurangnya kecakapan dalam meregulasi luapan emosi ekstrem yang menyakitkan batin.",
        "Kesulitan mengekspresikan kesedihan mendalam secara verbal sehingga disalurkan ke fisik.",
        "Merasa terisolasi secara emosional dan tidak didengar oleh orang terdekat."
      ],
      coping: [
        "Gunakan teknik pengalih aman saat keinginan self-harm memuncak, misalnya meremas balok es batu sekencang-kencangnya di tangan, atau mencoret-coret kertas putih dengan tinta merah.",
        "Tuliskan semua perasaan menyakitkan tersebut dalam sebuah surat rahasia, lalu robek surat itu sekecil-kecilnya.",
        "Hubungi relasi terpercaya atau hubungi hotline darurat mental kesehatan tanpa perlu merasa bersalah."
      ],
      professionalHelp: "INGAT: Menyakiti diri sendiri adalah sinyal kepedihan batin mendalam yang membutuhkan pelukan pertolongan tanpa penghakiman. Segera cari bantuan psikologis profesional dari konselor sekolah atau psikolog klinis."
    },
    {
      id: "academic-pressure",
      title: "Tekanan Akademis & Ekspektasi Orang Tua (Academic Pressure)",
      symptoms: [
        "Rasa takut luar biasa terhadap ujian sekolah dan panik berlebih bila nilai di bawah ekspektasi.",
        "Mengabaikan makan, bersosialisasi, atau tidur demi belajar tanpa henti.",
        "Merasa jati dirinya murni dinilai dari angka di rapor sekolah saja."
      ],
      causes: [
        "Tuntutan nilai tinggi yang terlalu membebani dari orang tua atau guru.",
        "Budaya persaingan sekolah yang sangat kompetitif dan kurang sehat.",
        "Sindrom perfeksionisme berlebihan kognitif batin anak."
      ],
      coping: [
        "Sediakan waktu istirahat wajib setiap 50 menit belajar (terapkan Metode Pomodoro).",
        "Sampaikan kekhawatiran dan keterbatasan Anda kepada orang tua secara terbuka dan sopan.",
        "Ingatkan dirimu bahwa nilai rapor tidak sama dengan nilai keluhuran dirimu sebagai seorang manusia."
      ],
      professionalHelp: "Jika tekanan akademis memicu insomnia menahun, serangan panik saat ujian sekolahan, konselor sekolah atau psikolog dapat membantu membimbingmu menata ulang strategi belajar yang seimbang."
    }
  ],
  dewasa: [
    {
      id: "work-life",
      title: "Work-Life Balance & Karir di Usia Produktif",
      symptoms: [
        "Membawa urusan pekerjaan kantor ke dalam rumah hingga mengganggu waktu makan keluarga.",
        "Selalu merasa bersalah ketika sedang santai atau tidak produktif.",
        "Menderita gangguan pencernaan, sakit kepala konstan, dan emosi labil akibat jam kerja yang tak terkendali."
      ],
      causes: [
        "Budaya kerja yang menuntut respon instan 24/7 di luar jam kerja resmi.",
        "Ekspektasi ketat perusahaan tanpa adanya otonomi penjadwalan tugas dari karyawan.",
        "Ambisi berlebih dalam mengejar tangga karier sampai mengorbankan aspek kesehatan fisik."
      ],
      coping: [
        "Buat batasan yang jelas: matikan notifikasi aplikasi chat kantor tepat setelah jam kerja harian berakhir.",
        "Kelompokkan jadwal harianmu, luangkan waktu minimal 1 jam murni bebas dari gawai untuk hobi.",
        "Latih komunikasi asertif kepada atasan mengenakan kapasitas kerjamu saat ini."
      ],
      professionalHelp: "Jika tekanan karier memicu insomnia kronis atau sindrom cemas menahun, diskusikan dengan psikolog industri atau konselor profesional guna menata ulang cara kerja yang adaptif."
    },
    {
      id: "relationship-stress",
      title: "Stres Hubungan & Konflik Interpersonal",
      symptoms: [
        "Komunikasi dengan pasangan atau keluarga dilingkupi rasa saling curiga, dingin, dan kata saling menusuk.",
        "Mengalami kelelahan mental setelah berinteraksi dengan orang-orang terdekat.",
        "Memendam rasa jengkel, amarah tersembunyi, atau kecemasan luar biasa yang merusak fokus kerja sehari-hari."
      ],
      causes: [
        "Gaya komunikasi yang pasif-agresif atau tidak adanya keterbukaan perasaan.",
        "Trauma pengabaian masa lalu yang terbawa ke dalam kualitas relasi saat ini.",
        "Ekspektasi sepihak pasangan yang tidak realistis."
      ],
      coping: [
        "Latih teknik komunikasi 'I-Statement' untuk mengungkapkan isi hati Anda tanpa memojokkan pasangan (misal: 'Aku merasa sedih ketika...' alih-alih 'Kamu selalu...').",
        "Diskusikan masalah saat emosi kedua pihak dalam keadaan tenang, bukan saat amarah sedang menyulut.",
        "Latih mendengarkan aktif secara penuh empati tanpa menyela ucapan relasimu."
      ],
      professionalHelp: "Bila pertengkaran hubungan terus merusak kebaikan hidup, pertimbangkan melakukan konseling pasangan atau konseling keluarga dengan psikolog klinis dewasa."
    },
    {
      id: "quarter-life",
      title: "Quarter-Life Crisis (Krisis Usia 20-an)",
      symptoms: [
        "Rasa bingung, tersesat, ragu pada arah masa depan karier, asmara, dan nilai hidup saat menginjak usia 20-30 tahun.",
        "Mengalami gejala membandingkan diri secara ekstrem dengan kesuksesan orang lain di media sosial.",
        "Ketakutan luar biasa tertinggal dan menjadi individu yang gagal dalam konvensi sosial."
      ],
      causes: [
        "Perubahan status transisi dari dunia kuliah yang terstruktur ke dunia kerja yang penuh ketidakpastian.",
        "Banjir informasi pencapaian sosial gemilang orang lain di media sosial.",
        "Tuntutan standar sosial masyarakat mengenai batas usia menikah, mapan, atau membeli rumah."
      ],
      coping: [
        "Batasi waktu penjelajahan media sosial (sosmed detox) untuk meredam kecemburuan sosial.",
        "Tuliskan impian pribadimu, bukan berdasarkan ambisi yang dipaksakan orang lain kepadamu.",
        "Fokuslah pada kemajuan kecil dirimu sendiri setiap hari (konsep 1% better daily)."
      ],
      professionalHelp: "Quarter-life crisis adalah tahap transisi hidup yang dialami oleh mayoritas dewasa muda. Jika krisis ini memicu keputusasaan berlebih yang menghalangi produktivitasmu, konselor karir atau psikolog dewasa muda dapat membantu memetakan arah batinmu kembali."
    }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. COMPLETE INTERACTIVE QUIZ DATA
// ─────────────────────────────────────────────────────────────────────────────

export const quizList: Quiz[] = [
  {
    id: "quiz-emosi",
    title: "Seberapa Baik Kamu Mengenal Emosimu?",
    description: "Evaluasi kemampuanmu dalam menyadari, melabeli, dan menyelaraskan getaran emosi harian secara psikologis.",
    questions: [
      {
        id: 1,
        question: "Saat tiba-tiba merasa dada sesak sebelum ujian/presentasi besar, apa tindakan pertama Anda?",
        options: [
          { text: "Mengabaikannya dan menganggap itu tidak ada, lalu melanjutkan memaksa belajar.", letter: "A", points: 1 },
          { text: "Menjadi panik dan yakin bahwa saya pasti akan gagal dalam ujian ini.", letter: "B", points: 2 },
          { text: "Menyadari sensasi tubuh itu, menjeda aktivitas sejenak, dan menarik napas dalam.", letter: "C", points: 4 },
          { text: "Menyalahkan orang sekitar dan marah tanpa alasan yang masuk akal.", letter: "D", points: 3 }
        ]
      },
      {
        id: 2,
        question: "Bila seseorang memberikan kritik tajam yang menyinggung hasil kerjamu, respons pribadimu adalah...",
        options: [
          { text: "Mendengarkannya dengan kepala dingin, menyaring poin evaluasinya, lalu berterima kasih.", letter: "C", points: 4 },
          { text: "Langsung menyerang balik pengkritik agar dia tahu rasanya sakit hati.", letter: "D", points: 2 },
          { text: "Tersenyum berpura-pura baik-baik saja, namun menangis dan mengurung diri setelahnya di kamar.", letter: "B", points: 3 },
          { text: "Berhenti bekerja seketika karena merasa tidak memiliki bakat lagi.", letter: "A", points: 1 }
        ]
      },
      {
        id: 3,
        question: "Manakah pernyataan berikut yang paling menggambarkan hubunganmu dengan emosi amarah?",
        options: [
          { text: "Saya dilarang marah, jadi saya selalu menyembunyikannya dan menelan kemarahan saya dalam-dalam.", letter: "A", points: 1 },
          { text: "Saya tahu saat saya marah, melabelinya di pikiran, lalu mengambil waktu tenang hingga emosi mereda.", letter: "C", points: 4 },
          { text: "Saya mudah tersulut amarah ekstrem dan meledak meluapkannya ke barang di sekitar saya.", letter: "D", points: 2 },
          { text: "Saya biasanya pasif-agresif; mendiamkan orang yang membuat saya marah berhari-hari.", letter: "B", points: 3 }
        ]
      },
      {
        id: 4,
        question: "Saat mengalami hari yang sangat buruk, bagaimana Anda melabeli kondisi batinmu?",
        options: [
          { text: "Mengatakan 'Hidup ini sepenuhnya kacau, sial, dan hancur berantakan'.", letter: "A", points: 2 },
          { text: "Menyebutkannya secara spesifik: 'Saya merasa lelah dan agak kecewa karena rencana saya ditolak'.", letter: "C", points: 4 },
          { text: "Saya tidak tahu persis; hidup terasa hampa dan mati rasa saja.", letter: "B", points: 1 },
          { text: "Berpikir keras mencari siapa yang bersalah atas nasib buruk saya hari itu.", letter: "D", points: 3 }
        ]
      },
      {
        id: 5,
        question: "Bagaimanakah sikap Anda bila melihat sahabat terdekatmu sedang menangis tersedu-sedu?",
        options: [
          { text: "Menyuruhnya segera berhenti menangis karena 'menangis itu tanda cengeng'.", letter: "A", points: 1 },
          { text: "Duduk manis di sampingnya, menawarkan pundak mendengar ceritanya tanpa memotong atau menghakimi.", letter: "C", points: 4 },
          { text: "Ikut menangis histeris sampai melupakan masalah sahabat saya tersebut.", letter: "D", points: 2 },
          { text: "Memberinya sejuta nasihat pemecahan masalah instan meskipun dia belum selesai bercerita.", letter: "B", points: 3 }
        ]
      },
      {
        id: 6,
        question: "Ketika Anda berhasil menyelesaikan sebuah pencapaian kecil, yang Anda rasakan adalah...",
        options: [
          { text: "Biasa saja, langsung mengejar target berikutnya tanpa ada jeda rasa apresiasi diri.", letter: "B", points: 2 },
          { text: "Meremehkan diri sendiri: 'Ah, ini hanya kebetulan beruntung semata'.", letter: "A", points: 1 },
          { text: "Merayakannya dengan rasa syukur tulus dan mengapresiasi kerja keras yang telah dikerahkan.", letter: "C", points: 4 },
          { text: "Merasa diri paling hebat dan berkoar-koar meremehkan kompetensi orang lain.", letter: "D", points: 3 }
        ]
      },
      {
        id: 7,
        question: "Bagaimana cara Anda memproses emosi sedih saat mengalami kegagalan besar?",
        options: [
          { text: "Membiarkan kesedihan itu mengalir natural, menangis jika butuh, lalu perlahan merencanakan ulang bangkit kembali.", letter: "C", points: 4 },
          { text: "Menghibur diri dengan konsumsi kafein, alkohol, games, atau sosmed nonstop agar tidak terpikir sedih.", letter: "B", points: 2 },
          { text: "Mengurung diri berminggu-minggu, menolak mandi, serta melabeli diri sebagai 'sampah gagal'.", letter: "A", points: 1 },
          { text: "Menyalahkan keadaan, nasib sial, dan semua orang yang mempersulit saya.", letter: "D", points: 3 }
        ]
      },
      {
        id: 8,
        question: "Apakah Anda sering menyadari perubahan suasana hati (mood swing) di dalam dirimu?",
        options: [
          { text: "Ya, saya biasanya peka jika stres mulai merubah cara saya bersenjang, lalu mengambil jeda relaksasi.", letter: "C", points: 4 },
          { text: "Tidak sama sekali, biasanya orang sekitar yang memprotes emosi saya yang gampang meledak.", letter: "A", points: 1 },
          { text: "Ya, saya mengetahuinya tapi menganggap suasana hati saya memang ditakdirkan labil.", letter: "B", points: 2 },
          { text: "Saya tahu, dan saya menggunakannya sebagai tameng untuk menyakiti perasaan orang lain secara verbal.", letter: "D", points: 3 }
        ]
      },
      {
        id: 9,
        question: "Bagaimanakah cara terpujimu menyalurkan emosi cemas yang sedang membubung tinggi?",
        options: [
          { text: "Mengepalkan jemari, berlari kencang, menggambar coretan, atau berteriak di bantal yang empuk.", letter: "C", points: 4 },
          { text: "Memendamnya diam-diam sampai memicu mulas, asam lambung bergolak, atau sakit maag hebat.", letter: "A", points: 1 },
          { text: "Melampiaskannya dengan memarahi anggota keluarga di sekitar rumah.", letter: "D", points: 2 },
          { text: "Mengurung diri dan scroll TikTok berjam-jam sampai lupa waktu tidur malam.", letter: "B", points: 3 }
        ]
      },
      {
        id: 10,
        question: "Apakah Anda merasa nyaman menyuarakan emosi kerentanan (vulnerability) batinmu kepada orang lain?",
        options: [
          { text: "Tidak pernah, menyuarakan kerentanan batin mutlak adalah kelemahan yang memalukan.", letter: "A", points: 1 },
          { text: "Saya hanya menyuarakannya kepada sahabat terdekat yang terbukti tulus bertahun-tahun.", letter: "C", points: 4 },
          { text: "Saya menyembunyikannya di balik lelucon sarkasme berlebih.", letter: "B", points: 3 },
          { text: "Saya menyebarkannya secara emosional ke status WhatsApp atau media sosial agar diabaikan orang banyak.", letter: "D", points: 2 }
        ]
      }
    ]
  },
  {
    id: "quiz-stres",
    title: "Tes Tingkat Stres Kamu (PSS-Inspired)",
    description: "Evaluasi tingkat ketegangan emosional dan kapasitas adaptasi mental Anda terhadap tekanan sebulan terakhir.",
    questions: [
      {
        id: 1,
        question: "Seberapa sering Kamu merasa kesal karena sesuatu hal tak terduga terjadi di luar kendantimu?",
        options: [
          { text: "Tidak Pernah", score: 0 },
          { text: "Hampir Tidak Pernah/Jarang", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Sering", score: 3 },
          { text: "Sangat Sering/Selalu", score: 4 }
        ]
      },
      {
        id: 2,
        question: "Seberapa sering Kamu merasa bahwa Kamu tidak mampu mengendalikan hal-hal penting di hidupmu?",
        options: [
          { text: "Tidak Pernah", score: 0 },
          { text: "Hampir Tidak Pernah/Jarang", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Sering", score: 3 },
          { text: "Sangat Sering/Selalu", score: 4 }
        ]
      },
      {
        id: 3,
        question: "Seberapa sering Kamu merasa sangat gelisah, gugup, dan tertekan oleh beban akademis atau kerja?",
        options: [
          { text: "Tidak Pernah", score: 0 },
          { text: "Hampir Tidak Pernah/Jarang", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Sering", score: 3 },
          { text: "Sangat Sering/Selalu", score: 4 }
        ]
      },
      {
        id: 4,
        question: "Seberapa sering Kamu merasa yakin dengan kemampuanmu untuk menangani masalah pribadi Anda?",
        options: [
          { text: "Sangat Sering/Selalu", score: 0 },
          { text: "Sering", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Hampir Tidak Pernah/Jarang", score: 3 },
          { text: "Tidak Pernah", score: 4 }
        ]
      },
      {
        id: 5,
        question: "Seberapa sering Kamu merasakan bahwa segala hal berjalan sesuai dengan keinginan dan rencanamu?",
        options: [
          { text: "Sangat Sering/Selalu", score: 0 },
          { text: "Sering", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Hampir Tidak Pernah/Jarang", score: 3 },
          { text: "Tidak Pernah", score: 4 }
        ]
      },
      {
        id: 6,
        question: "Seberapa sering Kamu merasa kewalahan dan tidak sanggup mengatasi segala tugas yang menumpuk?",
        options: [
          { text: "Tidak Pernah", score: 0 },
          { text: "Hampir Tidak Pernah/Jarang", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Sering", score: 3 },
          { text: "Sangat Sering/Selalu", score: 4 }
        ]
      },
      {
        id: 7,
        question: "Seberapa sering Kamu berhasil mengontrol iritabilitas (keinginan marah-marah) di kehidupan harianmu?",
        options: [
          { text: "Sangat Sering/Selalu", score: 0 },
          { text: "Sering", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Hampir Tidak Pernah/Jarang", score: 3 },
          { text: "Tidak Pernah", score: 4 }
        ]
      },
      {
        id: 8,
        question: "Seberapa sering Kamu merasa diri berada di puncak kendali, tenang, dan mampu berpikir jernih?",
        options: [
          { text: "Sangat Sering/Selalu", score: 0 },
          { text: "Sering", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Hampir Tidak Pernah/Jarang", score: 3 },
          { text: "Tidak Pernah", score: 4 }
        ]
      },
      {
        id: 9,
        question: "Seberapa sering Kamu marah karena banyak kendala eksternal berdatangan di luar kendantimu?",
        options: [
          { text: "Tidak Pernah", score: 0 },
          { text: "Hampir Tidak Pernah/Jarang", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Sering", score: 3 },
          { text: "Sangat Sering/Selalu", score: 4 }
        ]
      },
      {
        id: 10,
        question: "Seberapa sering Kamu merasa tumpukan beban hidup terlalu tinggi untuk didaki sendirian?",
        options: [
          { text: "Tidak Pernah", score: 0 },
          { text: "Hampir Tidak Pernah/Jarang", score: 1 },
          { text: "Kadang-kadang", score: 2 },
          { text: "Sering", score: 3 },
          { text: "Sangat Sering/Selalu", score: 4 }
        ]
      }
    ]
  },
  {
    id: "quiz-kepribadian",
    title: "Kenali Tipe Kepribadianmu (Mini-OCEAN)",
    description: "Evaluasi spektrum 5 aspek utama kepribadian ilmiahmu (The Big Five OCEAN Model).",
    questions: [
      // Openness
      {
        id: 1,
        question: "Saya adalah orang yang sangat menghargai karya seni, menyukai puisi ideabstrak, serta mengagumi keindahan estetika.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Openness" },
          { text: "Tidak Setuju", score: 2, trait: "Openness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Openness" },
          { text: "Setuju", score: 4, trait: "Openness" },
          { text: "Sangat Setuju", score: 5, trait: "Openness" }
        ]
      },
      {
        id: 2,
        question: "Saya memiliki imajinasi batin yang sangat aktif dan menikmati topik pembicaraan filosofis yang mendalam secara intelektual.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Openness" },
          { text: "Tidak Setuju", score: 2, trait: "Openness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Openness" },
          { text: "Setuju", score: 4, trait: "Openness" },
          { text: "Sangat Setuju", score: 5, trait: "Openness" }
        ]
      },
      {
        id: 3,
        question: "Saya lebih menyukai variasi aktivitas baru yang tidak biasa daripada memegang teguh rutinitas kaku harian.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Openness" },
          { text: "Tidak Setuju", score: 2, trait: "Openness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Openness" },
          { text: "Setuju", score: 4, trait: "Openness" },
          { text: "Sangat Setuju", score: 5, trait: "Openness" }
        ]
      },
      // Conscientiousness
      {
        id: 4,
        question: "Saya selalu membuat target terperinci, meletakkan sesuatu barang di tempat semula secara rapi, serta hidup terorganisir.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Conscientiousness" },
          { text: "Tidak Setuju", score: 2, trait: "Conscientiousness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Conscientiousness" },
          { text: "Setuju", score: 4, trait: "Conscientiousness" },
          { text: "Sangat Setuju", score: 5, trait: "Conscientiousness" }
        ]
      },
      {
        id: 5,
        question: "Saya selalu datang tepat waktu dalam pertemuan sosial dan selalu menyelesaikan tugas sebelum tenggat waktu berakhir.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Conscientiousness" },
          { text: "Tidak Setuju", score: 2, trait: "Conscientiousness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Conscientiousness" },
          { text: "Setuju", score: 4, trait: "Conscientiousness" },
          { text: "Sangat Setuju", score: 5, trait: "Conscientiousness" }
        ]
      },
      {
        id: 6,
        question: "Saya adalah orang yang gigih berusaha keras mengatasi rintangan, tidak mudah berpaling fokus, serta penuh disiplin diri.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Conscientiousness" },
          { text: "Tidak Setuju", score: 2, trait: "Conscientiousness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Conscientiousness" },
          { text: "Setuju", score: 4, trait: "Conscientiousness" },
          { text: "Sangat Setuju", score: 5, trait: "Conscientiousness" }
        ]
      },
      // Extraversion
      {
        id: 7,
        question: "Berada di tengah kerumunan pesta sosial besar membuat saya merasa berenergi kembali dan bersemangat membara.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Extraversion" },
          { text: "Tidak Setuju", score: 2, trait: "Extraversion" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Extraversion" },
          { text: "Setuju", score: 4, trait: "Extraversion" },
          { text: "Sangat Setuju", score: 5, trait: "Extraversion" }
        ]
      },
      {
        id: 8,
        question: "Saya dinilai sebagai orang yang gampang akrab, ramah, periang, serta mudah memulai perbincangan dengan orang baru.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Extraversion" },
          { text: "Tidak Setuju", score: 2, trait: "Extraversion" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Extraversion" },
          { text: "Setuju", score: 4, trait: "Extraversion" },
          { text: "Sangat Setuju", score: 5, trait: "Extraversion" }
        ]
      },
      {
        id: 9,
        question: "Saya suka menyuarakan pendapat saya dengan yakin di depan kelas atau rapat umum, daripada berdiam mengamati.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Extraversion" },
          { text: "Tidak Setuju", score: 2, trait: "Extraversion" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Extraversion" },
          { text: "Setuju", score: 4, trait: "Extraversion" },
          { text: "Sangat Setuju", score: 5, trait: "Extraversion" }
        ]
      },
      // Agreeableness
      {
        id: 10,
        question: "Saya tulus merasakan kepedihan batin sesamaku yang tertimpa nasib buruk dan bersemangat menawarkan pertolongan kemanusiaan.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Agreeableness" },
          { text: "Tidak Setuju", score: 2, trait: "Agreeableness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Agreeableness" },
          { text: "Setuju", score: 4, trait: "Agreeableness" },
          { text: "Sangat Setuju", score: 5, trait: "Agreeableness" }
        ]
      },
      {
        id: 11,
        question: "Saya lebih memilih berkompromi demi kedamaian bersama, daripada berdebat berkepanjangan murni demi kebenaran ego individu.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Agreeableness" },
          { text: "Tidak Setuju", score: 2, trait: "Agreeableness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Agreeableness" },
          { text: "Setuju", score: 4, trait: "Agreeableness" },
          { text: "Sangat Setuju", score: 5, trait: "Agreeableness" }
        ]
      },
      {
        id: 12,
        question: "Saya percaya bahwa mayoritas manusia berhati luhur dan dapat memegang amanah kata janji mereka secara jujur.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Agreeableness" },
          { text: "Tidak Setuju", score: 2, trait: "Agreeableness" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Agreeableness" },
          { text: "Setuju", score: 4, trait: "Agreeableness" },
          { text: "Sangat Setuju", score: 5, trait: "Agreeableness" }
        ]
      },
      // Neuroticism
      {
        id: 13,
        question: "Saya gampang merasa cemas, lekas khawatir batiniah, serta mudah panik saat menghadapi konflik sosial tak terduga.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Neuroticism" },
          { text: "Tidak Setuju", score: 2, trait: "Neuroticism" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Neuroticism" },
          { text: "Setuju", score: 4, trait: "Neuroticism" },
          { text: "Sangat Setuju", score: 5, trait: "Neuroticism" }
        ]
      },
      {
        id: 14,
        question: "Saya sering mengalami perubahan suasana hati (mood swing) mendadak dan merasa sedih tanpa alasan yang jelas.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Neuroticism" },
          { text: "Tidak Setuju", score: 2, trait: "Neuroticism" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Neuroticism" },
          { text: "Setuju", score: 4, trait: "Neuroticism" },
          { text: "Sangat Setuju", score: 5, trait: "Neuroticism" }
        ]
      },
      {
        id: 15,
        question: "Saya cenderung mengkhawatirkan kegagalan masa depan secara berlebihan, meskipun situasi saat ini baik-baik saja.",
        options: [
          { text: "Sangat Tidak Setuju", score: 1, trait: "Neuroticism" },
          { text: "Tidak Setuju", score: 2, trait: "Neuroticism" },
          { text: "Ragu-ragu/Netral", score: 3, trait: "Neuroticism" },
          { text: "Setuju", score: 4, trait: "Neuroticism" },
          { text: "Sangat Setuju", score: 5, trait: "Neuroticism" }
        ]
      }
    ]
  },
  {
    id: "quiz-burnout",
    title: "Apakah Kamu Mengalami Burnout?",
    description: "Evaluasi tingkat keparahan burnout-mu di tempat kerja/sekolah berdasarkan standar 3 dimensi dari WHO.",
    questions: [
      // Exhaustion
      {
        id: 1,
        question: "Saya selalu terbangun dalam keadaan lemas lelah parah secara fisik-mental di pagi hari saat harus berangkat bekerja/sekolah.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Exhaustion" },
          { text: "Jarang", score: 2, dimension: "Exhaustion" },
          { text: "Kadang-kadang", score: 3, dimension: "Exhaustion" },
          { text: "Sering", score: 4, dimension: "Exhaustion" },
          { text: "Selalu", score: 5, dimension: "Exhaustion" }
        ]
      },
      {
        id: 2,
        question: "Energi saya terasa terserap habis sepenuhnya setelah selesai seharian berkutat dengan aktivitas tugas.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Exhaustion" },
          { text: "Jarang", score: 2, dimension: "Exhaustion" },
          { text: "Kadang-kadang", score: 3, dimension: "Exhaustion" },
          { text: "Sering", score: 4, dimension: "Exhaustion" },
          { text: "Selalu", score: 5, dimension: "Exhaustion" }
        ]
      },
      {
        id: 3,
        question: "Saya merasa tegang batiniah, penat luar biasa, dan hampa saat memikirkan karir karir saya saat ini.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Exhaustion" },
          { text: "Jarang", score: 2, dimension: "Exhaustion" },
          { text: "Kadang-kadang", score: 3, dimension: "Exhaustion" },
          { text: "Sering", score: 4, dimension: "Exhaustion" },
          { text: "Selalu", score: 5, dimension: "Exhaustion" }
        ]
      },
      {
        id: 4,
        question: "Saya menderita gejala fisik karena lelah tugas, seperti tidur terganggu, sakit pundak, atau ulu hati nyeri gembung.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Exhaustion" },
          { text: "Jarang", score: 2, dimension: "Exhaustion" },
          { text: "Kadang-kadang", score: 3, dimension: "Exhaustion" },
          { text: "Sering", score: 4, dimension: "Exhaustion" },
          { text: "Selalu", score: 5, dimension: "Exhaustion" }
        ]
      },
      // Cynicism / Depersonalization
      {
        id: 5,
        question: "Saya menjadi semakin sinis, bersikap dingin, cuek, serta apatis terhadap masa depan instansi kerja/sekolah.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Cynicism" },
          { text: "Jarang", score: 2, dimension: "Cynicism" },
          { text: "Kadang-kadang", score: 3, dimension: "Cynicism" },
          { text: "Sering", score: 4, dimension: "Cynicism" },
          { text: "Selalu", score: 5, dimension: "Cynicism" }
        ]
      },
      {
        id: 6,
        question: "Saya ingin menjauhkan diri dan meminimalkan interaksi sosial dengan atasan, rekan kerja, rekan sekelas, atau klien saya.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Cynicism" },
          { text: "Jarang", score: 2, dimension: "Cynicism" },
          { text: "Kadang-kadang", score: 3, dimension: "Cynicism" },
          { text: "Sering", score: 4, dimension: "Cynicism" },
          { text: "Selalu", score: 5, dimension: "Cynicism" }
        ]
      },
      {
        id: 7,
        question: "Saya merasa apa pun yang diupayakan instansi tempat saya bekerja adalah hal yang membosankan dan sia-sia belaka.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Cynicism" },
          { text: "Jarang", score: 2, dimension: "Cynicism" },
          { text: "Kadang-kadang", score: 3, dimension: "Cynicism" },
          { text: "Sering", score: 4, dimension: "Cynicism" },
          { text: "Selalu", score: 5, dimension: "Cynicism" }
        ]
      },
      {
        id: 8,
        question: "Saya menjadi orang yang gampang marah, tersinggung, serta mendengus kesal saat mendapati kesalahan sepele di meja tugas.",
        options: [
          { text: "Tidak Pernah", score: 1, dimension: "Cynicism" },
          { text: "Jarang", score: 2, dimension: "Cynicism" },
          { text: "Kadang-kadang", score: 3, dimension: "Cynicism" },
          { text: "Sering", score: 4, dimension: "Cynicism" },
          { text: "Selalu", score: 5, dimension: "Cynicism" }
        ]
      },
      // Inefficacy / Lack of Personal Accomplishment
      {
        id: 9,
        question: "Saya merasa apa pun kontribusi karya yang saya usahakan akhir-akhir ini tidak lagi mendatangkan hasil berharga berarti.",
        options: [
          { text: "Selalu (Sangat Kompeten)", score: 1, dimension: "Inefficacy" },
          { text: "Sering", score: 3, dimension: "Inefficacy" },
          { text: "Kadang-kadang", score: 3, dimension: "Inefficacy" },
          { text: "Jarang", score: 4, dimension: "Inefficacy" },
          { text: "Tidak Pernah (Sama Sekali Tidak Berguna)", score: 5, dimension: "Inefficacy" }
        ]
      },
      {
        id: 10,
        question: "Saya meragukan kompetensi diri sendiri dan merasa kemampuan kerja saya merosot drastis dibandingkan tahun sebelumnya.",
        options: [
          { text: "Tidak Pernah Meragukan", score: 1, dimension: "Inefficacy" },
          { text: "Jarang", score: 2, dimension: "Inefficacy" },
          { text: "Kadang-kadang", score: 3, dimension: "Inefficacy" },
          { text: "Sering", score: 4, dimension: "Inefficacy" },
          { text: "Selalu Meragukan", score: 5, dimension: "Inefficacy" }
        ]
      },
      {
        id: 11,
        question: "Saya kehilangan rasa antusiasme berprestasi serta kegembiraan berkarya yang dulunya berkobar di dada.",
        options: [
          { text: "Tidak Pernah Hilang", score: 1, dimension: "Inefficacy" },
          { text: "Jarang", score: 2, dimension: "Inefficacy" },
          { text: "Kadang-kadang", score: 3, dimension: "Inefficacy" },
          { text: "Sering", score: 4, dimension: "Inefficacy" },
          { text: "Selalu Hilang", score: 5, dimension: "Inefficacy" }
        ]
      },
      {
        id: 12,
        question: "Saya merasa tidak didukung, terhambat perkembangannya, serta salah memilih koridor karir atau studi saat ini.",
        options: [
          { text: "Tidak Pernah Merasa Begitu", score: 1, dimension: "Inefficacy" },
          { text: "Jarang", score: 2, dimension: "Inefficacy" },
          { text: "Kadang-kadang", score: 3, dimension: "Inefficacy" },
          { text: "Sering", score: 4, dimension: "Inefficacy" },
          { text: "Selalu Merasa Begitu", score: 5, dimension: "Inefficacy" }
        ]
      }
    ]
  }
];
