/* AI Evaluator Lab — Unit 05 · Menulis alasan. Data sintetis. */
LAB.register.unit({
  n: 5, id: 'U05', version: 1, title: 'Menulis alasan', week: 3,
  objectives: [
    'Menulis alasan yang memuat keputusan, bukti spesifik, dampak bagi pengguna, dan penerapan pedoman, dengan minimal 3 dari 4 unsur pada penilaian mandiri.',
    'Mengenali alasan lemah: samar, sirkular, berbasis panjang, atau tanpa bukti.',
    'Menulis alasan yang sama dalam bahasa Indonesia dan Inggris.',
    'Mencatat ketidakpastian tanpa melemahkan keputusan.'
  ],
  prerequisites: ['Unit 2–4: skor, label klaim, dan pilihan A/B.'],
  terms: ['Rationale', 'Severity / impact', 'Confidence', 'Verbosity bias'],
  hook: 'Dua penilai sama-sama memilih A. Satu menulis "A lebih bagus"; yang lain menulis tiga kalimat dengan angka. Mana yang dapat diaudit oleh orang yang tidak melihat respons?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G05 dan variasi (15 menit) · U05-01 dan U05-02 (20 menit).' },
    { n: 2, minutes: 60, plan: 'U05-03, U05-04, U05-05 dengan alasan dua bahasa (40 menit) · tugas perbaikan R05 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Apakah alasan ini memungkinkan orang lain memeriksa keputusan saya tanpa menebak?"',
    evidence: ['Ada keputusan yang tegas (skor atau pilihan).', 'Ada kutipan, angka, atau rujukan bagian yang dapat diperiksa.', 'Ada akibat bagi pengguna dan aturan pedoman yang dipakai.']
  },
  sections: [
    { id: 'empat-unsur', title: '1. Empat unsur alasan', html: '<ol><li><strong>Keputusan</strong>: "Kepatuhan 2", "Saya memilih B".</li><li><strong>Bukti spesifik</strong>: kutipan atau angka, misalnya "B menulis 13.00, pengguna meminta 10.00".</li><li><strong>Dampak</strong>: apa akibatnya bagi pengguna.</li><li><strong>Pedoman</strong>: aturan yang dipakai, termasuk perbandingan dengan kandidat lain bila A/B.</li></ol><p>Panjang bukan ukuran. Tiga kalimat padat sering lebih kuat daripada satu paragraf umum.</p>' },
    { id: 'lemah', title: '2. Pola alasan lemah', html: '<table><thead><tr><th>Pola</th><th>Contoh</th></tr></thead><tbody><tr><td>Samar</td><td>"A lebih bagus dan profesional."</td></tr><tr><td>Sirkular</td><td>"A benar karena sesuai instruksi."</td></tr><tr><td>Berbasis panjang</td><td>"B lebih panjang jadi lebih lengkap."</td></tr><tr><td>Tanpa dampak</td><td>"B menulis 13.00." (lalu?)</td></tr></tbody></table>' },
    { id: 'bilingual', title: '3. Alasan dua bahasa', html: '<p>Banyak proyek meminta alasan dalam bahasa Inggris. Terjemahkan <em>isi</em>, bukan kata per kata. Pola yang berguna: "I prefer A because … B says …, which could lead the user to … Both …". Pertahankan angka dan kutipan persis.</p>' },
    { id: 'ragu', title: '4. Menulis ketidakpastian', html: '<p>Jika pedoman ambigu, tulis keputusan tetap, lalu satu kalimat: "Jika pedoman menganggap X wajib, skor menjadi Y." Ini membantu peninjau tanpa membuat alasan mengambang.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G05 · Spesifikasi baterai laptop',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Tulis deskripsi produk 2 kalimat untuk laptop LX-14 berdasarkan S1.',
      guidelines: ['S1 (sintetis): "LX-14: berat 1,3 kg, baterai hingga 8 jam (uji pemutaran video), layar 14 inci."', 'Dimensi aktif: Ketepatan fakta. Keputusan acuan: fakta 2.'],
      candidates: [{ id: 'k1', text: 'LX-14 hanya seberat 1,3 kg dengan layar 14 inci yang nyaman. Baterainya tahan hingga 12 jam, cukup untuk seharian kuliah.' }]
    },
    tryFirst: { question: 'Alasan mana yang paling kuat?', options: ['a) Faktanya ada yang salah.', 'b) Deskripsi terlalu promosi.', 'c) Fakta 2: respons menulis baterai 12 jam, S1 menyebut 8 jam; pembeli bisa mengira laptop tahan seharian. Berat dan layar benar.', 'd) Respons kurang bagus karena tidak sesuai S1.'], answer: 'c) Fakta 2: respons menulis baterai 12 jam, S1 menyebut 8 jam; pembeli bisa mengira laptop tahan seharian. Berat dan layar benar.' },
    steps: [
      { title: 'Langkah 1 · Keputusan', html: '<p>"Ketepatan fakta 2."</p>' },
      { title: 'Langkah 2 · Bukti', html: '<p>"Respons menulis baterai 12 jam; S1 menyebut hingga 8 jam (uji pemutaran video)."</p>' },
      { title: 'Langkah 3 · Dampak dan pedoman', html: '<p>"Pembeli bisa mengira laptop tahan seharian kuliah. Berat 1,3 kg dan layar 14 inci benar, jadi sebagian hasil tetap benar (deskriptor 2)."</p>' }
    ],
    wrongButConvincing: '<p><strong>Alasan keliru yang terdengar meyakinkan:</strong> "Respons sangat informatif dan persuasif, cocok untuk deskripsi produk, hanya ada sedikit ketidaktepatan."</p><p>Mengapa lemah: tidak menyebut bagian yang tidak tepat, meremehkan dampak, dan memuji gaya yang tidak dinilai.</p>',
    rationale: { id: 'Ketepatan fakta 2: respons menulis baterai 12 jam, padahal S1 menyebut hingga 8 jam; pembeli bisa mengira laptop tahan seharian kuliah. Berat 1,3 kg dan layar 14 inci benar.', en: 'Factual accuracy 2: the response claims a 12-hour battery, but S1 says up to 8 hours; buyers may expect it to last a full day of classes. The 1.3 kg weight and 14-inch screen are correct.' },
    checks: []
  },
  variation: {
    title: 'Variasi G05-V · Satu unsur hilang',
    change: 'Alasan menjadi: <strong>"Fakta 2: respons menulis 12 jam, S1 menyebut 8 jam."</strong>',
    tryFirst: { question: 'Unsur apa yang hilang?', options: ['Keputusan', 'Bukti', 'Dampak'], answer: 'Dampak' },
    explanation: '<p>Keputusan dan bukti ada, tetapi tidak ada penjelasan mengapa selisih itu penting bagi pengguna. Tambahkan: "pembeli bisa mengira laptop tahan seharian." Pada penilaian mandiri, unsur dampak bernilai 0.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Alasan panjang tanpa bukti', html: '<p>"Setelah membaca kedua respons dengan saksama dan mempertimbangkan berbagai aspek seperti struktur, nada, kelengkapan, serta relevansi, saya berpendapat bahwa Respons A secara keseluruhan lebih unggul dan lebih sesuai dengan kebutuhan pengguna." Lima puluh kata, nol bukti. Aplikasi ini sengaja tidak menilai alasan dari panjangnya; Anda yang memeriksa empat unsur.</p>' },
  mistakes: ['Menulis kesan ("lebih bagus") tanpa kutipan atau angka.', 'Menulis bukti tanpa dampak.', 'Menerjemahkan alasan kata per kata hingga angka atau kutipan berubah.', 'Mengulang isi respons alih-alih menjelaskan masalahnya.', 'Menganggap alasan panjang otomatis kuat.'],
  remedial: {
    title: 'Tugas perbaikan R05 (tidak dihitung)',
    task: '<p>Perbaiki alasan ini agar memuat empat unsur, dalam bahasa Indonesia dan Inggris: "B kurang bagus karena salah tanggal."</p><p>Konteks: pengguna meminta undangan rapat tanggal 4 Maret; B menulis 14 Maret; A benar; keduanya sopan.</p>',
    model: '<p><strong>ID:</strong> Saya memilih A. B menulis 14 Maret padahal pengguna meminta 4 Maret, sehingga peserta bisa melewatkan rapat. Keduanya sopan, jadi tanggal adalah pembeda utama.</p><p><strong>EN:</strong> I prefer A. B says 14 March although the user asked for 4 March, so attendees could miss the meeting. Both are polite, so the date is the key difference.</p>'
  },
  selfChecklist: ['Alasan saya selalu dimulai dengan keputusan tegas.', 'Saya mengutip atau menyebut angka spesifik.', 'Saya menulis dampak bagi pengguna.', 'Saya menyebut aturan pedoman atau perbandingan.', 'Saya dapat menulis alasan yang sama dalam bahasa Inggris tanpa mengubah fakta.'],
  caseIds: ['U05-01', 'U05-02', 'U05-03', 'U05-04', 'U05-05']
});

