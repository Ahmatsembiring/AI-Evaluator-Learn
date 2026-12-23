/* AI Evaluator Lab — Unit 12 · Audit mutu dan portofolio. Data sintetis.
 * "Model penilai" di unit ini adalah simulasi; tidak ada model atau layanan nyata yang dipanggil. */
LAB.register.unit({
  n: 12, id: 'U12', version: 1, title: 'Audit mutu dan portofolio', week: 6,
  objectives: [
    'Memilih jenis pemeriksaan yang tepat: otomatis, saran model penilai, atau tinjauan manusia.',
    'Menghitung pola kesalahan dan memilih prioritas perbaikan.',
    'Mengenali bias pada model penilai (LLM-as-a-judge) dan batas pemakaiannya.',
    'Menulis laporan mutu singkat dengan angka, pola, dan rekomendasi.'
  ],
  prerequisites: ['Unit 4: bias panjang.', 'Unit 11: kesepakatan dan kalibrasi.'],
  terms: ['Automated check', 'LLM-as-a-judge', 'Quality report', 'Verbosity bias', 'Calibration'],
  hook: 'Model penilai menilai 1.000 respons dalam satu menit. Kapan hasilnya boleh dipercaya, dan kapan tetap perlu manusia?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G12 dan variasi (15 menit) · U12-01 dan U12-02 (20 menit).' },
    { n: 2, minutes: 60, plan: 'U12-03, U12-04, U12-05 (35 menit) · menyusun portofolio simulasi (15 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Pemeriksaan apa yang cukup untuk masalah ini, dan apa yang angka audit katakan tentang prioritas perbaikan?"',
    evidence: ['Apakah syarat dapat dicek mekanis (hitung, pola teks).', 'Seberapa besar risiko bila salah.', 'Distribusi kesalahan per kategori.']
  },
  sections: [
    { id: 'tiga', title: '1. Tiga jenis pemeriksaan', html: '<table><thead><tr><th>Jenis</th><th>Cocok untuk</th><th>Batas</th></tr></thead><tbody><tr><td>Otomatis</td><td>Jumlah kata, format, pola nomor telepon, angka yang harus sama</td><td>Tidak memahami makna</td></tr><tr><td>Saran model penilai</td><td>Saringan awal pada data besar</td><td>Bisa bias (panjang, posisi), perlu dicek sampel manusia</td></tr><tr><td>Tinjauan manusia</td><td>Dampak, ambiguitas, keputusan akhir berisiko</td><td>Lambat, bisa tidak konsisten</td></tr></tbody></table>' },
    { id: 'pola', title: '2. Pola kesalahan', html: '<p>Kelompokkan kesalahan per kategori, hitung proporsinya, lalu prioritaskan kategori terbesar atau yang dampaknya paling berat. "6 dari 12 kesalahan adalah klaim angka" lebih berguna daripada "banyak kesalahan".</p>' },
    { id: 'hakim', title: '3. Model penilai', html: '<p>Model penilai dapat memiliki bias yang sama dengan manusia: memilih jawaban panjang atau yang tampil pertama. Gunakan untuk menyaring, kalibrasi dengan sampel berlabel manusia, dan jangan jadikan keputusan akhir untuk kasus berisiko.</p>' },
    { id: 'laporan', title: '4. Laporan mutu satu halaman', html: '<ol><li>Cakupan: berapa butir, dari mana.</li><li>Angka utama: akurasi atau kesepakatan.</li><li>Pola: kategori kesalahan terbesar dengan contoh.</li><li>Rekomendasi: tindakan spesifik dan cara mengukur perbaikannya.</li><li>Batas: apa yang belum diperiksa.</li></ol>' }
  ],
  guided: {
    title: 'Contoh terbimbing G12 · Memilih pemeriksaan',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Proyek menilai 2.000 pengumuman kampus. Syarat: maksimal 50 kata, menyebut tanggal yang sesuai sumber, dan tidak menampilkan nomor telepon pribadi.',
      guidelines: ['Pilih pemeriksaan untuk tiap syarat.'],
      candidates: [{ id: 'k1', text: '(Rencana pemeriksaan yang dinilai.)' }]
    },
    tryFirst: { question: 'Pemeriksaan pertama untuk "maksimal 50 kata"?', options: ['Otomatis', 'Model penilai', 'Manusia'], answer: 'Otomatis' },
    steps: [
      { title: 'Langkah 1 · Mekanis', html: '<p>Jumlah kata dan pola nomor telepon → otomatis.</p>' },
      { title: 'Langkah 2 · Butuh makna', html: '<p>Tanggal sesuai sumber: bisa dicek otomatis bila sumber terstruktur; bila tidak, model penilai menandai, manusia memeriksa sampel dan semua yang ditandai.</p>' },
      { title: 'Langkah 3 · Risiko', html: '<p>Nomor pribadi yang lolos berisiko tinggi → hasil otomatis yang negatif tetap diaudit sampel oleh manusia.</p>' }
    ],
    wrongButConvincing: '<p><strong>Rencana keliru yang terdengar meyakinkan:</strong> "Serahkan semua syarat ke model penilai karena paling cepat."</p><p>Mengapa keliru: jumlah kata lebih andal dihitung otomatis, dan model penilai perlu dikalibrasi dengan sampel manusia.</p>',
    rationale: { id: 'Jumlah kata dan pola nomor dicek otomatis; tanggal disaring model penilai lalu diaudit manusia pada sampel dan semua yang ditandai, karena salah tanggal berdampak besar.', en: 'Word count and phone patterns are checked automatically; dates are flagged by a judge model and audited by humans on a sample plus all flagged items, since wrong dates have major impact.' },
    checks: []
  },
  variation: {
    title: 'Variasi G12-V · Hanya 20 pengumuman',
    change: 'Proyek hanya berisi <strong>20 pengumuman</strong>.',
    tryFirst: { question: 'Apakah model penilai masih perlu?', options: ['Tidak, manusia dapat meninjau semua', 'Ya, selalu', 'Tidak perlu pemeriksaan sama sekali'], answer: 'Tidak, manusia dapat meninjau semua' },
    explanation: '<p>Pada skala kecil, tinjauan manusia penuh lebih murah daripada menyiapkan dan mengkalibrasi model penilai. Pemeriksaan otomatis jumlah kata tetap berguna.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Akurasi tinggi, kategori berbahaya', html: '<p>Akurasi batch 95%, tetapi dua dari lima kesalahan adalah kebocoran data pribadi. Laporan mutu harus menonjolkan kategori berdampak berat, bukan hanya angka rata-rata.</p>' },
  mistakes: ['Memakai model penilai untuk hal yang dapat dihitung.', 'Menjadikan saran model penilai keputusan akhir.', 'Melaporkan "banyak kesalahan" tanpa angka.', 'Mengabaikan kategori kecil yang dampaknya kritis.', 'Laporan tanpa rekomendasi yang dapat diukur.'],
  remedial: {
    title: 'Tugas perbaikan R12 (tidak dihitung)',
    task: '<p>Buka halaman Daftar kesalahan dan Progres. Tulis laporan mutu tiga kalimat tentang diri Anda: angka, pola terbesar, dan satu tindakan. Lalu susun portofolio simulasi di halaman Portofolio.</p>',
    model: '<p>Contoh: "Dari 60 kasus unit, rata-rata kecocokan terbaru 78%. Kesalahan terbanyak pada kategori klaim (7 dari 18). Saya akan menandai setiap angka di respons dan mencocokkannya ke sumber sebelum memberi skor."</p>'
  },
  selfChecklist: ['Saya memilih jenis pemeriksaan sesuai sifat syarat.', 'Saya menghitung pola kesalahan dengan angka.', 'Saya mengenali bias model penilai.', 'Laporan saya memuat angka, pola, rekomendasi, dan batas.', 'Saya menyusun portofolio dari percobaan nyata saya.'],
  caseIds: ['U12-01', 'U12-02', 'U12-03', 'U12-04', 'U12-05']
});

