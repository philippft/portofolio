// src/content/content.ts
// Single source of truth for every word on the portfolio.
// Strings that start with "[ISI:" are placeholders Philip still has to fill in;
// render them with the highlight style (bg #fff1bf, text #5a4300).

export type Lang = 'en' | 'id';
export type L = { en: string; id: string };
export type Title = string | L;
export type TextBlock = L | L[];
export type Track = 'be' | 'ml';

export const titleEn = (title: Title) => (typeof title === 'string' ? title : title.en);

export const isPlaceholder = (s?: string | null) =>
  typeof s === 'string' && s.trim().startsWith('[ISI');

export const isProduction = process.env.NODE_ENV === 'production';

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Philip Filadelphia Tomasui',
  shortName: 'Philip F. Tomasui',
  brandName: 'Philip Tomasui',
  email: 'dzosfphilip@gmail.com',
  wordmark: 'Tomasui',
  copyrightYear: '2026',
  campus: 'Universitas Udayana',
  entryYear: '2024',
  gpa: '3.97',
  base: 'Jimbaran, Bali',
  timeZone: 'Asia/Makassar', // WITA, UTC+8
  photo: '/images/philip.jpg', // full photo, used for Open Graph
  photoCard: '/images/philip-card.jpg', // head-and-shoulders crop for the ID card
  cvUrl: '/cv/CV_Philip_Tomasui.pdf',
  program: { en: 'Informatics, Faculty of Mathematics and Natural Sciences', id: 'Informatika, Fakultas MIPA' } as L,
  role: { en: 'Back-end and machine learning, Universitas Udayana.', id: 'Back-end dan machine learning, Universitas Udayana.' } as L,
  intro: {
    en: 'I build Laravel and Express back-ends, and train machine-learning models on Indonesian and Balinese data.',
    id: 'Saya membangun back-end Laravel dan Express, dan melatih model machine learning untuk data berbahasa Indonesia dan Bali.',
  } as L,
  lookingFor: { en: 'Looking for a back-end or ML internship from', id: 'Mencari magang back-end atau ML mulai' } as L,
  lookingForNoDate: { en: 'Looking for a back-end or ML internship.', id: 'Sedang mencari magang back-end atau ML.' } as L,
  availableFrom: '[ISI: bulan/tahun]',
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contacts = [
  { key: 'whatsapp', label: 'WhatsApp', handle: '+62 812-3765-1330', href: 'https://wa.me/6281237651330', external: true },
  { key: 'email', label: 'Email', handle: 'dzosfphilip@gmail.com', href: 'mailto:dzosfphilip@gmail.com', external: false },
  { key: 'linkedin', label: 'LinkedIn', handle: '[ISI: linkedin.com/in/…]', href: '#', external: true },
  { key: 'instagram', label: 'Instagram', handle: '[ISI: @username]', href: '#', external: true },
  { key: 'github', label: 'GitHub', handle: 'github.com/philippft', href: 'https://github.com/philippft', external: true },
] as const;

/* ------------------------------------------------------------------ */
/* Experience (newest first)                                           */
/* ------------------------------------------------------------------ */

export const experience: { when: L; current?: boolean; title: L; desc: L }[] = [
  {
    when: { en: 'Sep 2026, now', id: 'Sep 2026, sekarang' },
    current: true,
    title: { en: 'SatuaGen-AI', id: 'SatuaGen-AI' },
    desc: {
      en: 'Building the IndoBART language model and the interface for a web app that writes Balinese folktales (satua).',
      id: 'Membangun model bahasa IndoBART dan antarmuka untuk aplikasi web yang menulis cerita rakyat Bali (satua).',
    },
  },
  {
    when: { en: '2026', id: '2026' },
    title: { en: 'Paper submitted to JNATIA', id: 'Paper dikirim ke JNATIA' },
    desc: {
      en: 'Time-Series Electricity Consumption Prediction using SARIMA, LightGBM, and LSTM. Lead author, under review.',
      id: 'Time-Series Electricity Consumption Prediction using SARIMA, LightGBM, and LSTM. Penulis utama, sedang direview.',
    },
  },
  {
    when: { en: '2026', id: '2026' },
    title: { en: 'Three national data science competitions', id: 'Tiga lomba data science nasional' },
    desc: {
      en: 'SATRIA DATA and Data Science Informatics Festival as team lead; Sebelas Maret Statistics Data Science as data scientist.',
      id: 'SATRIA DATA dan Data Science Informatics Festival sebagai ketua tim; Sebelas Maret Statistics Data Science sebagai data scientist.',
    },
  },
  {
    when: { en: '2025', id: '2025' },
    title: { en: 'Best Proposal Award, PKM-KC, PIONEER PKM 2025', id: 'Proposal Terbaik PKM-KC, PIONEER PKM 2025' },
    desc: { en: '[ISI: ide proposalnya dalam satu kalimat]', id: '[ISI: ide proposalnya dalam satu kalimat]' },
  },
  {
    when: { en: '2025', id: '2025' },
    title: { en: 'Student Innovation Centre, Universitas Udayana', id: 'Student Innovation Centre, Universitas Udayana' },
    desc: {
      en: 'Officer in the Talent and Competition division since January 2025. Led the Smart City division that mentored Udayana’s Gemastik teams.',
      id: 'Pengurus Divisi Talent and Competition sejak Januari 2025. Memimpin divisi Smart City yang mendampingi tim Gemastik Udayana.',
    },
  },
  {
    when: { en: '2024', id: '2024' },
    title: { en: 'Started Informatics at Universitas Udayana', id: 'Mulai kuliah Informatika di Universitas Udayana' },
    desc: { en: 'GPA 3.97 so far.', id: 'IPK sejauh ini 3.97.' },
  },
];

