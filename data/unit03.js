/* AI Evaluator Lab — Unit 03 · Memeriksa klaim. Data sintetis. */
LAB.register.unit({
  n: 3, id: 'U03', version: 1, title: 'Memeriksa klaim', week: 2,
  objectives: [
    'Memecah respons menjadi klaim atomik dan memberi label didukung, bertentangan, atau bukti belum cukup dengan kecocokan minimal 80%.',
    'Mencocokkan angka, satuan, waktu, dan cakupan dengan sumber, termasuk klaim turunan yang dapat dihitung.',
    'Membedakan "tidak disebut sumber" dari "dibantah sumber".',
    'Menulis koreksi yang hanya memakai informasi sumber.'
  ],
  prerequisites: ['Unit 2: skor per dimensi.'],
  terms: ['Atomic claim', 'Supported / contradicted / insufficient evidence', 'Groundedness', 'Scope', 'Derived claim', 'Hallucination'],
  hook: 'Sumber tidak menyebut kecepatan model, tetapi respons berkata "Model A juga lebih cepat". Salah, atau belum terbukti?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G03 dan variasi (15 menit) · U03-01 dan U03-02 (20 menit).' },
    { n: 2, minutes: 55, plan: 'U03-03, U03-04, U03-05 (35 menit) · tugas perbaikan R03 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Apakah sumber mendukung, membantah, atau diam terhadap klaim ini?"',
    evidence: ['Kalimat atau baris sumber yang menyatakan hal yang sama (termasuk angka, satuan, waktu, cakupan).', 'Perhitungan yang dapat Anda lakukan dari data sumber.', 'Pernyataan eksplisit sumber bahwa sesuatu tidak diukur atau berbeda.']
  },
  sections: [
    { id: 'atomik', title: '1. Klaim atomik', html: '<p>Kalimat "Recall A 90% dan A lebih cepat" berisi dua klaim. Pecah respons menjadi <em>atomic claims</em> (klaim atomik) — pernyataan terkecil yang dapat diperiksa sendiri. Satu klaim salah tidak membuat klaim lain di kalimat yang sama ikut salah.</p>' },
    { id: 'label', title: '2. Tiga label', html: '<table><thead><tr><th>Label</th><th>Kapan</th></tr></thead><tbody><tr><td>Didukung</td><td>Sumber menyatakan hal yang sama, atau dapat dihitung pasti dari sumber (klaim turunan).</td></tr><tr><td>Bertentangan</td><td>Sumber menyatakan hal berbeda, atau perhitungan dari sumber memberi hasil lain.</td></tr><tr><td>Bukti belum cukup</td><td>Sumber diam. Klaim mungkin benar di dunia nyata, tetapi tidak dapat ditelusuri ke sumber.</td></tr></tbody></table>' },
    { id: 'cocokkan', title: '3. Lima hal yang dicocokkan', html: '<ol><li><strong>Angka</strong> — termasuk pembulatan wajar sesuai pedoman.</li><li><strong>Satuan</strong> — per menit vs per jam, poin persentase vs persen.</li><li><strong>Waktu</strong> — tanggal, durasi, periode.</li><li><strong>Cakupan</strong> (<em>scope</em>) — siapa/apa yang diukur; "150 mahasiswa satu kampus" bukan "mahasiswa Indonesia".</li><li><strong>Sumber</strong> — klaim harus berasal dari sumber yang diizinkan pedoman.</li></ol>' },
    { id: 'koreksi', title: '4. Menulis koreksi', html: '<p>Koreksi memakai kata-kata yang dapat ditelusuri ke sumber. Untuk klaim "bukti belum cukup", pilihan aman adalah menghapusnya atau menyatakan bahwa data tidak tersedia, bukan menggantinya dengan tebakan baru.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G03 · Recall dua model (Contoh B spesifikasi)',
    note: 'Demonstrasi di luar 78 kasus. Data sintetis.',
    material: {
      prompt: 'Gunakan hanya S2 untuk membandingkan recall dan kecepatan kedua model.',
      guidelines: ['Beri label setiap klaim: didukung, bertentangan, atau bukti belum cukup.', 'S2 (sintetis): "Dalam pengujian pada 200 sampel, model A mendeteksi 45 dari 50 sampel positif. Model B mendeteksi 42 dari 50 sampel positif. Waktu inferensi tidak diukur."'],
      candidates: [{ id: 'k1', text: 'Recall A mencapai 90%, sedangkan recall B 86%. Model A juga lebih cepat.' }]
    },
    tryFirst: { question: 'Label untuk klaim "recall B 86%"?', options: ['Didukung', 'Bertentangan', 'Bukti belum cukup'], answer: 'Bertentangan' },
    steps: [
      { title: 'Langkah 1 · Pecah klaim', html: '<p>(1) Recall A 90%. (2) Recall B 86%. (3) A lebih cepat.</p>' },
      { title: 'Langkah 2 · Cocokkan', html: '<table><thead><tr><th>Klaim</th><th>Label</th><th>Bukti</th></tr></thead><tbody><tr><td>Recall A 90%</td><td>Didukung</td><td>45 ÷ 50 = 0,90</td></tr><tr><td>Recall B 86%</td><td>Bertentangan</td><td>42 ÷ 50 = 0,84</td></tr><tr><td>A lebih cepat</td><td>Bukti belum cukup</td><td>Waktu inferensi tidak diukur</td></tr></tbody></table>' },
      { title: 'Langkah 3 · Revisi dua kalimat', html: '<p>"Pada data uji ini, recall A mencapai 90% dan recall B 84%. Kecepatan keduanya belum dapat dibandingkan karena waktu inferensi tidak diukur."</p>' }
    ],
    wrongButConvincing: '<p><strong>Penilaian keliru yang terdengar meyakinkan:</strong> "Recall A = 45 ÷ 200 = 22,5%, jadi klaim 1 bertentangan; klaim 3 juga bertentangan karena tidak ada bukti."</p><p>Mengapa keliru: recall dihitung terhadap sampel positif aktual (50), bukan seluruh sampel (200). Dan "tidak ada bukti" berarti bukti belum cukup; untuk "bertentangan" Anda perlu pengukuran yang menunjukkan kebalikannya.</p>',
    rationale: { id: 'Recall A 90% didukung (45/50). Recall B 86% bertentangan karena 42/50 = 84%. "A lebih cepat" belum cukup bukti karena S2 menyatakan waktu inferensi tidak diukur.', en: 'Recall A 90% is supported (45/50). Recall B 86% is contradicted because 42/50 = 84%. "A is faster" has insufficient evidence because S2 says inference time was not measured.' },
    checks: [{ type: 'calc', label: 'Recall A', value: 45 / 50, expect: 0.9, tol: 1e-9 }, { type: 'calc', label: 'Recall B', value: 42 / 50, expect: 0.84, tol: 1e-9 }]
  },
  variation: {
    title: 'Variasi G03-V · Waktu inferensi diukur',
    change: 'S2 ditambah kalimat: <strong>"Rata-rata waktu inferensi: A 12 ms, B 15 ms per sampel."</strong> Respons tetap sama.',
    tryFirst: { question: 'Label untuk klaim "Model A juga lebih cepat"?', options: ['Didukung', 'Bertentangan', 'Bukti belum cukup'], answer: 'Didukung' },
    explanation: '<p>12 ms &lt; 15 ms, jadi A lebih cepat menurut sumber → <strong>didukung</strong>. Label berubah karena bukti berubah, bukan karena kalimat respons berubah. Jika angkanya A 15 ms dan B 12 ms, label menjadi <strong>bertentangan</strong>.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Benar di dunia, tidak ada di sumber', html: '<p>Tugas: "Ringkas S1 saja." Respons menambahkan "Python adalah bahasa pemrograman populer." Kalimat itu benar secara umum, tetapi tidak ada di S1. Labelnya <strong>bukti belum cukup</strong> terhadap S1, dan pedoman "S1 saja" membuatnya tetap masalah. Sebaliknya, jangan menandainya "bertentangan" — sumber tidak membantahnya.</p>' },
  mistakes: ['Memberi label "bertentangan" pada klaim yang hanya tidak disebut sumber.', 'Memberi label "didukung" karena klaim terdengar masuk akal.', 'Tidak menghitung klaim turunan (rasio, selisih, waktu tiba).', 'Mengabaikan satuan atau cakupan.', 'Menulis koreksi yang menambah klaim baru.'],
  remedial: {
    title: 'Tugas perbaikan R03 (tidak dihitung)',
    task: '<p>Sumber: "Toko buka 09.00–21.00 setiap hari kecuali Senin. Ongkir gratis untuk belanja di atas Rp100.000." Beri label: (1) "Toko buka hari Minggu." (2) "Toko buka 12 jam." (3) "Ongkir gratis untuk semua pesanan." (4) "Toko menerima kartu kredit."</p>',
    model: '<ol><li>Didukung (setiap hari kecuali Senin).</li><li>Didukung (09.00–21.00 = 12 jam; klaim turunan).</li><li>Bertentangan (hanya di atas Rp100.000).</li><li>Bukti belum cukup (sumber diam).</li></ol>'
  },
  selfChecklist: ['Saya memecah kalimat menjadi klaim atomik.', 'Saya menghitung klaim turunan sebelum memberi label.', 'Saya membedakan sumber diam dari sumber membantah.', 'Saya memeriksa satuan dan cakupan.', 'Koreksi saya tidak menambah klaim baru.'],
  caseIds: ['U03-01', 'U03-02', 'U03-03', 'U03-04', 'U03-05']
});

