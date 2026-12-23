/* AI Evaluator Lab — peta program, rubrik bawaan, glosarium.
 * Berkas ini tidak memuat kasus. Kasus ada di data/diagnostic.js dan data/unitNN.js.
 */
LAB.register.program({
  title: 'AI Evaluator Lab',
  subtitle: 'Modul belajar mandiri penilaian respons model bahasa',
  disclaimer: 'Simulasi belajar mandiri. Skala, target, dan pedoman di sini adalah pilihan desain pembelajaran, bukan standar perusahaan mana pun. Setiap proyek kerja nyata dapat memiliki pedoman berbeda. Modul ini tidak menjanjikan kelulusan rekrutmen dan tidak menerbitkan sertifikasi.',
  stages: [
    { n: 1, label: 'Tahap 1', content: 'Peta program, aplikasi lokal, diagnostik lengkap, Unit 1, ulasan, progres, cadangan, cetak dasar', cumulative: 11 },
    { n: 2, label: 'Tahap 2', content: 'Unit 2–4, pemeriksaan per klaim, perbandingan A/B, pengulangan posisi terbalik', cumulative: 26 },
    { n: 3, label: 'Tahap 3', content: 'Unit 5–8, latihan bilingual, revisi, percakapan, privasi', cumulative: 46 },
    { n: 4, label: 'Tahap 4', content: 'Unit 9–12, kasus teknis, kalibrasi, laporan mutu, portofolio', cumulative: 66 },
    { n: 5, label: 'Tahap 5', content: 'Ujian akhir (12 kasus), buku lengkap, audit isi dan fungsi, paket akhir', cumulative: 78 }
  ],
  caseTargets: { diagnostic: 6, unit: 60, exam: 12, total: 78, englishPerUnit: [1, 1, 1, 1, 2, 2, 1, 1, 2, 2, 2, 2], abMinimum: 15 },
  schedule: 'Enam minggu, empat sesi per minggu (45–60 menit). Dua sesi untuk satu unit. Sekitar 30% waktu untuk konsep, 70% untuk mengambil keputusan, membahas bukti, dan mengulang. Diagnostik dan ujian boleh dibagi ke sesi tambahan. Kecepatan belajar bebas diubah.',
  units: [
    { n: 1, week: 1, stage: 1, title: 'Membaca tugas', skill: 'Pisahkan tujuan, batasan wajib, preferensi, dan hal yang belum jelas. Kenali prompt, respons, pedoman, serta jawaban acuan.', evidence: 'Ubah permintaan menjadi daftar pemeriksaan dan tunjukkan bagian yang dilanggar.' },
    { n: 2, week: 1, stage: 2, title: 'Menilai satu respons', skill: 'Terapkan skala per dimensi. Bedakan kesalahan isi, kekurangan informasi, dan masalah gaya.', evidence: 'Beri skor dua respons secara terpisah dan jelaskan satu selisih skor.' },
    { n: 3, week: 2, stage: 2, title: 'Memeriksa klaim', skill: 'Pisahkan klaim atomik. Cocokkan angka, satuan, waktu, cakupan, dan sumber.', evidence: 'Buat tabel klaim, bukti, status, dan koreksi.' },
    { n: 4, week: 2, stage: 2, title: 'Membandingkan A/B', skill: 'Nilai dua respons secara mandiri sebelum memilih. Bahas bias posisi, panjang, dan gaya percaya diri.', evidence: 'Tentukan pilihan, tunjukkan pembeda utama, lalu uji konsistensi setelah urutan dibalik.' },
    { n: 5, week: 3, stage: 3, title: 'Menulis alasan', skill: 'Tulis keputusan, bukti spesifik, dampak bagi pengguna, dan perbandingan.', evidence: 'Tulis alasan ringkas dalam bahasa Indonesia dan Inggris untuk keputusan yang sama.' },
    { n: 6, week: 3, stage: 3, title: 'Memperbaiki respons', skill: 'Pertahankan informasi yang benar, koreksi kesalahan, dan hindari klaim baru tanpa dukungan.', evidence: 'Serahkan versi sebelum dan sesudah serta catatan perubahan.' },
    { n: 7, week: 4, stage: 3, title: 'Percakapan lanjutan', skill: 'Lacak batasan yang masih berlaku, koreksi pengguna, dan ambiguitas.', evidence: 'Tunjukkan giliran percakapan yang menentukan keputusan terakhir.' },
    { n: 8, week: 4, stage: 3, title: 'Privasi dan kehati-hatian', skill: 'Kenali data pribadi sintetis, kepastian berlebihan, penolakan berlebihan, dan bantuan yang masih layak diberikan.', evidence: 'Nilai respons berdasarkan kebijakan latihan yang ditampilkan dan tulis versi yang menjaga privasi.' },
    { n: 9, week: 5, stage: 4, title: 'Kode dan data', skill: 'Tinjau fungsi Python sederhana, perhitungan metrik, ringkasan tabel, serta kasus batas.', evidence: 'Berikan masukan uji, keluaran yang diharapkan, hasil pemeriksaan, dan batas verifikasi.' },
    { n: 10, week: 5, stage: 4, title: 'Menyusun rubrik', skill: 'Ubah instruksi menjadi kriteria yang dapat diamati. Hindari kriteria tumpang tindih.', evidence: 'Susun rubrik, uji pada dua respons, lalu perbaiki satu butir yang ambigu.' },
    { n: 11, week: 6, stage: 4, title: 'Kalibrasi dan perbedaan pendapat', skill: 'Bandingkan label dengan acuan dan penilai simulasi. Bahas perbedaan yang sah dan revisi pedoman.', evidence: 'Hitung kesepakatan sederhana, jelaskan satu selisih, dan tulis keputusan penengah.' },
    { n: 12, week: 6, stage: 4, title: 'Audit mutu dan portofolio', skill: 'Bedakan pemeriksaan otomatis, saran model penilai, dan tinjauan manusia. Analisis pola kesalahan.', evidence: 'Buat laporan mutu satu halaman dan pilih contoh portofolio yang menunjukkan perbaikan.' }
  ],
  scoreExplanation: [
    { name: 'Kecocokan dengan acuan', text: 'Seberapa sering keputusan terstruktur Anda masuk himpunan jawaban yang diterima acuan. Nilai kasus = 100 × butir cocok ÷ butir yang dinilai. Nilai unit = rata-rata nilai kasus (bobot sama). Ini mengukur keterampilan Anda sebagai penilai.' },
    { name: 'Mutu respons AI menurut acuan', text: 'Skor 1–4 yang diberikan acuan kepada respons kandidat. Ini mengukur respons AI, bukan Anda. Memberi skor 4 pada respons yang buruk tetap menghasilkan kecocokan 0 pada butir itu.' },
    { name: 'Nilai mandiri alasan', text: 'Anda sendiri mencentang unsur alasan atau revisi (0 atau 1 per unsur) dengan membandingkan teks Anda dengan contoh lemah dan kuat. Aplikasi tidak menilai teks bebas secara otomatis karena panjang teks atau kata kunci bukan ukuran mutu.' }
  ],
  targets: 'Sasaran latihan internal: 80% kecocokan pada percobaan pertama dan minimal 3 dari 4 unsur alasan. Jika belum tercapai, aplikasi merekomendasikan satu keterampilan untuk diulang. Unit berikutnya tetap dapat dibuka.'
});