/* ------------------------------------------------------------------ */
/* Projects (newest first)                                             */
/* ------------------------------------------------------------------ */

export type ProjectDetail = {
  context: L;
  headline: L;
  problem: TextBlock;
  approach: L[];
  result: TextBlock;
  takeaway: TextBlock;
  screenshot?: string; // image path, or an [ISI] placeholder
  metric?: string;
  scores?: { model: string; score: string }[];
};

export type Project = {
  slug: string;
  title: Title;
  track: Track;
  when: string;
  featured: boolean;
  line: L; // one sentence for cards
  result?: L; // short result for cards
  stack: string[];
  thumbnail: string; // image path, or '' for accent-bar card header
  detail?: ProjectDetail;
};

export const projects: Project[] = [
  {
    slug: 'orinimo-store',
    title: 'Orinimo Store',
    track: 'be',
    when: 'Mar–Aug 2026',
    featured: false,
    line: {
      en: 'Laravel store with password reset, WhatsApp OTP and PDF/Excel invoices.',
      id: 'Toko Laravel dengan reset password, OTP WhatsApp, dan invoice PDF/Excel.',
    },
    stack: ['Laravel', 'Eloquent', 'Blade', 'MySQL', 'Fonte WhatsApp API', 'PDF/Excel export'],
    thumbnail: '',
    detail: {
      context: {
        en: 'Full-stack web development, Mar–Aug 2026.',
        id: 'Full-stack web development, Mar–Agu 2026.',
      },
      headline: {
        en: 'A Laravel store with WhatsApp OTP and one-click PDF/Excel invoices.',
        id: 'Toko online Laravel dengan OTP WhatsApp dan invoice PDF/Excel sekali klik.',
      },
      problem: {
        en: 'The store needed secure accounts, a way to verify users without relying on email alone, and invoices and sales recaps that are quick to produce.',
        id: 'Toko butuh akun yang aman, verifikasi pengguna yang tidak hanya mengandalkan email, serta invoice dan rekap penjualan yang cepat dibuat.',
      },
      approach: [
        {
          en: "Built end-to-end CRUD on Laravel's MVC: form request validation, Eloquent ORM and dynamic Blade views.",
          id: 'Membangun CRUD menyeluruh dengan arsitektur MVC Laravel: validasi form request, Eloquent ORM, dan Blade view dinamis.',
        },
        {
          en: "Implemented login, registration and a token-based forgot-password flow on Laravel's built-in auth.",
          id: 'Membuat login, registrasi, dan lupa password berbasis token dengan fitur auth bawaan Laravel.',
        },
        {
          en: 'Integrated the Fonte WhatsApp service for OTP verification and real-time notifications.',
          id: 'Mengintegrasikan layanan Fonte WhatsApp untuk verifikasi OTP dan notifikasi real-time.',
        },
        {
          en: 'Built a report module that exports invoices and data recaps to PDF and Excel.',
          id: 'Membuat modul laporan yang mengekspor invoice dan rekap data ke PDF dan Excel.',
        },
      ],
      result: [
        {
          en: 'A working store with secure accounts, WhatsApp OTP and exportable invoices and recaps.',
          id: 'Toko yang berjalan dengan akun aman, OTP WhatsApp, serta invoice dan rekap yang bisa diekspor.',
        },
        {
          en: '[ISI: link demo / screenshot]',
          id: '[ISI: link demo / screenshot]',
        },
      ],
      takeaway: {
        en: '[ISI: tantangan integrasi WhatsApp OTP atau ekspor laporan]',
        id: '[ISI: tantangan integrasi WhatsApp OTP atau ekspor laporan]',
      },
    },
  },
  {
    slug: 'waste-classification',
    title: 'Waste image classification',
    track: 'ml',
    when: 'Jul 2026',
    featured: true,
    line: {
      en: 'Cleaned a noisy image set, then fine-tuned a CNN to sort three kinds of waste.',
      id: 'Membersihkan dataset gambar, lalu fine-tune CNN untuk memilah tiga jenis sampah.',
    },
    result: { en: '0.972 macro-F1, SATRIA DATA', id: 'Macro-F1 0.972, SATRIA DATA' },
    stack: ['Python', '[ISI: framework yang dipakai]', 'EfficientNetB3', 'MobileNet', 'MD5', 'pHash'],
    thumbnail: '',
    detail: {
      context: {
        en: 'SATRIA DATA Big Data Challenge (national data science competition), Jul 2026. Team lead and data scientist.',
        id: 'SATRIA DATA Big Data Challenge (kompetisi sains data nasional), Jul 2026. Ketua tim dan data scientist.',
      },
      headline: {
        en: 'Cleaning the data mattered as much as picking the model.',
        id: 'Membersihkan data sama pentingnya dengan memilih model.',
      },
      problem: {
        en: 'The competition dataset for 3-class waste classification had corrupted files and duplicate images. Duplicates that land in both training and validation leak information, so the model looks better than it really is.',
        id: 'Dataset klasifikasi sampah 3 kelas berisi file rusak dan gambar duplikat. Duplikat yang masuk ke data latih sekaligus data validasi membuat model terlihat lebih bagus dari kenyataannya.',
      },
      approach: [
        {
          en: 'Built an automated cleaning pipeline: removed corrupted files, exact duplicates (MD5 hash) and near-duplicates (perceptual hash / pHash).',
          id: 'Membuat pipeline pembersihan otomatis: membuang file rusak, duplikat persis (hash MD5), dan duplikat mirip (perceptual hash / pHash).',
        },
        {
          en: 'Fine-tuned two pretrained CNNs, MobileNet and EfficientNetB3, on the cleaned data.',
          id: 'Fine-tuning dua CNN pretrained, MobileNet dan EfficientNetB3, pada data yang sudah bersih.',
        },
        {
          en: 'Compared both with macro-F1 so every class counts equally.',
          id: 'Membandingkan keduanya dengan macro-F1 supaya setiap kelas berbobot sama.',
        },
      ],
      result: {
        en: 'Fine-tuned EfficientNetB3 reached 0.972 validation macro-F1.',
        id: 'EfficientNetB3 hasil fine-tuning mencapai macro-F1 validasi 0,972.',
      },
      takeaway: [
        {
          en: 'A validation score is only meaningful if the validation set is clean. Removing near-duplicates made the score more honest.',
          id: 'Skor validasi hanya bermakna kalau data validasinya bersih. Membuang duplikat mirip membuat skornya lebih jujur.',
        },
        {
          en: '[ISI: berapa gambar yang dibuang]',
          id: '[ISI: berapa gambar yang dibuang]',
        },
      ],
      screenshot: '[ISI: contoh gambar rusak/duplikat di samping gambar bersih]',
      metric: 'Macro-F1',
      scores: [
        { model: 'MobileNet', score: '[ISI: skor macro-F1 MobileNet]' },
        { model: 'EfficientNetB3', score: '0.972' },
      ],
    },
  },
  {
    slug: 'water-level-forecasting',
    title: 'Water level forecasting',
    track: 'ml',
    when: 'Jul 2026',
    featured: false,
    line: {
      en: 'Cleaned irregular sensor data and built lag and rolling-window features.',
      id: 'Membersihkan data sensor yang tidak teratur dan membuat fitur lag dan rolling window.',
    },
    stack: ['Python', 'pandas', 'Time series feature engineering', '[ISI: model]'],
    thumbnail: '',
    detail: {
      context: {
        en: 'Sebelas Maret Statistics Data Science (national data science competition), Jul 2026. Data scientist.',
        id: 'Sebelas Maret Statistics Data Science (kompetisi sains data nasional), Jul 2026. Data scientist.',
      },
      headline: {
        en: 'Turning messy sensor readings into features a model can learn from.',
        id: 'Mengubah data sensor yang berantakan menjadi fitur yang bisa dipelajari model.',
      },
      problem: {
        en: 'Forecasting water levels from historical hydrological sensor data. The raw series had irregular timestamps, missing values and sensor anomalies.',
        id: 'Memprediksi tinggi muka air dari data sensor hidrologi historis. Data mentahnya punya timestamp tidak teratur, nilai hilang, dan anomali sensor.',
      },
      approach: [
        {
          en: 'Aligned irregular timestamps, filled missing values, and filtered out sensor anomalies and outliers.',
          id: 'Merapikan timestamp yang tidak teratur, mengisi nilai yang hilang, dan menyaring anomali serta outlier sensor.',
        },
        {
          en: 'Engineered lag features, rolling-window statistics (moving average, variance) and cyclical time features to capture seasonal patterns and how water levels change over time.',
          id: 'Membuat fitur lag, statistik rolling window (moving average, varians), dan fitur waktu siklis untuk menangkap pola musiman dan dinamika tinggi muka air.',
        },
      ],
      result: {
        en: '[ISI: model yang dipakai dan metriknya, mis. RMSE/MAE]',
        id: '[ISI: model yang dipakai dan metriknya, mis. RMSE/MAE]',
      },
      takeaway: {
        en: '[ISI: fitur mana yang paling membantu]',
        id: '[ISI: fitur mana yang paling membantu]',
      },
    },
  },
  {
    slug: 'gamelan-classifier',
    title: 'Balinese gamelan classifier',
    track: 'ml',
    when: 'Jun 2026',
    featured: true,
    line: {
      en: 'Recognizes six Balinese gamelan instruments from audio.',
      id: 'Mengenali enam instrumen gamelan Bali dari audio.',
    },
    result: { en: '96% accuracy', id: 'Akurasi 96%' },
    stack: ['Python', 'KNN', 'SVM', 'LSTM', '[ISI: library audio, mis. librosa / MFCC]'],
    thumbnail: '',
    detail: {
      context: {
        en: 'Audio classification project, Jun 2026. Machine learning engineer and data scientist.',
        id: 'Proyek klasifikasi audio, Jun 2026. Machine learning engineer dan data scientist.',
      },
      headline: {
        en: 'Six Balinese instruments recognized from audio, with classical ML tested against an LSTM.',
        id: 'Mengenali enam instrumen gamelan Bali dari audio, membandingkan ML klasik dengan LSTM.',
      },
      problem: {
        en: 'Automatically identify which traditional Balinese instrument is playing in a recording: saron barong, demung, peking, bonang, slenthem or kendhang. Several of them sound alike, which makes the task harder than it looks.',
        id: 'Mengenali secara otomatis instrumen gamelan Bali yang dimainkan dalam rekaman: saron barong, demung, peking, bonang, slenthem, atau kendhang. Beberapa instrumen bunyinya mirip, jadi tugasnya lebih sulit dari kelihatannya.',
      },
      approach: [
        {
          en: 'Used a gamelan music dataset and extracted audio features from each recording.',
          id: 'Memakai dataset musik gamelan dan mengekstrak fitur audio dari setiap rekaman.',
        },
        {
          en: 'Ran the same task with classical ML (KNN, SVM) and deep learning (LSTM).',
          id: 'Menjalankan tugas yang sama dengan ML klasik (KNN, SVM) dan deep learning (LSTM).',
        },
        {
          en: 'Compared the models, then optimized the final architecture.',
          id: 'Membandingkan model, lalu mengoptimalkan arsitektur akhir.',
        },
      ],
      result: {
        en: '96% accuracy on the final system.',
        id: 'Akurasi 96% pada sistem akhir.',
      },
      takeaway: {
        en: '[ISI: model mana yang menang, dan kenapa menurutmu]',
        id: '[ISI: model mana yang menang, dan kenapa menurutmu]',
      },
      screenshot: '[ISI: spektrogram tiap instrumen atau confusion matrix]',
      metric: 'Accuracy',
      scores: [
        { model: 'KNN', score: '[ISI]' },
        { model: 'SVM', score: '[ISI]' },
        { model: 'LSTM', score: '[ISI]' },
        { model: 'Final', score: '96%' },
      ],
    },
  },
  {
    slug: 'umkm-prediction',
    title: 'UMKM success prediction',
    track: 'ml',
    when: 'Jun 2026',
    featured: false,
    line: {
      en: 'AdaBoost, random forest and SVM across four sampling scenarios. Team lead.',
      id: 'AdaBoost, random forest, dan SVM di empat skenario sampling. Ketua tim.',
    },
    stack: [
      'Python',
      '[ISI: framework yang dipakai]',
      'AdaBoost',
      'Random forest',
      'SVM',
      'Hybrid sampling',
      '[ISI: mis. SMOTE + undersampling]',
    ],
    thumbnail: '',
    detail: {
      context: {
        en: 'Data Science Informatics Festival (national data science competition), Jun 2026. Team lead and data scientist.',
        id: 'Data Science Informatics Festival (kompetisi sains data nasional), Jun 2026. Ketua tim dan data scientist.',
      },
      headline: {
        en: 'Predicting which small businesses survive, across four sampling scenarios.',
        id: 'Memprediksi UMKM yang bertahan, lewat empat skenario sampling.',
      },
      problem: {
        en: 'Many UMKM (micro, small and medium businesses) fail. The goal was to predict success and sustainability from data so that risk can be spotted early. Failed and successful businesses are not equally represented, so class imbalance had to be handled.',
        id: 'Banyak UMKM gagal. Tujuannya memprediksi keberhasilan dan keberlanjutan UMKM dari data, supaya risikonya bisa terlihat lebih awal. Jumlah UMKM yang gagal dan berhasil tidak seimbang, jadi ketidakseimbangan kelas perlu ditangani.',
      },
      approach: [
        {
          en: 'Designed a comparison pipeline with 4 experimental scenarios using hybrid sampling to handle class imbalance.',
          id: 'Merancang pipeline perbandingan dengan 4 skenario eksperimen memakai hybrid sampling untuk menangani ketidakseimbangan kelas.',
        },
        {
          en: 'Tested three algorithms in every scenario: AdaBoost, random forest and SVM.',
          id: 'Menguji tiga algoritma di setiap skenario: AdaBoost, random forest, dan SVM.',
        },
      ],
      result: {
        en: '[ISI: model + skenario terbaik dan skornya]',
        id: '[ISI: model + skenario terbaik dan skornya]',
      },
      takeaway: {
        en: '[ISI: efek sampling terhadap hasil]',
        id: '[ISI: efek sampling terhadap hasil]',
      },
    },
  },
  {
    slug: 'tempe-iris',
    title: 'Tempe Iris',
    track: 'be',
    when: 'May–Jun 2026',
    featured: true,
    line: {
      en: 'Inventory loan system for FMIPA with email confirmations and PDF receipts.',
      id: 'Sistem peminjaman inventaris FMIPA dengan konfirmasi email dan bukti PDF.',
    },
    result: { en: 'SRS, DFD and ERD before code', id: 'SRS, DFD, dan ERD sebelum kode' },
    stack: ['Laravel', 'MySQL', 'Mailtrap', 'Dompdf'],
    thumbnail: '',
    detail: {
      context: {
        en: 'Inventory loan system for FMIPA Universitas Udayana, May–Jun 2026. Back-end developer.',
        id: 'Sistem peminjaman inventaris FMIPA Universitas Udayana, Mei–Jun 2026. Back-end developer.',
      },
      headline: {
        en: 'Wrote the SRS, DFD and ERD before the first line of code.',
        id: 'Menulis SRS, DFD, dan ERD sebelum baris kode pertama.',
      },
      problem: [
        {
          en: 'The faculty needed to track who borrows which equipment, when it is due, and when it comes back.',
          id: 'Fakultas perlu mencatat siapa meminjam alat apa, kapan harus kembali, dan kapan benar-benar dikembalikan.',
        },
        {
          en: '[ISI: sebelumnya pakai apa? buku/Excel?]',
          id: '[ISI: sebelumnya pakai apa? buku/Excel?]',
        },
      ],
      approach: [
        {
          en: 'Wrote the SRS, DFD and ERD first, so the database design was settled before coding.',
          id: 'Menyusun SRS, DFD, dan ERD lebih dulu, supaya desain database sudah matang sebelum ngoding.',
        },
        {
          en: 'Built the loan and return logic in Laravel and MySQL.',
          id: 'Membangun logika peminjaman dan pengembalian dengan Laravel dan MySQL.',
        },
        {
          en: 'Sent automatic loan-confirmation emails (Mailtrap).',
          id: 'Mengirim email konfirmasi peminjaman otomatis (Mailtrap).',
        },
        {
          en: 'Generated downloadable PDF loan receipts (Dompdf).',
          id: 'Membuat bukti peminjaman PDF yang bisa diunduh (Dompdf).',
        },
      ],
      result: [
        {
          en: 'A working loan flow from request to return, with an email confirmation and a PDF receipt for every loan.',
          id: 'Alur peminjaman yang berjalan dari pengajuan sampai pengembalian, lengkap dengan email konfirmasi dan bukti PDF untuk setiap peminjaman.',
        },
        {
          en: '[ISI: dipakai siapa, dan statusnya sekarang]',
          id: '[ISI: dipakai siapa, dan statusnya sekarang]',
        },
      ],
      takeaway: [
        {
          en: 'Designing the ERD first made the loan and return rules easier to code, because the tables already matched the real process.',
          id: 'Merancang ERD di awal membuat aturan pinjam-kembali lebih mudah dikode, karena tabelnya sudah sesuai proses nyata.',
        },
        {
          en: '[ISI: bagian logika paling susah dan solusinya]',
          id: '[ISI: bagian logika paling susah dan solusinya]',
        },
      ],
      screenshot: '[ISI: screenshot halaman peminjaman dan bukti PDF]',
    },
  },
  {
    slug: 'psycholens-ai',
    title: 'PsychoLens AI',
    track: 'ml',
    when: 'May 2026',
    featured: false,
    line: {
      en: 'IndoBERT model that sorts emotions in social-media transcripts into 8 classes. Team lead.',
      id: 'Model IndoBERT yang memilah emosi pada transkrip media sosial ke 8 kelas. Ketua tim.',
    },
    stack: ['Python', 'IndoBERT', 'Hugging Face Transformers'],
    thumbnail: '',
    detail: {
      context: {
        en: 'NLP project, May 2026. Team lead and AI engineer.',
        id: 'Proyek NLP, Mei 2026. Ketua tim dan AI engineer.',
      },
      headline: {
        en: 'Reading audience emotions from social-media transcripts with IndoBERT.',
        id: 'Membaca emosi audiens dari transkrip media sosial dengan IndoBERT.',
      },
      problem: {
        en: 'Comments and reactions on social-media audio and video are hard to read at scale. The goal was to map how an audience feels from the transcripts.',
        id: 'Reaksi audiens di konten audio dan video media sosial sulit dibaca dalam jumlah besar. Tujuannya memetakan perasaan audiens dari transkripnya.',
      },
      approach: [
        {
          en: 'Collected and prepared Indonesian transcripts from social-media audio/video.',
          id: 'Mengumpulkan dan menyiapkan transkrip berbahasa Indonesia dari audio/video media sosial.',
        },
        {
          en: 'Fine-tuned IndoBERT, a Transformer pretrained on Indonesian, so the model understands words in context.',
          id: 'Fine-tuning IndoBERT, Transformer yang dilatih pada bahasa Indonesia, supaya model memahami kata sesuai konteksnya.',
        },
        {
          en: 'Classified each text into 8 psychological emotion classes.',
          id: 'Mengklasifikasikan setiap teks ke 8 kelas emosi psikologis.',
        },
      ],
      result: [
        {
          en: 'An NLP system that maps transcripts into 8 emotion classes.',
          id: 'Sistem NLP yang memetakan transkrip ke 8 kelas emosi.',
        },
        {
          en: '[ISI: akurasi/F1 dan jumlah data]',
          id: '[ISI: akurasi/F1 dan jumlah data]',
        },
      ],
      takeaway: {
        en: '[ISI: kesulitan terbesar, mis. kelas yang mirip atau data tidak seimbang]',
        id: '[ISI: kesulitan terbesar, mis. kelas yang mirip atau data tidak seimbang]',
      },
    },
  },
  {
    slug: 'cbr-learning-style',
    title: {
      en: 'Learning-style classifier (CBR)',
      id: 'Klasifikasi gaya belajar (CBR)',
    },
    track: 'ml',
    when: 'May 2026',
    featured: false,
    line: {
      en: 'An expert system that classifies learning styles by reusing similar past cases.',
      id: 'Sistem pakar yang mengklasifikasikan gaya belajar dengan memanfaatkan kasus serupa sebelumnya.',
    },
    result: {
      en: '[ISI: angka utama, mis. akurasi]',
      id: '[ISI: angka utama, mis. akurasi]',
    },
    stack: ['[ISI: bahasa/framework yang dipakai]', 'Case-Based Reasoning'],
    thumbnail: '',
    detail: {
      context: {
        en: 'AI-based expert system, May 2026. AI engineer.',
        id: 'Sistem pakar berbasis AI, Mei 2026. AI engineer.',
      },
      headline: {
        en: 'Classifying how students learn by comparing them to cases that were already solved.',
        id: 'Menentukan gaya belajar mahasiswa dengan membandingkannya ke kasus yang sudah pernah diselesaikan.',
      },
      problem: {
        en: 'Students learn in different ways, but finding out which style fits a student usually takes a manual assessment. The goal was a system that suggests a learning style automatically.',
        id: 'Setiap mahasiswa punya cara belajar berbeda, tapi menentukan gaya yang cocok biasanya butuh asesmen manual. Tujuannya membuat sistem yang menyarankan gaya belajar secara otomatis.',
      },
      approach: [
        {
          en: 'Designed an expert system on the Case-Based Reasoning (CBR) method: a new case is compared with a base of past cases, and the most similar one is reused.',
          id: 'Merancang sistem pakar dengan metode Case-Based Reasoning (CBR): kasus baru dibandingkan dengan basis kasus lama, lalu kasus paling mirip dipakai kembali.',
        },
        {
          en: '[ISI: model gaya belajar yang dipakai, mis. VAK / Felder-Silverman]',
          id: '[ISI: model gaya belajar yang dipakai, mis. VAK / Felder-Silverman]',
        },
        {
          en: '[ISI: cara menghitung kemiripan, mis. nearest neighbor dengan bobot fitur]',
          id: '[ISI: cara menghitung kemiripan, mis. nearest neighbor dengan bobot fitur]',
        },
      ],
      result: {
        en: '[ISI: akurasi atau hasil uji]',
        id: '[ISI: akurasi atau hasil uji]',
      },
      takeaway: {
        en: '[ISI: pelajaranmu]',
        id: '[ISI: pelajaranmu]',
      },
    },
  },
  {
    slug: 'sic-website',
    title: 'SIC website',
    track: 'be',
    when: 'Jan–Jun 2025',
    featured: false,
    line: {
      en: 'Normalized MySQL schema and a CRUD REST API in Express.js.',
      id: 'Skema MySQL ternormalisasi dan REST API CRUD dengan Express.js.',
    },
    stack: ['Node.js', 'Express.js', 'MySQL'],
    thumbnail: '',
    detail: {
      context: {
        en: 'Student Innovation Centre (SIC), Universitas Udayana, Jan–Jun 2025. Back-end developer.',
        id: 'Student Innovation Centre (SIC), Universitas Udayana, Jan–Jun 2025. Back-end developer.',
      },
      headline: {
        en: 'A normalized MySQL schema and a CRUD REST API for a student organization.',
        id: 'Skema MySQL ternormalisasi dan REST API CRUD untuk organisasi mahasiswa.',
      },
      problem: {
        en: 'SIC needed one place to manage its internal data, with a database that stays consistent as the data grows.',
        id: 'SIC butuh satu tempat untuk mengelola data internalnya, dengan database yang tetap konsisten saat datanya bertambah.',
      },
      approach: [
        {
          en: 'Designed a relational MySQL schema and normalized it to keep data consistent and queries efficient.',
          id: 'Merancang skema relasional MySQL dan menormalisasinya supaya data konsisten dan query efisien.',
        },
        {
          en: "Built a RESTful API in Express.js with full CRUD for the organization's internal data.",
          id: 'Membangun RESTful API dengan Express.js, lengkap dengan CRUD untuk data internal organisasi.',
        },
      ],
      result: [
        {
          en: "A working back-end and API for SIC's internal data.",
          id: 'Back-end dan API yang berjalan untuk data internal SIC.',
        },
        {
          en: '[ISI: dipakai untuk apa dan oleh siapa]',
          id: '[ISI: dipakai untuk apa dan oleh siapa]',
        },
      ],
      takeaway: {
        en: '[ISI: pelajaran dari normalisasi / desain API]',
        id: '[ISI: pelajaran dari normalisasi / desain API]',
      },
    },
  },
];