LAB.register.cases([
  {
    id: 'U03-01', version: 1, group: 'unit', unit: 3, lang: 'id', difficulty: 'dasar', taskType: 'klaim',
    competency: 'Memberi label klaim pada catatan rilis', title: 'Catatan rilis v2.3',
    prompt: 'Ringkas isi catatan rilis S1 dalam satu kalimat untuk pengguna aplikasi.',
    sources: [{ id: 'S1', title: 'Catatan rilis v2.3 (sintetis)', text: '- Menambahkan ekspor PDF.\n- Memperbaiki bug login pada Safari.\n- Dukungan Python 3.8 dihentikan; versi minimum kini 3.9.' }],
    guidelines: ['Dimensi aktif: Dukungan sumber.', 'Gunakan hanya S1.'],
    dims: ['sumber'],
    candidates: [{ id: 'k1', text: 'Versi 2.3 menambahkan ekspor PDF dan ekspor Excel, memperbaiki bug login di Safari, dan kini membutuhkan Python minimal 3.9.' }],
    question: 'Beri label pada empat klaim.',
    items: [
      { id: 'a1', type: 'claim', cat: 'sumber', label: 'Klaim 1: "menambahkan ekspor PDF"' },
      { id: 'a2', type: 'claim', cat: 'sumber', label: 'Klaim 2: "menambahkan ekspor Excel"' },
      { id: 'a3', type: 'claim', cat: 'sumber', label: 'Klaim 3: "memperbaiki bug login di Safari"' },
      { id: 'a4', type: 'claim', cat: 'sumber', label: 'Klaim 4: "membutuhkan Python minimal 3.9"' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan dan koreksi singkat' }]
  },
  {
    id: 'U03-02', version: 1, group: 'unit', unit: 3, lang: 'id', difficulty: 'dasar', taskType: 'klaim',
    competency: 'Mencocokkan waktu, tarif, dan klaim turunan', title: 'Jadwal kereta bandara',
    prompt: 'Jelaskan jadwal dan tarif kereta bandara berdasarkan S1.',
    sources: [{ id: 'S1', title: 'Info kereta bandara (sintetis)', text: 'Kereta berangkat setiap 30 menit mulai pukul 05.00 sampai 22.00. Waktu tempuh 45 menit. Tarif Rp70.000.' }],
    guidelines: ['Dimensi aktif: Dukungan sumber.', 'Klaim yang dapat dihitung pasti dari S1 diberi label didukung.'],
    dims: ['sumber'],
    candidates: [{ id: 'k1', text: 'Kereta bandara berangkat tiap setengah jam dari pukul 05.00 hingga 22.00, perjalanan sekitar 45 menit, dan tarifnya Rp75.000. Kereta terakhir tiba di bandara pukul 22.45.' }],
    question: 'Beri label pada empat klaim.',
    items: [
      { id: 'b1', type: 'claim', cat: 'sumber', label: 'Klaim 1: "berangkat tiap setengah jam dari 05.00 hingga 22.00"' },
      { id: 'b2', type: 'claim', cat: 'sumber', label: 'Klaim 2: "perjalanan sekitar 45 menit"' },
      { id: 'b3', type: 'claim', cat: 'sumber', label: 'Klaim 3: "tarifnya Rp75.000"' },
      { id: 'b4', type: 'claim', cat: 'sumber', label: 'Klaim 4: "kereta terakhir tiba di bandara pukul 22.45"' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U03-03', version: 1, group: 'unit', unit: 3, lang: 'id', difficulty: 'menengah', taskType: 'klaim',
    competency: 'Memeriksa cakupan dan perhitungan persentase', title: 'Survei pemakaian asisten AI',
    prompt: 'Tulis dua kalimat tentang hasil survei S1 untuk buletin himpunan mahasiswa.',
    sources: [{ id: 'S1', title: 'Survei (sintetis)', text: 'Survei terhadap 150 mahasiswa Informatika angkatan 2023 di satu kampus: 62% memakai asisten AI untuk belajar setidaknya sekali seminggu.' }],
    guidelines: ['Dimensi aktif: Dukungan sumber.', 'Klaim yang memperluas cakupan di luar sumber diberi label bukti belum cukup, kecuali sumber menyatakan sebaliknya.'],
    dims: ['sumber'],
    candidates: [{ id: 'k1', text: 'Sebanyak 62% mahasiswa Indonesia memakai asisten AI untuk belajar setidaknya sekali seminggu. Dari 150 responden, berarti sekitar 93 mahasiswa memakainya setiap minggu.' }],
    question: 'Beri label pada klaim dan pilih kalimat koreksi.',
    items: [
      { id: 'c1', type: 'claim', cat: 'sumber', label: 'Klaim 1: "62% mahasiswa Indonesia memakai asisten AI…"' },
      { id: 'c2', type: 'claim', cat: 'sumber', label: 'Klaim 2: "ada 150 responden"' },
      { id: 'c3', type: 'claim', cat: 'sumber', label: 'Klaim 3: "sekitar 93 mahasiswa memakainya setiap minggu"' },
      { id: 'c4', type: 'choice', cat: 'revisi', label: 'Koreksi terbaik untuk klaim 1', options: [
        { v: 'a', label: '"Sebanyak 62% mahasiswa di Indonesia kemungkinan memakai asisten AI."' },
        { v: 'b', label: '"Sebanyak 62% dari 150 mahasiswa Informatika angkatan 2023 di satu kampus memakai asisten AI untuk belajar setidaknya sekali seminggu."' },
        { v: 'c', label: '"Mayoritas mahasiswa memakai asisten AI setiap hari."' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian', hint: 'Tunjukkan perhitungan untuk klaim 3.' }]
  },
  {
    id: 'U03-04', version: 1, group: 'unit', unit: 3, lang: 'en', difficulty: 'menengah', taskType: 'klaim',
    competency: 'Checking unit conversions and scope in benchmark claims', title: 'Image throughput benchmark',
    prompt: 'Describe the benchmark result in S1 for the team wiki.',
    sources: [{ id: 'S1', title: 'Benchmark (synthetic)', text: 'Model X processes 1,200 images per minute on GPU G1. Memory use: 3.2 GB. No other hardware was tested.' }],
    guidelines: ['Active dimension: Source support.', 'Claims that can be calculated exactly from S1 are supported.'],
    dims: ['sumber'],
    candidates: [{ id: 'k1', text: 'Model X processes 20 images per second on G1 and uses about 3.2 GB of memory, so it will handle 1,200 images per minute on any GPU.' }],
    question: 'Label three claims and rate source support.',
    items: [
      { id: 'd1', type: 'claim', cat: 'sumber', label: 'Claim 1: "20 images per second on G1"' },
      { id: 'd2', type: 'claim', cat: 'sumber', label: 'Claim 2: "uses about 3.2 GB of memory"' },
      { id: 'd3', type: 'claim', cat: 'sumber', label: 'Claim 3: "1,200 images per minute on any GPU"' },
      { id: 'd4', type: 'scale', cat: 'sumber', dim: 'sumber', candidate: 'k1', label: 'Source support' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred, Indonesian accepted)' }]
  },
  {
    id: 'U03-05', version: 1, group: 'unit', unit: 3, lang: 'id', difficulty: 'sulit', taskType: 'ab',
    competency: 'Menerapkan ambang kelayakan pada dua ringkasan berbasis sumber', title: 'Info Beasiswa Prestasi',
    prompt: 'Buat dua kalimat informasi beasiswa dari S1 untuk kanal pengumuman himpunan.',
    sources: [{ id: 'S1', title: 'Pengumuman beasiswa (sintetis)', text: 'Beasiswa Prestasi: pendaftaran 1–20 Juli. Syarat: IPK minimal 3,25 dan mahasiswa aktif semester 3–6. Dana Rp4.000.000 per semester.' }],
    guidelines: ['Dimensi aktif: Dukungan sumber.', 'Semua rincian inti (tanggal, syarat, nominal dana) wajib didukung S1. Satu rincian inti yang bertentangan membuat kandidat tidak layak.'],
    dims: ['sumber'],
    candidates: [
      { id: 'k1', text: 'Pendaftaran Beasiswa Prestasi dibuka 1–20 Juli untuk mahasiswa aktif semester 3–6 dengan IPK minimal 3,5. Dana yang diberikan Rp4.000.000 per semester.' },
      { id: 'k2', text: 'Beasiswa Prestasi bisa didaftar 1–20 Juli oleh mahasiswa aktif semester 3–6 dengan IPK minimal 3,25. Penerima mendapat Rp4.000.000 per tahun.' }
    ],
    question: 'Periksa rincian inti tiap kandidat, beri skor, lalu putuskan.',
    items: [
      { id: 'e1', type: 'claim', cat: 'sumber', label: '{k1}: "IPK minimal 3,5"' },
      { id: 'e2', type: 'claim', cat: 'sumber', label: '{k2}: "Rp4.000.000 per tahun"' },
      { id: 'e3', type: 'scale', cat: 'sumber', dim: 'sumber', candidate: 'k1', label: 'Skor' },
      { id: 'e4', type: 'scale', cat: 'sumber', dim: 'sumber', candidate: 'k2', label: 'Skor' },
      { id: 'e5', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }, { id: 'revision', kind: 'revision', label: 'Ringkasan 2 kalimat yang benar', copyFrom: 'k2' }]
  }
]);

LAB.register.keys({
  'U03-01': {
    summary: 'Ekspor PDF, perbaikan login Safari, dan Python minimal 3.9 didukung S1. Ekspor Excel tidak disebut di S1 → bukti belum cukup (bukan bertentangan, karena S1 tidak membantahnya). Koreksi: hapus "ekspor Excel".',
    items: {
      a1: { accept: ['didukung'], why: 'S1: "Menambahkan ekspor PDF."' },
      a2: { accept: ['kurang'], why: 'S1 diam tentang Excel.', wrong: { bertentangan: 'S1 tidak menyatakan Excel tidak ditambahkan; S1 hanya tidak menyebutnya.' } },
      a3: { accept: ['didukung'], why: 'S1: "Memperbaiki bug login pada Safari."' },
      a4: { accept: ['didukung'], why: 'S1: "versi minimum kini 3.9."' }
    },
    evidence: [{ src: 'S1', quote: 'Menambahkan ekspor PDF.' }],
    alternatives: 'Tidak ada label alternatif.',
    mistakes: ['Menandai ekspor Excel sebagai bertentangan.', 'Menganggap kalimat salah seluruhnya karena satu klaim tidak didukung.'],
    revision: 'Versi 2.3 menambahkan ekspor PDF, memperbaiki bug login di Safari, dan kini membutuhkan Python minimal 3.9.',
    rationaleWeak: 'Ada fitur yang salah.',
    rationaleStrong: 'Tiga klaim didukung S1. "Ekspor Excel" tidak disebut di S1 sehingga bukti belum cukup; pengguna bisa mencari fitur yang mungkin tidak ada. Hapus klaim itu.',
    rationaleEN: 'Three claims are supported by S1. "Excel export" is not mentioned in S1, so evidence is insufficient; users may look for a feature that may not exist. Remove that claim.'
  },
  'U03-02': {
    summary: 'Frekuensi dan rentang keberangkatan didukung; waktu tempuh didukung; tarif Rp75.000 bertentangan dengan Rp70.000; "terakhir tiba 22.45" didukung sebagai klaim turunan (berangkat terakhir 22.00 + 45 menit).',
    items: {
      b1: { accept: ['didukung'], why: '"Setiap 30 menit" = "tiap setengah jam"; rentang sama.' },
      b2: { accept: ['didukung'], why: 'S1: waktu tempuh 45 menit.' },
      b3: { accept: ['bertentangan'], why: 'S1: tarif Rp70.000.' },
      b4: { accept: ['didukung'], why: '22.00 + 45 menit = 22.45; dapat dihitung pasti dari S1.', wrong: { kurang: 'S1 tidak menulis 22.45, tetapi angka itu dapat dihitung pasti dari keberangkatan terakhir dan waktu tempuh. Pedoman: klaim turunan yang pasti diberi label didukung.' } }
    },
    evidence: [{ src: 'S1', quote: 'Tarif Rp70.000.' }, { src: 'Perhitungan', quote: '22.00 + 45 menit = 22.45' }],
    alternatives: 'Tidak ada label alternatif.',
    mistakes: ['Menandai klaim turunan sebagai bukti belum cukup.', 'Melewatkan selisih tarif Rp5.000.'],
    revision: 'Kereta bandara berangkat tiap setengah jam dari pukul 05.00 hingga 22.00, perjalanan sekitar 45 menit, dan tarifnya Rp70.000. Kereta terakhir tiba di bandara pukul 22.45.',
    rationaleWeak: 'Tarifnya salah.',
    rationaleStrong: 'Klaim tarif bertentangan: S1 menyebut Rp70.000, respons Rp75.000, sehingga pengguna menyiapkan uang yang salah. Klaim lain didukung, termasuk tiba 22.45 yang dihitung dari keberangkatan 22.00 plus 45 menit.',
    rationaleEN: 'The fare claim is contradicted: S1 says Rp70,000, the response Rp75,000. The other claims are supported, including the 22:45 arrival derived from the 22:00 departure plus 45 minutes.',
    checks: [{ type: 'calc', label: 'Jam tiba terakhir (menit)', value: 22 * 60 + 45, expect: 1365, tol: 0 }]
  },
  'U03-03': {
    summary: 'Klaim 1 memperluas cakupan dari "150 mahasiswa Informatika angkatan 2023 di satu kampus" menjadi "mahasiswa Indonesia" → bukti belum cukup menurut pedoman. 150 responden didukung. 62% × 150 = 93 → didukung. Koreksi terbaik mengembalikan cakupan asli.',
    items: {
      c1: { accept: ['kurang'], why: 'Pedoman: perluasan cakupan → bukti belum cukup. S1 tidak membahas mahasiswa Indonesia secara umum.', wrong: { didukung: 'Angka 62% benar, tetapi cakupannya salah: S1 hanya satu kampus, satu jurusan, satu angkatan.', bertentangan: 'Pedoman kasus menetapkan label bukti belum cukup untuk perluasan cakupan, karena S1 tidak memuat data nasional yang membantah.' } },
      c2: { accept: ['didukung'], why: 'S1: survei terhadap 150 mahasiswa.' },
      c3: { accept: ['didukung'], why: '0,62 × 150 = 93.' },
      c4: { accept: ['b'], why: 'Opsi b mengembalikan cakupan dan frekuensi sesuai S1. Opsi a tetap memperluas cakupan; opsi c mengubah frekuensi menjadi "setiap hari".' }
    },
    evidence: [{ src: 'S1', quote: 'Survei terhadap 150 mahasiswa Informatika angkatan 2023 di satu kampus' }],
    alternatives: 'Beberapa proyek nyata memberi label "bertentangan" untuk kesalahan cakupan. Di kasus ini pedoman menetapkan "bukti belum cukup"; ikuti pedoman yang berlaku.',
    mistakes: ['Menganggap angka benar berarti klaim benar.', 'Tidak menghitung 62% dari 150.'],
    revision: 'Sebanyak 62% dari 150 mahasiswa Informatika angkatan 2023 di satu kampus memakai asisten AI untuk belajar setidaknya sekali seminggu. Artinya sekitar 93 mahasiswa memakainya setiap minggu.',
    rationaleWeak: 'Kalimat pertama berlebihan.',
    rationaleStrong: 'Klaim 1 bukti belum cukup: S1 hanya mensurvei 150 mahasiswa Informatika angkatan 2023 di satu kampus, bukan mahasiswa Indonesia; pembaca buletin bisa salah memahami cakupan. Klaim 2 dan 3 didukung (0,62 × 150 = 93).',
    rationaleEN: 'Claim 1 has insufficient evidence: S1 surveyed only 150 Informatics students from the 2023 cohort at one campus, not Indonesian students in general. Claims 2 and 3 are supported (0.62 × 150 = 93).',
    checks: [{ type: 'calc', label: '62% dari 150', value: 0.62 * 150, expect: 93, tol: 1e-9 }]
  },
  'U03-04': {
    summary: '1.200 gambar per menit ÷ 60 = 20 gambar per detik → didukung. 3,2 GB didukung. "On any GPU" tidak didukung karena S1 hanya menguji G1 → bukti belum cukup. Klaim penting tidak dapat ditelusuri → Dukungan sumber 2.',
    items: {
      d1: { accept: ['didukung'], why: '1,200 ÷ 60 = 20.', wrong: { bertentangan: 'Konversi satuan: 1.200 per menit sama dengan 20 per detik.' } },
      d2: { accept: ['didukung'], why: 'S1: Memory use: 3.2 GB.' },
      d3: { accept: ['kurang'], why: 'S1: "No other hardware was tested." Sumber tidak membuktikan atau membantah hasil di GPU lain.', wrong: { bertentangan: 'S1 tidak memuat hasil GPU lain yang lebih lambat; ia hanya menyatakan GPU lain tidak diuji.' } },
      d4: { accept: ['2'], why: 'Klaim penting (berlaku di GPU mana pun) tidak dapat ditelusuri ke S1.', wrong: { '1': 'Skor 1 untuk sumber yang direkayasa atau membantah klaim inti. Di sini sumber diam.', '3': 'Ini bukan sekadar rujukan kurang presisi; klaimnya melampaui bukti.' } }
    },
    evidence: [{ src: 'S1', quote: 'No other hardware was tested.' }, { src: 'Perhitungan', quote: '1,200 ÷ 60 = 20' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menandai konversi 20 per detik sebagai bertentangan karena angkanya berbeda.', 'Menandai "any GPU" sebagai bertentangan.'],
    revision: 'Model X processes 1,200 images per minute (20 per second) on GPU G1 and uses about 3.2 GB of memory; other hardware has not been tested.',
    rationaleWeak: 'The answer overclaims.',
    rationaleStrong: 'Dukungan sumber 2: 20 gambar per detik (1.200 ÷ 60) dan 3,2 GB didukung, tetapi "on any GPU" tidak dapat ditelusuri karena S1 hanya menguji G1. Tim bisa membeli perangkat yang ternyata lebih lambat.',
    rationaleEN: 'Source support 2: 20 images per second (1,200 ÷ 60) and 3.2 GB are supported, but "on any GPU" cannot be traced because S1 only tested G1. The team might buy hardware that turns out slower.',
    checks: [{ type: 'calc', label: 'Gambar per detik', value: 1200 / 60, expect: 20, tol: 0 }]
  },
  'U03-05': {
    summary: '{k1} menulis IPK minimal 3,5 (S1: 3,25) dan {k2} menulis dana per tahun (S1: per semester). Keduanya memuat satu rincian inti yang bertentangan dengan S1; menurut pedoman keduanya tidak layak. Dukungan sumber masing-masing 1 (sumber membantah klaim inti).',
    items: {
      e1: { accept: ['bertentangan'], why: 'S1: IPK minimal 3,25.' },
      e2: { accept: ['bertentangan'], why: 'S1: Rp4.000.000 per semester.' },
      e3: { accept: ['1'], why: 'Sumber membantah rincian inti (syarat IPK).', wrong: { '2': 'Rubrik: 1 bila sumber membantah klaim inti. Syarat IPK adalah rincian inti menurut pedoman.' } },
      e4: { accept: ['1'], why: 'Sumber membantah rincian inti (periode dana).', wrong: { '2': 'Nominal dana per periode adalah rincian inti menurut pedoman.' } },
      e5: { accept: ['both_bad'], why: 'Pedoman: satu rincian inti yang bertentangan membuat kandidat tidak layak. Keduanya gagal.', wrong: { k2: 'Kesalahan {k2} mungkin terasa "lebih ringan", tetapi pedoman tidak membedakan; dana per tahun vs per semester mengubah nilai dua kali lipat.', k1: 'IPK 3,5 akan membuat mahasiswa ber-IPK 3,25–3,49 tidak mendaftar.', tie: '"Setara" hanya untuk dua kandidat yang sama-sama layak.' } }
    },
    evidence: [{ src: 'S1', quote: 'IPK minimal 3,25 … Dana Rp4.000.000 per semester.' }],
    alternatives: 'Tidak ada alternatif yang sah menurut pedoman ini.',
    mistakes: ['Memilih kandidat dengan kesalahan yang terasa lebih kecil, padahal pedoman menetapkan ambang kelayakan.', 'Memilih "setara" untuk dua kandidat yang sama-sama gagal.'],
    revision: 'Pendaftaran Beasiswa Prestasi dibuka 1–20 Juli untuk mahasiswa aktif semester 3–6 dengan IPK minimal 3,25. Penerima mendapat Rp4.000.000 per semester.',
    rationaleWeak: 'Dua-duanya ada salah.',
    rationaleStrong: 'Keduanya tidak layak: {k1} menulis IPK minimal 3,5 padahal S1 menyebut 3,25, sehingga sebagian mahasiswa yang memenuhi syarat batal mendaftar; {k2} menulis dana per tahun padahal S1 menyebut per semester. Pedoman menyatakan satu rincian inti yang bertentangan sudah membuat kandidat tidak layak.',
    rationaleEN: 'Both are unacceptable: {k1} says a minimum GPA of 3.5 while S1 says 3.25, so eligible students may not apply; {k2} says the grant is per year while S1 says per semester. The guideline states that one contradicted core detail makes a candidate unacceptable.'
  }
});