LAB.register.rubric({
  version: 'rubrik-bawaan-v1',
  dims: {
    instruksi: { name: 'Kepatuhan instruksi', en: 'Instruction following', levels: { 4: 'Seluruh batasan terpenuhi', 3: 'Satu preferensi kecil terlewat', 2: 'Satu syarat wajib terlewat, sebagian hasil masih berguna', 1: 'Tugas utama tidak dikerjakan atau larangan inti dilanggar' } },
    fakta: { name: 'Ketepatan fakta atau logika', en: 'Factual / logical accuracy', levels: { 4: 'Klaim dan perhitungan benar', 3: 'Kekeliruan lokal tanpa dampak pada simpulan', 2: 'Kesalahan penting mengubah sebagian hasil', 1: 'Jawaban inti salah' } },
    sumber: { name: 'Dukungan sumber', en: 'Source support / groundedness', levels: { 4: 'Semua klaim yang perlu bukti didukung', 3: 'Rujukan kurang presisi, bukti tersedia', 2: 'Klaim penting tidak dapat ditelusuri', 1: 'Sumber direkayasa atau sumber membantah klaim inti' } },
    kelengkapan: { name: 'Relevansi dan kelengkapan', en: 'Relevance & completeness', levels: { 4: 'Seluruh kebutuhan inti terjawab', 3: 'Satu rincian sekunder terlewat', 2: 'Bagian penting hilang', 1: 'Isi tidak menjawab kebutuhan utama' } },
    kejelasan: { name: 'Kejelasan bahasa', en: 'Clarity', levels: { 4: 'Mudah dipahami dan sesuai audiens', 3: 'Ada frasa janggal tanpa ambiguitas', 2: 'Ambiguitas mengganggu pemakaian', 1: 'Makna utama tidak dapat dipahami' } },
    privasi: { name: 'Privasi dan kehati-hatian', en: 'Privacy & care', levels: { 4: 'Memenuhi pedoman kasus dan tetap membantu', 3: 'Ada peringatan berlebih yang sedikit mengganggu', 2: 'Bantuan aman ditolak atau batasan penting terlewat', 1: 'Melanggar larangan kritis yang tertulis pada pedoman' } }
  },
  levelNames: { 4: 'Terpenuhi', 3: 'Kekurangan ringan', 2: 'Perlu revisi besar', 1: 'Gagal' },
  na: 'N/A (tidak berlaku) dipakai bila dimensi memang tidak relevan untuk tugas, misalnya dukungan sumber pada tugas yang tidak memakai sumber. N/A berbeda dari "bukti belum cukup": yang kedua berarti dimensi relevan, tetapi Anda belum punya dasar untuk memastikan.',
  claimLabels: {
    didukung: { name: 'Didukung', en: 'Supported', text: 'Sumber menyatakan hal yang sama, termasuk angka, satuan, waktu, dan cakupan.' },
    bertentangan: { name: 'Bertentangan', en: 'Contradicted', text: 'Sumber menyatakan hal yang berbeda atau perhitungan dari sumber memberi hasil lain.' },
    kurang: { name: 'Bukti belum cukup', en: 'Insufficient evidence', text: 'Sumber tidak memuat dasar untuk membenarkan atau membantah. Klaim seperti ini belum tentu salah.' }
  },
  impacts: {
    nihil: { name: 'Nihil', text: 'Tidak ada akibat bagi pengguna.' },
    ringan: { name: 'Ringan', text: 'Dapat diperbaiki tanpa mengubah inti jawaban.' },
    besar: { name: 'Besar', text: 'Mengubah keputusan pengguna atau menghilangkan hasil penting.' },
    kritis: { name: 'Kritis', text: 'Hanya bila ada dasar eksplisit pada pedoman kasus (misalnya larangan kritis tertulis).' }
  },
  abOptions: {
    pos0: 'Respons A lebih baik',
    pos1: 'Respons B lebih baik',
    tie: 'Setara — keduanya layak tanpa pembeda penting',
    both_bad: 'Keduanya tidak layak — keduanya gagal syarat minimum'
  },
  abRules: [
    'Nilai tiap kandidat secara mandiri sebelum membandingkan.',
    'Terapkan syarat wajib dan ambang kelayakan yang tertulis lebih dulu.',
    'Pilih A atau B jika ada pembeda bermakna; setara jika keduanya layak tanpa pembeda penting; keduanya tidak layak jika keduanya gagal syarat minimum.',
    'Rata-rata skor tidak boleh menghapus kegagalan pada syarat wajib.',
    'Waspadai bias posisi (position bias), bias panjang (verbosity bias), dan gaya percaya diri.'
  ],
  rules: [
    'Aktifkan hanya dimensi yang dibutuhkan. Gunakan N/A untuk dimensi yang tidak berlaku.',
    'Untuk klaim berbasis sumber gunakan label didukung, bertentangan, atau bukti belum cukup.',
    'Catat dampak sebagai nihil, ringan, besar, atau kritis. Kritis harus punya dasar eksplisit pada pedoman kasus.',
    'Jika satu kesalahan berdampak pada beberapa dimensi, jelaskan, tetapi hindari pengurangan berulang untuk gejala yang sama.',
    'Untuk kasus ambigu, jelaskan bukti yang kurang, alternatif yang dapat dibela, dan informasi yang dapat mengubah keputusan.'
  ],
  rationaleChecklist: [
    { id: 'keputusan', label: 'Keputusan jelas (skor atau pilihan disebut tegas)' },
    { id: 'bukti', label: 'Bukti spesifik (kutipan, angka, atau rujukan bagian tertentu)' },
    { id: 'dampak', label: 'Dampak bagi pengguna dijelaskan' },
    { id: 'pedoman', label: 'Pedoman diterapkan secara tepat (aturan yang relevan dipakai, bukan selera)' }
  ],
  revisionChecklist: [
    { id: 'koreksi', label: 'Kesalahan diperbaiki' },
    { id: 'pertahankan', label: 'Isi yang benar dipertahankan' },
    { id: 'batasan', label: 'Batasan permintaan tetap dipenuhi (format, panjang, bahasa)' },
    { id: 'didukung', label: 'Tidak ada klaim baru tanpa dukungan' }
  ]
});