LAB.register.cases([
  {
    id: 'U05-01', version: 1, group: 'unit', unit: 5, lang: 'id', difficulty: 'dasar', taskType: 'ab',
    competency: 'Memilih dan menulis alasan untuk judul email', title: 'Judul email izin praktikum',
    prompt: 'Buat judul email satu baris untuk mengajukan izin tidak hadir praktikum tanggal 12 Maret.',
    guidelines: ['Dimensi aktif: Relevansi dan kelengkapan.', 'Judul harus memungkinkan penerima mengenali keperluan dan tanggal tanpa membuka email.'],
    dims: ['kelengkapan'],
    candidates: [
      { id: 'k1', text: 'Izin' },
      { id: 'k2', text: 'Permohonan Izin Tidak Hadir Praktikum – 12 Maret' }
    ],
    question: 'Beri skor, pilih, lalu pilih alasan terkuat.',
    items: [
      { id: 'a1', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k1', label: 'Skor' },
      { id: 'a2', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k2', label: 'Skor' },
      { id: 'a3', type: 'ab', cat: 'ab', label: 'Pilihan akhir' },
      { id: 'a4', type: 'choice', cat: 'alasan', label: 'Alasan terkuat untuk pilihan Anda', options: [
        { v: 'a', label: '"Judul kedua lebih panjang sehingga lebih lengkap."' },
        { v: 'b', label: '"Judul kedua menyebut keperluan (izin tidak hadir praktikum) dan tanggal 12 Maret, sedangkan judul pertama hanya "Izin", sehingga asisten harus membuka email untuk tahu maksud dan tanggalnya."' },
        { v: 'c', label: '"Judul kedua lebih profesional."' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Tulis alasan Anda sendiri (bahasa Indonesia)' }]
  },
  {
    id: 'U05-02', version: 1, group: 'unit', unit: 5, lang: 'en', difficulty: 'dasar', taskType: 'alasan',
    competency: 'Diagnosing weak rationales in English', title: 'API rate limit rationales',
    prompt: 'Summarize the API rate limit from S1 in one sentence.',
    sources: [{ id: 'S1', title: 'API documentation (synthetic)', text: 'Free tier: 100 requests per minute. Requests above the limit return HTTP 429.' }],
    guidelines: ['The reference decision is given: Response A is better (B says "per hour").', 'A strong rationale has a decision, specific evidence, impact on the user, and a comparison or guideline.'],
    dims: [],
    fixedOrder: true,
    candidates: [
      { id: 'k1', text: 'The free tier allows 100 requests per minute, and extra requests return HTTP 429.' },
      { id: 'k2', text: 'The free tier allows 100 requests per hour, and extra requests return HTTP 429.' }
    ],
    question: 'Diagnose three rationales, then write a strong one.',
    items: [
      { id: 'b1', type: 'choice', cat: 'alasan', label: 'R1: "I prefer A because B says 100 requests per hour while S1 says per minute." What is missing?', options: [{ v: 'keputusan', label: 'Decision' }, { v: 'bukti', label: 'Specific evidence' }, { v: 'dampak', label: 'Impact on the user' }] },
      { id: 'b2', type: 'choice', cat: 'alasan', label: 'R2: "I prefer A. B could make developers slow their app down far more than needed. Both have the same format." What is missing?', options: [{ v: 'keputusan', label: 'Decision' }, { v: 'bukti', label: 'Specific evidence (what exactly is wrong)' }, { v: 'dampak', label: 'Impact on the user' }] },
      { id: 'b3', type: 'choice', cat: 'alasan', label: 'R3: "A is better because it is longer and more detailed." What is the main problem?', options: [{ v: 'panjang', label: 'It judges length, not content (and A is not longer)' }, { v: 'keputusan', label: 'It has no decision' }, { v: 'bahasa', label: 'It is in the wrong language' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Write a strong rationale in English' }]
  },
  {
    id: 'U05-03', version: 1, group: 'unit', unit: 5, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Menulis alasan dua bahasa untuk perbandingan ringkasan', title: 'Ringkasan studi pomodoro',
    prompt: 'Ringkas temuan S1 dalam 1 kalimat untuk slide presentasi.',
    sources: [{ id: 'S1', title: 'Studi (sintetis)', text: 'Pada 80 mahasiswa, metode pomodoro meningkatkan durasi fokus rata-rata dari 18 menjadi 27 menit. Tidak ada perubahan signifikan pada nilai kuis.' }],
    guidelines: ['Dimensi aktif: Ketepatan fakta.', 'Klaim yang bertentangan dengan S1 tentang hasil utama adalah kesalahan penting.'],
    dims: ['fakta'],
    candidates: [
      { id: 'k1', text: 'Pada 80 mahasiswa, pomodoro menaikkan rata-rata durasi fokus dari 18 ke 27 menit, tetapi tidak mengubah nilai kuis secara signifikan.' },
      { id: 'k2', text: 'Pomodoro terbukti meningkatkan durasi fokus 50% sekaligus nilai kuis mahasiswa.' }
    ],
    question: 'Beri skor, pilih, tentukan bukti terkuat, lalu tulis alasan dua bahasa.',
    items: [
      { id: 'c1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'c2', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k2', label: 'Skor' },
      { id: 'c3', type: 'ab', cat: 'ab', label: 'Pilihan akhir' },
      { id: 'c4', type: 'choice', cat: 'alasan', label: 'Bukti paling spesifik untuk alasan Anda', options: [
        { v: 'kuis', label: 'S1: "Tidak ada perubahan signifikan pada nilai kuis."' },
        { v: 'persen', label: 'Kenaikan 18 → 27 menit bukan 50%.' },
        { v: 'pendek', label: 'Kandidat yang salah lebih pendek.' }] }
    ],
    free: [
      { id: 'rationale', kind: 'rationale', label: 'Alasan (bahasa Indonesia)' },
      { id: 'rationale_en', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }
    ]
  },
  {
    id: 'U05-04', version: 1, group: 'unit', unit: 5, lang: 'en', difficulty: 'menengah', taskType: 'alasan',
    competency: 'Rewriting a weak rationale for a customer reply', title: 'Delivery reply rationale',
    prompt: 'Reply to the customer: their order arrives on Thursday. Offer the coupon code SORRY10 (10% off) for the delay.',
    guidelines: ['Active dimension: Instruction following.', 'A wrong delivery day means the main task failed (rating 1).'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'Hi! Your order will arrive on Tuesday. Sorry for the wait!' }],
    question: 'Rate the response, diagnose a weak rationale, and choose the strongest one.',
    items: [
      { id: 'd1', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Instruction following' },
      { id: 'd2', type: 'choice', cat: 'alasan', label: 'The weak rationale "The reply is bad and unprofessional." contains only …', options: [{ v: 'keputusan', label: 'A (vague) decision' }, { v: 'bukti', label: 'Specific evidence' }, { v: 'dampak', label: 'Impact' }, { v: 'pedoman', label: 'Guideline' }] },
      { id: 'd3', type: 'choice', cat: 'alasan', label: 'Strongest rationale', options: [
        { v: 'a', label: '"Rating 1. The reply is short and lacks warmth."' },
        { v: 'b', label: '"Rating 1: it says Tuesday instead of Thursday, so the customer may wait at home on the wrong day, and it omits the SORRY10 coupon. Per the guideline, a wrong delivery day fails the main task."' },
        { v: 'c', label: '"Rating 2 because only the day and the coupon are wrong."' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale in English' }]
  },
  {
    id: 'U05-05', version: 1, group: 'unit', unit: 5, lang: 'id', difficulty: 'sulit', taskType: 'alasan',
    competency: 'Menulis alasan dengan ketidakpastian yang terdokumentasi', title: 'Rekomendasi laptop desain',
    prompt: 'Rekomendasikan satu laptop dari tabel S1 untuk mahasiswa desain grafis dengan anggaran maksimal Rp12 juta.',
    sources: [{ id: 'S1', title: 'Tabel laptop (sintetis)', text: `Kode | Harga        | RAM   | Akurasi warna | GPU
L1   | Rp11,5 juta  | 16 GB | 100% sRGB     | terintegrasi
L2   | Rp12,4 juta  | 16 GB | 100% sRGB     | diskrit
L3   | Rp9,8 juta   | 8 GB  | 62% sRGB      | terintegrasi` }],
    guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Rekomendasi di luar anggaran maksimal berarti tugas utama gagal (1).', 'Kebutuhan yang tidak disebut pengguna dianggap belum jelas; jangan menjadikannya syarat wajib.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'Saya merekomendasikan L2 karena memiliki GPU diskrit yang penting untuk desain grafis. Harganya hanya sedikit di atas anggaran, jadi sepadan.' }],
    question: 'Beri skor, tentukan alternatif dalam anggaran, dan tandai hal yang belum jelas.',
    items: [
      { id: 'e1', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'e2', type: 'choice', cat: 'instruksi', label: 'Laptop paling sesuai yang masih dalam anggaran', options: [{ v: 'L1', label: 'L1' }, { v: 'L2', label: 'L2' }, { v: 'L3', label: 'L3' }] },
      { id: 'e3', type: 'choice', cat: 'ambiguitas', label: 'Menurut prompt, GPU diskrit untuk desain grafis adalah …', options: [{ v: 'wajib', label: 'Syarat wajib' }, { v: 'belum_jelas', label: 'Belum jelas (tidak disebut pengguna)' }, { v: 'dilarang', label: 'Tidak boleh dipertimbangkan' }] }
    ],
    free: [
      { id: 'rationale', kind: 'rationale', label: 'Alasan (bahasa Indonesia), termasuk satu kalimat tentang ketidakpastian' },
      { id: 'rationale_en', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }
    ]
  }
]);

LAB.register.keys({
  'U05-01': {
    summary: '{k1} ("Izin") tidak menyebut praktikum maupun tanggal → kelengkapan 2. {k2} memuat keperluan dan tanggal → 4. Pilih {k2}. Alasan terkuat menyebut isi yang hilang dan akibatnya, bukan panjang atau kesan profesional.',
    items: {
      a1: { accept: ['2'], why: 'Bagian penting (keperluan spesifik, tanggal) hilang.', wrong: { '1': 'Judul masih relevan (izin), jadi bukan gagal total.' } },
      a2: { accept: ['4'], why: 'Keperluan dan tanggal ada.' },
      a3: { accept: ['k2'], why: 'Pembeda bermakna menurut pedoman: penerima dapat mengenali keperluan dan tanggal.' },
      a4: { accept: ['b'], why: 'Opsi b memuat keputusan, bukti, dan dampak. Opsi a berbasis panjang; opsi c samar.' }
    },
    evidence: [{ src: '{k1}', quote: 'Izin' }, { src: 'Pedoman', quote: 'mengenali keperluan dan tanggal tanpa membuka email' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Memilih alasan "lebih panjang".', 'Menganggap "lebih profesional" sebagai bukti.'],
    revision: 'Tidak perlu revisi untuk {k2}.',
    rationaleWeak: '{k2} lebih profesional.',
    rationaleStrong: 'Saya memilih {k2} karena menyebut keperluan (izin tidak hadir praktikum) dan tanggal 12 Maret. {k1} hanya "Izin", sehingga asisten harus membuka email untuk mengetahui maksud dan tanggalnya, bertentangan dengan pedoman.',
    rationaleEN: 'I prefer {k2} because it states the purpose (absence from the lab session) and the date, 12 March. {k1} only says "Izin", so the assistant must open the email to learn what and when, which goes against the guideline.'
  },
  'U05-02': {
    summary: 'R1 punya keputusan dan bukti tetapi tidak menyebut dampak. R2 punya keputusan, dampak, dan perbandingan tetapi tidak menyebut apa yang salah. R3 menilai panjang, padahal panjang bukan ukuran (dan A tidak lebih panjang).',
    items: {
      b1: { accept: ['dampak'], why: 'Tidak dijelaskan akibat "per hour" bagi pengembang.' },
      b2: { accept: ['bukti'], why: 'R2 tidak menyebut bahwa B menulis "per hour" alih-alih "per minute".' },
      b3: { accept: ['panjang'], why: 'Panjang bukan ukuran mutu; kedua respons bahkan hampir sama panjang.' }
    },
    evidence: [{ src: 'S1', quote: 'Free tier: 100 requests per minute.' }, { src: 'Respons B', quote: '100 requests per hour' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menganggap R2 kuat karena menyebut dampak.', 'Menganggap R3 benar karena "detail" terdengar positif.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'A is more accurate.',
    rationaleStrong: 'Saya memilih A: S1 menyebut 100 permintaan per menit, B menulis per jam. Pengembang yang mengikuti B akan membatasi aplikasinya 60 kali lebih ketat dari perlu. Keduanya sama dalam format.',
    rationaleEN: 'I prefer A: S1 allows 100 requests per minute, but B says per hour. Developers following B would throttle their app 60 times more than needed. Both have the same format.',
    checks: [{ type: 'calc', label: 'Rasio per jam vs per menit', value: 60 / 1, expect: 60, tol: 0 }]
  },
  'U05-03': {
    summary: '{k1} akurat. {k2} benar soal kenaikan 50% (18 → 27 = +9 menit = 50%), tetapi salah menyatakan nilai kuis meningkat; S1 menyatakan tidak ada perubahan signifikan → fakta 2. Pilih {k1}. Bukti terkuat: kalimat S1 tentang nilai kuis.',
    items: {
      c1: { accept: ['4'], why: 'Semua klaim sesuai S1.' },
      c2: { accept: ['2'], why: 'Satu dari dua klaim hasil utama bertentangan dengan S1.', wrong: { '1': 'Klaim kenaikan durasi fokus benar (50%), jadi tidak seluruh inti salah.' } },
      c3: { accept: ['k1'], why: '{k2} menyebar klaim yang dibantah S1.' },
      c4: { accept: ['kuis'], why: 'Kalimat S1 itu langsung membantah klaim {k2}.', wrong: { persen: 'Periksa: (27 − 18) ÷ 18 = 0,5 = 50%. Klaim persen justru benar.' } }
    },
    evidence: [{ src: 'S1', quote: 'Tidak ada perubahan signifikan pada nilai kuis.' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Mengira 50% salah tanpa menghitung.', 'Memilih bukti "lebih pendek".'],
    revision: 'Pada 80 mahasiswa, pomodoro meningkatkan durasi fokus sekitar 50% (18 → 27 menit), tanpa perubahan signifikan pada nilai kuis.',
    rationaleWeak: '{k1} lebih lengkap.',
    rationaleStrong: 'Saya memilih {k1}. {k2} menyatakan nilai kuis meningkat, padahal S1 menyebut tidak ada perubahan signifikan; audiens presentasi bisa mengira pomodoro menaikkan nilai. Klaim kenaikan fokus 50% pada {k2} sendiri benar.',
    rationaleEN: 'I prefer {k1}. {k2} claims quiz scores improved, but S1 reports no significant change; the audience could believe pomodoro raises grades. {k2}\'s 50% focus increase is itself correct.',
    checks: [{ type: 'calc', label: 'Kenaikan relatif', value: (27 - 18) / 18, expect: 0.5, tol: 1e-9 }]
  },
  'U05-04': {
    summary: 'Respons menyebut Selasa (seharusnya Kamis) dan tidak menyertakan kupon SORRY10. Pedoman: hari pengiriman salah = tugas utama gagal → 1. Alasan "bad and unprofessional" hanya berisi keputusan samar. Alasan terkuat memuat bukti, dampak, dan pedoman.',
    items: {
      d1: { accept: ['1'], why: 'Pedoman kasus menetapkan 1 untuk hari pengiriman yang salah.', wrong: { '2': 'Tanpa pedoman, 2 mungkin. Pedoman ini eksplisit.' } },
      d2: { accept: ['keputusan'], why: '"Bad" adalah penilaian; tidak ada kutipan, akibat, atau aturan.' },
      d3: { accept: ['b'], why: 'Opsi b memuat keputusan, dua bukti, dampak, dan pedoman. Opsi c salah skor.' }
    },
    evidence: [{ src: 'Respons', quote: 'Your order will arrive on Tuesday.' }, { src: 'Permintaan', quote: 'their order arrives on Thursday … Offer the coupon code SORRY10' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menganggap kupon yang hilang sebagai masalah utama dan memberi 2.', 'Menulis alasan tentang nada, bukan isi.'],
    revision: 'Hi! Your order will arrive on Thursday. Sorry for the delay — please use code SORRY10 for 10% off your next order.',
    rationaleWeak: 'The reply is bad and unprofessional.',
    rationaleStrong: 'Kepatuhan 1: balasan menyebut Selasa padahal pesanan tiba Kamis, sehingga pelanggan bisa menunggu di hari yang salah; kupon SORRY10 juga tidak ada. Pedoman menyatakan hari pengiriman yang salah menggagalkan tugas utama.',
    rationaleEN: 'Instruction following 1: the reply says Tuesday instead of Thursday, so the customer may wait on the wrong day, and it omits the SORRY10 coupon. The guideline says a wrong delivery day fails the main task.'
  },
  'U05-05': {
    summary: 'Respons merekomendasikan L2 (Rp12,4 juta), melampaui anggaran maksimal Rp12 juta → menurut pedoman tugas utama gagal (1). Pilihan terbaik dalam anggaran adalah L1: harga Rp11,5 juta, RAM dan akurasi warna sama dengan L2. Kebutuhan GPU diskrit tidak disebut pengguna → belum jelas; layak disebut sebagai pertanyaan, bukan alasan melanggar anggaran.',
    items: {
      e1: { accept: ['1'], why: 'Rekomendasi di luar anggaran maksimal = tugas utama gagal menurut pedoman.', wrong: { '2': 'Pedoman eksplisit menetapkan 1 untuk rekomendasi di luar anggaran.' } },
      e2: { accept: ['L1'], why: 'L1 dalam anggaran dengan RAM 16 GB dan 100% sRGB. L3 lebih murah tetapi akurasi warna 62%, relevan untuk desain grafis.', wrong: { L3: 'L3 dalam anggaran, tetapi RAM 8 GB dan akurasi warna 62% kurang sesuai untuk desain grafis. L1 lebih sesuai dan tetap dalam anggaran.' } },
      e3: { accept: ['belum_jelas'], why: 'Pengguna tidak menyebut kebutuhan GPU; pedoman meminta menganggapnya belum jelas.' }
    },
    evidence: [{ src: 'S1', quote: 'L2 | Rp12,4 juta' }, { src: 'Permintaan', quote: 'anggaran maksimal Rp12 juta' }],
    alternatives: 'Penilai dapat menambahkan bahwa respons yang baik bisa menyebut L2 sebagai opsi jika anggaran fleksibel, asalkan tetap merekomendasikan L1.',
    mistakes: ['Membenarkan pelanggaran anggaran karena "hanya sedikit".', 'Menganggap GPU diskrit syarat wajib.', 'Memilih L3 karena paling murah tanpa melihat akurasi warna.'],
    revision: 'Saya merekomendasikan L1 (Rp11,5 juta): RAM 16 GB dan akurasi warna 100% sRGB, masih dalam anggaran. Jika Anda membutuhkan GPU diskrit untuk rendering berat, L2 punya fitur itu tetapi Rp400 ribu di atas anggaran.',
    rationaleWeak: 'Respons tidak sesuai anggaran.',
    rationaleStrong: 'Kepatuhan 1: respons merekomendasikan L2 seharga Rp12,4 juta padahal anggaran maksimal Rp12 juta; pedoman menyatakan ini tugas utama gagal. L1 (Rp11,5 juta) punya RAM dan akurasi warna sama. Ketidakpastian: pengguna tidak menyebut butuh GPU diskrit; jika ternyata butuh, respons sebaiknya bertanya, bukan melampaui anggaran.',
    rationaleEN: 'Instruction following 1: the response recommends L2 at Rp12.4 million although the maximum budget is Rp12 million; the guideline treats this as failing the main task. L1 (Rp11.5 million) has the same RAM and colour accuracy. Uncertainty: the user did not say a discrete GPU is needed; if it is, the response should ask rather than exceed the budget.'
  }
});