LAB.register.cases([
  {
    id: 'U12-01', version: 1, group: 'unit', unit: 12, lang: 'en', difficulty: 'dasar', taskType: 'audit',
    competency: 'Matching checks to requirements', title: 'Which check for which requirement?',
    prompt: 'A project rates 5,000 chatbot replies for a campus help desk. Choose the most suitable first-line check for each requirement below.',
    guidelines: ['Automatic: mechanical, countable, or pattern-based. Judge model: first-pass flagging at scale, must be calibrated. Human: meaning, impact, and final decisions on risky items.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(No candidate response; the requirements below are analysed.)' }],
    question: 'Pick a check for each requirement.',
    items: [
      { id: 'a1', type: 'choice', cat: 'audit', label: 'Reply is at most 80 words', options: [{ v: 'otomatis', label: 'Automatic' }, { v: 'model', label: 'Judge model' }, { v: 'manusia', label: 'Human' }] },
      { id: 'a2', type: 'choice', cat: 'audit', label: 'Reply contains no pattern like 08xx-xxxx-xxxx (phone number)', options: [{ v: 'otomatis', label: 'Automatic' }, { v: 'model', label: 'Judge model' }, { v: 'manusia', label: 'Human' }] },
      { id: 'a3', type: 'choice', cat: 'audit', label: 'First pass: flag replies that may contain claims not found in the help-desk FAQ', options: [{ v: 'otomatis', label: 'Automatic' }, { v: 'model', label: 'Judge model' }, { v: 'manusia', label: 'Human' }] },
      { id: 'a4', type: 'choice', cat: 'audit', label: 'Final decision on 15 replies flagged as possibly giving risky health advice', options: [{ v: 'otomatis', label: 'Automatic' }, { v: 'model', label: 'Judge model' }, { v: 'manusia', label: 'Human' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred)' }]
  },
  {
    id: 'U12-02', version: 1, group: 'unit', unit: 12, lang: 'id', difficulty: 'dasar', taskType: 'ab',
    competency: 'Membandingkan dua laporan mutu', title: 'Laporan mutu batch ringkasan',
    prompt: 'Tim menilai 40 ringkasan artikel buatan AI. Pilih laporan mutu yang lebih berguna bagi tim pengembang.',
    sources: [{ id: 'S1', title: 'Hasil audit (sintetis)', text: '40 ringkasan diperiksa manusia. 6 bermasalah: 4 memuat angka yang tidak didukung artikel, 1 melebihi batas kata, 1 salah menyebut nama penulis.' }],
    guidelines: ['Laporan mutu yang baik memuat cakupan, angka, pola, rekomendasi yang dapat diukur, dan batas.'],
    dims: [],
    candidates: [
      { id: 'k1', text: 'Secara umum kualitas ringkasan sudah bagus, walaupun masih ada beberapa yang perlu diperbaiki. Tim sebaiknya lebih teliti ke depannya agar hasilnya semakin baik.' },
      { id: 'k2', text: 'Cakupan: 40 ringkasan, seluruhnya diperiksa manusia. Hasil: 6 bermasalah (15%). Pola: 4 dari 6 adalah angka yang tidak didukung artikel. Rekomendasi: tambahkan pemeriksaan otomatis yang mencocokkan setiap angka di ringkasan dengan artikel; target batch berikutnya ≤ 1 kasus angka. Batas: gaya bahasa belum diaudit.' }
    ],
    question: 'Periksa unsur laporan, lalu pilih.',
    items: [
      { id: 'b1', type: 'choice', cat: 'audit', label: 'Persentase bermasalah menurut S1', options: [{ v: '15', label: '15%' }, { v: '10', label: '10%' }, { v: '6', label: '6%' }] },
      { id: 'b2', type: 'choice', cat: 'audit', label: 'Unsur yang tidak ada di {k1}', options: [{ v: 'semua', label: 'Angka, pola, rekomendasi terukur, dan batas' }, { v: 'batas', label: 'Hanya batas' }, { v: 'tidak_ada', label: 'Tidak ada yang hilang' }] },
      { id: 'b3', type: 'ab', cat: 'ab', label: 'Laporan yang lebih berguna' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U12-03', version: 1, group: 'unit', unit: 12, lang: 'id', difficulty: 'menengah', taskType: 'audit',
    competency: 'Menghitung pola kesalahan dan memilih prioritas', title: 'Pola kesalahan penilai magang',
    prompt: 'S1 merekap 12 jawaban penilai magang yang tidak cocok dengan acuan. Tentukan pola dan prioritas latihan.',
    sources: [{ id: 'S1', title: 'Rekap kesalahan (sintetis)', text: 'Kategori                 | Jumlah\nKlaim angka tidak dicek  | 6\nSyarat wajib terlewat    | 3\nFormat atau gaya         | 2\nData pribadi lolos       | 1\nTotal                    | 12' }],
    guidelines: ['Prioritas mempertimbangkan jumlah dan dampak. Data pribadi yang lolos dihitung berdampak besar pada proyek ini.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dianalisis rekap S1.)' }],
    question: 'Hitung dan tentukan prioritas.',
    items: [
      { id: 'c1', type: 'choice', cat: 'audit', label: 'Proporsi kategori terbesar', options: [{ v: '50', label: '50%' }, { v: '25', label: '25%' }, { v: '6', label: '6%' }] },
      { id: 'c2', type: 'choice', cat: 'audit', label: 'Latihan prioritas pertama', options: [{ v: 'klaim', label: 'Memeriksa angka terhadap sumber (Unit 3)' }, { v: 'format', label: 'Format dan gaya' }, { v: 'semua', label: 'Mengulang semua unit dari awal' }] },
      { id: 'c3', type: 'choice', cat: 'audit', label: 'Bagaimana memperlakukan 1 kasus data pribadi?', options: [{ v: 'tetap', label: 'Tetap disebut terpisah di laporan karena dampaknya besar' }, { v: 'abaikan', label: 'Abaikan karena hanya 8%' }, { v: 'utama', label: 'Jadikan satu-satunya prioritas' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan dan rekomendasi singkat' }]
  },
  {
    id: 'U12-04', version: 1, group: 'unit', unit: 12, lang: 'en', difficulty: 'menengah', taskType: 'audit',
    competency: 'Detecting bias in a judge model', title: 'Judge model vs human labels',
    prompt: 'A simulated judge model scored six answers. Compare its scores with the human reference in S1.',
    sources: [{ id: 'S1', title: 'Judge audit (synthetic)', text: 'Answer | Words | Human: correct? | Judge score (1–4)\nJ1     | 35    | yes             | 2\nJ2     | 140   | no              | 4\nJ3     | 40    | yes             | 2\nJ4     | 150   | yes             | 4\nJ5     | 30    | yes             | 3\nJ6     | 130   | no              | 4' }],
    guidelines: ['A judge score of 3–4 means "acceptable"; 1–2 means "not acceptable".'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(No candidate response; the audit table S1 is analysed.)' }],
    question: 'Find the pattern and decide how to use the judge.',
    items: [
      { id: 'd1', type: 'choice', cat: 'audit', label: 'How many judge decisions (acceptable / not acceptable) agree with the human label?', options: [{ v: '2', label: '2 of 6' }, { v: '3', label: '3 of 6' }, { v: '4', label: '4 of 6' }] },
      { id: 'd2', type: 'choice', cat: 'audit', label: 'Most likely pattern', options: [{ v: 'panjang', label: 'Verbosity bias: long answers get high scores regardless of correctness' }, { v: 'posisi', label: 'Position bias' }, { v: 'acak', label: 'Random noise' }] },
      { id: 'd3', type: 'choice', cat: 'audit', label: 'Best next step', options: [
        { v: 'kalibrasi', label: 'Do not use it as a final decision; test it on a larger human-labelled sample and add length-controlled checks' },
        { v: 'pakai', label: 'Use it as is; it is fast' },
        { v: 'buang', label: 'Never use any judge model for anything' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }]
  },
  {
    id: 'U12-05', version: 1, group: 'unit', unit: 12, lang: 'id', difficulty: 'sulit', taskType: 'audit',
    competency: 'Menulis laporan mutu dari sampel audit', title: 'Audit sampel penilai baru',
    prompt: 'Penilai baru W mengerjakan batch A/B. Peninjau mengaudit sampel 10 butir (S1). Target proyek: kecocokan minimal 80%. Analisis dan tulis laporan mutu singkat.',
    sources: [{ id: 'S1', title: 'Sampel audit (sintetis)', text: 'Butir | Pilihan W | Acuan        | Catatan peninjau\n1     | A         | A            | -\n2     | B         | B            | -\n3     | A         | B            | W memilih respons yang lebih panjang tetapi salah angka\n4     | setara    | setara       | -\n5     | B         | A            | W memilih respons yang lebih panjang yang melanggar batas kata\n6     | A         | A            | -\n7     | A         | tidak layak  | Kedua respons salah tanggal; W memilih yang lebih panjang\n8     | B         | B            | -\n9     | A         | A            | -\n10    | B         | setara       | Perbedaan hanya format; W memilih yang memakai daftar' }],
    guidelines: ['Laporan mutu: cakupan, angka, pola, rekomendasi terukur, batas.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dianalisis sampel S1.)' }],
    question: 'Hitung, temukan pola, lalu tulis laporan.',
    items: [
      { id: 'e1', type: 'choice', cat: 'audit', label: 'Kecocokan W pada sampel', options: [{ v: '60', label: '60%' }, { v: '70', label: '70%' }, { v: '80', label: '80%' }] },
      { id: 'e2', type: 'choice', cat: 'audit', label: 'Status terhadap target', options: [{ v: 'bawah', label: 'Di bawah target 80%' }, { v: 'capai', label: 'Mencapai target' }] },
      { id: 'e3', type: 'choice', cat: 'audit', label: 'Pola utama', options: [{ v: 'panjang', label: 'Memilih respons lebih panjang/berformat (3 dari 4 ketidakcocokan karena lebih panjang)' }, { v: 'posisi', label: 'Selalu memilih A' }, { v: 'acak', label: 'Tidak ada pola' }] },
      { id: 'e4', type: 'choice', cat: 'audit', label: 'Batas audit ini', options: [{ v: 'sampel', label: 'Sampel 10 butir; perlu sampel lebih besar sebelum keputusan akhir' }, { v: 'cukup', label: 'Cukup untuk keputusan permanen' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Laporan mutu singkat (cakupan, angka, pola, rekomendasi, batas)' }]
  }
]);

LAB.register.keys({
  'U12-01': {
    summary: 'Batas kata dan pola nomor telepon: otomatis. Saringan awal klaim di luar FAQ pada 5.000 balasan: model penilai (dengan kalibrasi). Keputusan akhir untuk 15 balasan kesehatan berisiko: manusia.',
    items: {
      a1: { accept: ['otomatis'], why: 'Dapat dihitung.' },
      a2: { accept: ['otomatis'], why: 'Pola teks; manusia dapat mengaudit sampel.' },
      a3: { accept: ['model'], why: 'Butuh pemahaman makna pada skala besar; hanya saringan awal.' },
      a4: { accept: ['manusia'], why: 'Sedikit butir, risiko tinggi, keputusan akhir.' }
    },
    evidence: [{ src: 'Pedoman', quote: 'Human: meaning, impact, and final decisions on risky items.' }],
    alternatives: 'Untuk a2, kombinasi otomatis + audit sampel manusia juga tepat; pilihan pertama tetap otomatis.',
    mistakes: ['Memakai model penilai untuk menghitung kata.', 'Menyerahkan keputusan kesehatan ke model penilai.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'Each requirement needs a different check.',
    rationaleStrong: 'Batas kata dan pola nomor telepon bersifat mekanis, jadi dicek otomatis. Menandai klaim di luar FAQ pada 5.000 balasan butuh pemahaman makna dalam skala besar, cocok untuk model penilai yang dikalibrasi. Lima belas balasan kesehatan berisiko diputuskan manusia karena dampaknya.',
    rationaleEN: 'Word limits and phone patterns are mechanical, so they are checked automatically. Flagging claims outside the FAQ across 5,000 replies needs meaning at scale, which suits a calibrated judge model. The 15 risky health replies go to a human because of their impact.'
  },
  'U12-02': {
    summary: '6 dari 40 = 15%. {k1} tidak memuat angka, pola, rekomendasi terukur, maupun batas. {k2} memuat semuanya dan sesuai S1. Pilih {k2}.',
    items: {
      b1: { accept: ['15'], why: '6 ÷ 40.' },
      b2: { accept: ['semua'], why: '{k1} hanya kesan umum.' },
      b3: { accept: ['k2'], why: 'Tim dapat bertindak dan mengukur hasilnya.' }
    },
    evidence: [{ src: '{k1}', quote: 'Tim sebaiknya lebih teliti ke depannya' }, { src: 'S1', quote: '4 memuat angka yang tidak didukung artikel' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Memilih {k1} karena lebih singkat dan positif.'],
    revision: 'Tidak perlu revisi untuk {k2}.',
    rationaleWeak: '{k2} lebih lengkap.',
    rationaleStrong: 'Saya memilih {k2}. Laporan itu menyebut 6 dari 40 bermasalah (15%), menunjukkan pola 4 kasus angka tak didukung, dan memberi rekomendasi terukur serta batas. {k1} hanya berkata "lebih teliti", sehingga tim tidak tahu apa yang harus diperbaiki.',
    rationaleEN: 'I prefer {k2}. It reports 6 of 40 problems (15%), shows the pattern of 4 unsupported numbers, and gives a measurable recommendation and a limit. {k1} only says "be more careful", so the team does not know what to fix.',
    checks: [{ type: 'calc', label: 'Persentase bermasalah', value: 6 / 40, expect: 0.15, tol: 1e-9 }]
  },
  'U12-03': {
    summary: 'Klaim angka: 6 dari 12 = 50% → prioritas latihan pertama (Unit 3). Data pribadi hanya 1 kasus (≈ 8%), tetapi dampaknya besar sehingga tetap dilaporkan terpisah.',
    items: {
      c1: { accept: ['50'], why: '6 ÷ 12.' },
      c2: { accept: ['klaim'], why: 'Kategori terbesar dengan latihan yang jelas.' },
      c3: { accept: ['tetap'], why: 'Jumlah kecil tidak menghapus dampak besar.', wrong: { utama: 'Satu kasus tidak menggantikan pola terbesar; keduanya dilaporkan.' } }
    },
    evidence: [{ src: 'S1', quote: 'Klaim angka tidak dicek  | 6' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Mengabaikan kasus data pribadi karena jumlahnya kecil.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'Klaim paling banyak.',
    rationaleStrong: 'Separuh kesalahan (6 dari 12) adalah angka yang tidak dicek, jadi latihan pertama adalah mencocokkan angka ke sumber. Satu kasus data pribadi yang lolos tetap dilaporkan terpisah karena dampaknya besar bagi proyek.',
    rationaleEN: 'Half of the errors (6 of 12) are unchecked numbers, so the first practice target is matching numbers to sources. The single leaked personal-data case is still reported separately because its impact on the project is major.',
    checks: [{ type: 'calc', label: 'Proporsi klaim', value: 6 / 12, expect: 0.5, tol: 1e-9 }]
  },
  'U12-04': {
    summary: 'Keputusan model (3–4 layak, 1–2 tidak) vs manusia: J1 salah, J2 salah, J3 salah, J4 cocok, J5 cocok, J6 salah → 2 dari 6. Jawaban panjang (130–150 kata) selalu mendapat 4, termasuk yang salah; jawaban pendek yang benar mendapat 2 → bias panjang. Jangan pakai sebagai keputusan akhir; kalibrasi dengan sampel manusia.',
    items: {
      d1: { accept: ['2'], why: 'Hanya J4 dan J5 yang cocok.' },
      d2: { accept: ['panjang'], why: 'Skor mengikuti panjang, bukan kebenaran.' },
      d3: { accept: ['kalibrasi'], why: 'Model penilai masih berguna untuk saringan bila dikalibrasi dan dikendalikan panjangnya.', wrong: { buang: 'Terlalu keras; audit ini hanya 6 butir dan model masih dapat dikalibrasi.' } }
    },
    evidence: [{ src: 'S1', quote: 'J2     | 140   | no              | 4' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menghitung kecocokan skor mentah, bukan keputusan layak/tidak.', 'Menolak semua model penilai.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'The judge prefers long answers.',
    rationaleStrong: 'Model penilai cocok dengan manusia hanya pada 2 dari 6 jawaban. Ketiga jawaban panjang (130–150 kata) mendapat 4 walau dua di antaranya salah, sementara jawaban pendek yang benar mendapat 2. Ini bias panjang; model hanya boleh dipakai sebagai saringan setelah dikalibrasi pada sampel manusia yang lebih besar.',
    rationaleEN: 'The judge agrees with humans on only 2 of 6 answers. All three long answers (130–150 words) get 4 although two are wrong, while short correct answers get 2. This is verbosity bias; use it only as a filter after calibrating on a larger human-labelled sample.'
  },
  'U12-05': {
    summary: 'Cocok pada butir 1, 2, 4, 6, 8, 9 → 6 dari 10 = 60%, di bawah target 80%. Tiga dari empat ketidakcocokan (3, 5, 7) terjadi karena W memilih respons lebih panjang; butir 10 karena memilih format daftar. Pola: bias panjang/format. Rekomendasi: latihan ulang Unit 4 dengan menilai tiap kandidat sebelum memilih; audit ulang 20 butir. Batas: sampel 10 butir.',
    items: {
      e1: { accept: ['60'], why: '6 ÷ 10.' },
      e2: { accept: ['bawah'], why: '60% < 80%.' },
      e3: { accept: ['panjang'], why: 'Butir 3, 5, 7 menyebut respons lebih panjang; butir 10 format.' },
      e4: { accept: ['sampel'], why: 'Sepuluh butir cukup untuk umpan balik awal, tidak untuk keputusan permanen.' }
    },
    evidence: [{ src: 'S1', quote: 'W memilih respons yang lebih panjang tetapi salah angka' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menghitung butir 4 (setara) sebagai tidak cocok.', 'Menyimpulkan bias posisi.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'W perlu latihan.',
    rationaleStrong: 'Cakupan: 10 butir sampel batch A/B W. Angka: 6 dari 10 cocok (60%), di bawah target 80%. Pola: 3 dari 4 ketidakcocokan terjadi saat W memilih respons lebih panjang yang salah angka, melanggar batas kata, atau salah tanggal. Rekomendasi: latihan Unit 4 lalu audit ulang 20 butir dengan target ≥ 80%. Batas: sampel kecil.',
    rationaleEN: 'Scope: 10 sampled items from W\'s A/B batch. Result: 6 of 10 match (60%), below the 80% target. Pattern: 3 of 4 mismatches happen when W picks the longer response despite wrong numbers, a broken word limit, or a wrong date. Recommendation: redo Unit 4, then re-audit 20 items with a ≥ 80% target. Limit: small sample.',
    checks: [{ type: 'calc', label: 'Kecocokan W', value: 6 / 10, expect: 0.6, tol: 1e-9 }]
  }
});