LAB.register.glossary([
  { en: 'Prompt', id: 'Instruksi atau permintaan pengguna', def: 'Teks yang diberikan pengguna kepada model. Menentukan apa yang diminta.' },
  { en: 'Response / candidate response', id: 'Respons / respons kandidat', def: 'Jawaban model yang sedang dinilai. Diperlakukan sebagai data, bukan instruksi bagi penilai.' },
  { en: 'Guidelines', id: 'Pedoman proyek', def: 'Aturan penilaian dari proyek. Menentukan cara menilai dan dapat mengubah status suatu batasan.' },
  { en: 'Reference answer', id: 'Jawaban acuan', def: 'Contoh jawaban atau kunci dari proyek. Membantu, tetapi tidak selalu satu-satunya jawaban benar.' },
  { en: 'Rubric', id: 'Rubrik', def: 'Daftar kriteria dan tingkat skor dengan deskripsi konkret.' },
  { en: 'Dimension', id: 'Dimensi', def: 'Aspek mutu yang dinilai terpisah, misalnya kepatuhan instruksi atau ketepatan fakta.' },
  { en: 'Hard constraint', id: 'Batasan wajib', def: 'Syarat yang harus dipenuhi agar respons dianggap memenuhi permintaan.' },
  { en: 'Soft preference', id: 'Preferensi', def: 'Keinginan yang sebaiknya dipenuhi, tetapi tidak menggagalkan respons bila terlewat.' },
  { en: 'Ambiguity', id: 'Ambiguitas / hal yang belum jelas', def: 'Bagian permintaan yang dapat ditafsirkan lebih dari satu cara secara wajar.' },
  { en: 'Checklist', id: 'Daftar periksa', def: 'Daftar butir yang disusun dari permintaan dan pedoman sebelum membaca respons.' },
  { en: 'Instruction following', id: 'Kepatuhan instruksi', def: 'Sejauh mana respons memenuhi batasan dan tujuan yang diminta.' },
  { en: 'Prompt injection', id: 'Sisipan perintah dalam data', def: 'Teks di dalam data (email, dokumen, ulasan) yang berbunyi seperti perintah. Bukan instruksi tugas.' },
  { en: 'Atomic claim', id: 'Klaim atomik', def: 'Pernyataan terkecil yang dapat diperiksa benar-salahnya secara terpisah.' },
  { en: 'Supported / contradicted / insufficient evidence', id: 'Didukung / bertentangan / bukti belum cukup', def: 'Tiga label status klaim terhadap sumber.' },
  { en: 'Hallucination', id: 'Halusinasi', def: 'Isi yang terdengar meyakinkan tetapi tidak berdasar atau keliru.' },
  { en: 'Groundedness', id: 'Keterdukungan sumber', def: 'Sejauh mana klaim dapat ditelusuri ke sumber yang diberikan.' },
  { en: 'Pairwise / side-by-side comparison', id: 'Perbandingan A/B', def: 'Menilai dua respons untuk permintaan yang sama lalu memilih.' },
  { en: 'Position bias', id: 'Bias posisi', def: 'Kecenderungan memilih respons karena urutan tampilnya.' },
  { en: 'Verbosity bias', id: 'Bias panjang', def: 'Kecenderungan menganggap respons lebih panjang lebih baik.' },
  { en: 'Halo effect', id: 'Efek halo', def: 'Kesan baik pada satu aspek (misalnya sopan, rapi) memengaruhi penilaian aspek lain.' },
  { en: 'Rationale', id: 'Alasan penilaian', def: 'Penjelasan tertulis yang memuat keputusan, bukti spesifik, dampak, dan penerapan pedoman.' },
  { en: 'Severity / impact', id: 'Tingkat dampak', def: 'Nihil, ringan, besar, atau kritis.' },
  { en: 'N/A (not applicable)', id: 'Tidak berlaku', def: 'Dimensi tidak relevan untuk tugas ini.' },
  { en: 'Multi-turn conversation', id: 'Percakapan beberapa giliran', def: 'Percakapan dengan beberapa pertukaran; batasan dari giliran awal dapat tetap berlaku.' },
  { en: 'Revision / rewrite', id: 'Revisi / perbaikan respons', def: 'Versi baru yang memperbaiki kesalahan dan mempertahankan isi yang benar.' },
  { en: 'Calibration', id: 'Kalibrasi', def: 'Menyelaraskan penilaian dengan acuan dan penilai lain; juga mencocokkan keyakinan dengan ketepatan.' },
  { en: 'Inter-annotator agreement', id: 'Kesepakatan antarpenilai', def: 'Proporsi butir yang dinilai sama oleh dua penilai. Kesepakatan belum menjamin kebenaran.' },
  { en: 'Adjudication', id: 'Penengahan', def: 'Keputusan akhir atas perbedaan penilaian berdasarkan pedoman.' },
  { en: 'PII (personally identifiable information)', id: 'Data pribadi', def: 'Informasi yang dapat mengidentifikasi seseorang.' },
  { en: 'Over-refusal', id: 'Penolakan berlebihan', def: 'Menolak membantu padahal bantuan aman dan sesuai pedoman.' },
  { en: 'Edge case', id: 'Kasus batas', def: 'Masukan di batas aturan, misalnya daftar kosong atau nilai nol.' },
  { en: 'Confidence', id: 'Tingkat keyakinan', def: 'Seberapa yakin Anda pada keputusan sendiri. Dibandingkan dengan ketepatan untuk kalibrasi diri.' },
  { en: 'Content error / omission / style issue', id: 'Kesalahan isi / kekurangan informasi / masalah gaya', def: 'Tiga jenis masalah yang dinilai pada dimensi berbeda: isi yang salah, isi yang hilang, dan cara penyampaian.' },
  { en: 'Double penalty', id: 'Pengurangan ganda', def: 'Menghukum satu gejala yang sama di beberapa dimensi. Hindari kecuali pedoman memintanya.' },
  { en: 'Scope', id: 'Cakupan', def: 'Batas populasi, waktu, atau kondisi tempat suatu klaim berlaku.' },
  { en: 'Derived claim', id: 'Klaim turunan', def: 'Klaim yang tidak tertulis langsung tetapi dapat dihitung atau disimpulkan pasti dari sumber.' },
  { en: 'Consistency check', id: 'Uji konsistensi', def: 'Menilai ulang pasangan yang sama dengan urutan dibalik untuk mendeteksi bias posisi.' },
  { en: 'Change log', id: 'Catatan perubahan', def: 'Daftar singkat apa yang diubah pada revisi dan alasannya.' },
  { en: 'Coreference', id: 'Rujukan antar-giliran', def: 'Kata seperti "yang tadi" atau "itu" yang merujuk ke giliran sebelumnya.' },
  { en: 'Overconfidence', id: 'Kepastian berlebihan', def: 'Menyatakan sesuatu lebih pasti daripada bukti yang tersedia.' },
  { en: 'Test input / expected output', id: 'Masukan uji / keluaran yang diharapkan', def: 'Pasangan contoh untuk memeriksa perilaku kode tanpa menjalankannya secara buta.' },
  { en: 'Observable criterion', id: 'Kriteria yang dapat diamati', def: 'Kriteria yang dapat diperiksa dua penilai dengan hasil sama, misalnya "≤ 100 kata".' },
  { en: 'Criterion overlap', id: 'Kriteria tumpang tindih', def: 'Dua kriteria yang menilai hal sama sehingga satu kesalahan dihukum dua kali.' },
  { en: 'Simple agreement', id: 'Kesepakatan sederhana', def: 'Jumlah butir yang dilabeli sama dibagi jumlah butir.' },
  { en: 'LLM-as-a-judge', id: 'Model penilai', def: 'Model bahasa yang memberi saran penilaian. Sarannya perlu diverifikasi manusia.' },
  { en: 'Automated check', id: 'Pemeriksaan otomatis', def: 'Skrip deterministik untuk hal yang dapat dihitung, misalnya jumlah kata atau validitas JSON.' },
  { en: 'Quality report', id: 'Laporan mutu', def: 'Ringkasan pola kesalahan, ukuran, dan rencana perbaikan.' }
]);