/* ------------------------------------------------------------------ */
/* Skills (each skill lists where it was used)                         */
/* ------------------------------------------------------------------ */

export const skillGroups: { name: L; accent: 'navy' | 'gold' | 'muted'; items: { name: string; usedIn: L }[] }[] = [
  {
    name: { en: 'Back-end', id: 'Back-end' },
    accent: 'navy',
    items: [
      { name: 'Laravel', usedIn: { en: 'Tempe Iris, Orinimo Store', id: 'Tempe Iris, Orinimo Store' } },
      { name: 'Express.js, Node.js', usedIn: { en: 'SIC website', id: 'Website SIC' } },
      { name: 'MySQL, schema design', usedIn: { en: 'Tempe Iris, SIC website', id: 'Tempe Iris, website SIC' } },
      { name: 'REST APIs', usedIn: { en: 'SIC website', id: 'Website SIC' } },
      { name: 'Auth, OTP, email', usedIn: { en: 'Orinimo Store, Tempe Iris', id: 'Orinimo Store, Tempe Iris' } },
      { name: 'PDF and Excel reports', usedIn: { en: 'Tempe Iris, Orinimo Store', id: 'Tempe Iris, Orinimo Store' } },
      { name: 'SRS, DFD, ERD', usedIn: { en: 'Tempe Iris', id: 'Tempe Iris' } },
    ],
  },
  {
    name: { en: 'Machine learning and data', id: 'Machine learning dan data' },
    accent: 'gold',
    items: [
      { name: 'Python', usedIn: { en: 'All ML projects', id: 'Semua proyek ML' } },
      { name: 'IndoBERT, NLP', usedIn: { en: 'PsychoLens AI', id: 'PsychoLens AI' } },
      { name: 'CNN (EfficientNet, MobileNet)', usedIn: { en: 'Waste image classification', id: 'Klasifikasi gambar sampah' } },
      { name: 'LSTM', usedIn: { en: 'Gamelan classifier, electricity paper', id: 'Klasifikasi gamelan, paper listrik' } },
      { name: 'KNN, SVM, random forest, AdaBoost', usedIn: { en: 'Gamelan classifier, UMKM prediction', id: 'Klasifikasi gamelan, prediksi UMKM' } },
      { name: 'SARIMA, LightGBM, time series', usedIn: { en: 'Electricity paper, water level forecasting', id: 'Paper listrik, peramalan tinggi air' } },
      { name: 'Data cleaning (MD5, pHash)', usedIn: { en: 'Waste image classification', id: 'Klasifikasi gambar sampah' } },
    ],
  },
  {
    name: { en: 'Front-end and tools', id: 'Front-end dan tools' },
    accent: 'muted',
    items: [
      { name: 'React, Next.js, Tailwind CSS', usedIn: { en: 'This portfolio', id: 'Portofolio ini' } },
      { name: 'Git, GitHub', usedIn: { en: '[ISI: dipakai di proyek mana?]', id: '[ISI: dipakai di proyek mana?]' } },
      { name: 'Docker, CasaOS', usedIn: { en: '[ISI: dipakai di proyek mana?]', id: '[ISI: dipakai di proyek mana?]' } },
      { name: 'Postman', usedIn: { en: '[ISI: dipakai di proyek mana?]', id: '[ISI: dipakai di proyek mana?]' } },
      { name: 'Linux (Ubuntu)', usedIn: { en: '[ISI: dipakai untuk apa?]', id: '[ISI: dipakai untuk apa?]' } },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Interface strings                                                   */
/* ------------------------------------------------------------------ */

export const ui = {
  langToggle: {
    label: { en: 'Language', id: 'Bahasa' },
    en: { short: 'EN', name: 'English' },
    id: { short: 'ID', name: 'Bahasa Indonesia' },
  },
  navLabel: { en: 'Main', id: 'Utama' },
  nav: {
    experience: { en: 'Experience', id: 'Pengalaman' },
    projects: { en: 'Projects', id: 'Proyek' },
    skills: { en: 'Skills', id: 'Skill' },
    contact: { en: 'Contact', id: 'Kontak' },
  },
  emailMe: { en: 'Email me', id: 'Kirim email' },
  downloadCv: { en: 'Download CV', id: 'Unduh CV' },
  whatsappCta: { en: 'Chat on WhatsApp', id: 'Chat lewat WhatsApp' },
  cvFormat: { en: 'PDF', id: 'PDF' },
  card: {
    label: { en: 'Student card for Philip Tomasui', id: 'Kartu mahasiswa Philip Tomasui' },
    focus: { en: 'Focus', id: 'Fokus' },
    focusValue: { en: 'Back-end, ML', id: 'Back-end, ML' },
    base: { en: 'Based in', id: 'Domisili' },
    status: { en: 'Status', id: 'Status' },
    statusValue: { en: 'Open to internship', id: 'Terbuka untuk magang' },
    gpa: { en: 'GPA', id: 'IPK' },
    photoAlt: {
      en: 'Philip Tomasui in a navy Universitas Udayana blazer',
      id: 'Philip Tomasui memakai jas almamater Universitas Udayana berwarna navy',
    },
    footer: { en: 'Student', id: 'Mahasiswa' },
  },
  experienceTitle: { en: 'Experience', id: 'Pengalaman' },
  projectsTitle: { en: 'Projects', id: 'Proyek' },
  filter: {
    label: { en: 'Filter projects', id: 'Saring proyek' },
    all: { en: 'All', id: 'Semua' },
    be: { en: 'Back-end', id: 'Back-end' },
    ml: { en: 'Machine learning', id: 'Machine learning' },
  },
  carousel: { en: 'carousel', id: 'korsel' },
  pauseAuto: { en: 'Pause auto-scroll', id: 'Jeda gulir otomatis' },
  playAuto: { en: 'Play auto-scroll', id: 'Putar gulir otomatis' },
  seeDetails: { en: 'See details', id: 'Lihat detail' },
  skillsTitle: { en: 'Skills', id: 'Skill' },
  skillsSub: { en: 'Each skill is listed with the projects where I actually used it.', id: 'Setiap skill ditulis bersama proyek tempat saya benar-benar memakainya.' },
  usedIn: { en: 'Used in:', id: 'Dipakai di:' },
  contactTitle: { en: 'Hiring a back-end or ML intern? Let’s talk.', id: 'Mencari intern back-end atau ML? Ayo ngobrol.' },
  contactBody: {
    en: 'Email is the fastest way to reach me. Tell me the role and the team, and I’ll reply with anything else you need.',
    id: 'Email adalah cara tercepat. Sebutkan posisi dan timnya, nanti saya balas dengan apa pun yang kamu butuhkan.',
  },
  footer: {
    localTime: { en: 'Local time in Bali:', id: 'Waktu lokal di Bali:' },
    onThisPage: { en: 'On this page', id: 'Di halaman ini' },
    reachMe: { en: 'Reach me', id: 'Hubungi saya' },
    language: { en: 'Language', id: 'Bahasa' },
    backToTop: { en: 'Back to top', id: 'Kembali ke atas' },
    timeZoneLabel: { en: 'WITA', id: 'WITA' },
    built: { en: 'Built with Next.js and Tailwind CSS. Updated December 2026.', id: 'Dibuat dengan Next.js dan Tailwind CSS. Diperbarui Desember 2026.' },
  },
  notFound: {
    title: { en: 'Page not found', id: 'Halaman tidak ditemukan' },
    body: { en: 'This page does not exist, or it has moved.', id: 'Halaman ini tidak ada, atau sudah dipindahkan.' },
    home: { en: 'Back to home', id: 'Kembali ke beranda' },
  },
  error: {
    title: { en: 'Something went wrong', id: 'Terjadi kesalahan' },
    body: { en: 'The page could not be shown.', id: 'Halaman tidak bisa ditampilkan.' },
    retry: { en: 'Try again', id: 'Coba lagi' },
    home: { en: 'Back to home', id: 'Kembali ke beranda' },
  },
  detail: {
    back: { en: 'All projects', id: 'Semua proyek' },
    problem: { en: 'Problem', id: 'Masalah' },
    approach: { en: 'Approach', id: 'Pendekatan' },
    result: { en: 'Result', id: 'Hasil' },
    takeaway: { en: 'Takeaway', id: 'Pelajaran' },
    compare: { en: 'Model comparison', id: 'Perbandingan model' },
    model: { en: 'Model', id: 'Model' },
    stack: { en: 'Stack', id: 'Teknologi' },
    prevProject: { en: 'Previous project', id: 'Proyek sebelumnya' },
    nextProject: { en: 'Next project', id: 'Proyek berikutnya' },
    pagerLabel: { en: 'Other projects', id: 'Proyek lain' },
    noStory: { en: '[ISI: ceritakan proyek ini]', id: '[ISI: ceritakan proyek ini]' },
  },
} satisfies Record<string, unknown>;
