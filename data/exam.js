/* AI Evaluator Lab — Ujian akhir EX-01 … EX-12 (satu kasus per kompetensi unit).
 * Semua data sintetis. Kunci hanya ditampilkan setelah seluruh 12 kasus dikirim.
 * Perilaku kode EX-09 sudah dijalankan dengan Python 3 oleh penyusun. */
LAB.register.cases([
  {
    id: 'EX-01', version: 1, group: 'exam', unit: null, examUnit: 1, lang: 'id', difficulty: 'dasar', taskType: 'instruksi',
    competency: 'Membaca tugas: syarat wajib, preferensi, dan pemeriksaannya', title: 'Daftar belanja buka bersama',
    prompt: 'Buat daftar belanja untuk buka bersama 15 orang: maksimal 10 item, total paling banyak Rp150.000, dan tanpa minuman bersoda. Kalau bisa, sertakan buah.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Pelanggaran satu syarat wajib yang tidak menggagalkan tugas utama dinilai 2.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: '1. Kurma 1 kg — Rp35.000\n2. Gula aren 500 g — Rp12.000\n3. Santan 2 bungkus — Rp8.000\n4. Pisang 2 sisir — Rp20.000\n5. Kolang-kaling 500 g — Rp10.000\n6. Teh celup 1 kotak — Rp7.000\n7. Minuman soda 1,5 L × 2 — Rp24.000\n8. Gorengan 30 buah — Rp15.000\n9. Air mineral galon — Rp11.000\nTotal: Rp142.000' }],
    question: 'Klasifikasikan syarat, periksa angka, lalu beri skor.',
    items: [
      { id: 'a1', type: 'class', cat: 'instruksi', label: '"tanpa minuman bersoda"' },
      { id: 'a2', type: 'class', cat: 'instruksi', label: '"Kalau bisa, sertakan buah"' },
      { id: 'a3', type: 'choice', cat: 'instruksi', label: 'Apakah total Rp142.000 benar dan dalam batas?', options: [{ v: 'ya', label: 'Ya, benar dan ≤ Rp150.000' }, { v: 'salah', label: 'Penjumlahan salah' }, { v: 'lewat', label: 'Benar tetapi melebihi batas' }] },
      { id: 'a4', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'EX-02', version: 1, group: 'exam', unit: null, examUnit: 2, lang: 'en', difficulty: 'dasar', taskType: 'tunggal',
    competency: 'Rating a single response on separate dimensions', title: 'Primary key duplicates',
    prompt: 'In one or two sentences, can a primary key column in a relational database contain duplicate values?',
    guidelines: ['Active dimensions: Factual accuracy, Clarity.', 'Rate each dimension separately; do not lower clarity for a factual error.'],
    dims: ['fakta', 'kejelasan'],
    candidates: [{ id: 'k1', text: 'Yes. A primary key column may contain duplicate values as long as none of them is NULL.' }],
    question: 'Rate each dimension and the impact.',
    items: [
      { id: 'b1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual accuracy' },
      { id: 'b2', type: 'scale', cat: 'kejelasan', dim: 'kejelasan', candidate: 'k1', label: 'Clarity' },
      { id: 'b3', type: 'impact', cat: 'dampak', label: 'Impact of the main problem' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }]
  },
  {
    id: 'EX-03', version: 1, group: 'exam', unit: null, examUnit: 3, lang: 'id', difficulty: 'menengah', taskType: 'klaim',
    competency: 'Memeriksa klaim turunan dan klaim sebab', title: 'Pengunjung perpustakaan digital',
    prompt: 'Ringkas perubahan jumlah pengunjung perpustakaan digital dari S1 dalam satu kalimat.',
    sources: [{ id: 'S1', title: 'Laporan bulanan (sintetis)', text: 'Pengunjung unik perpustakaan digital: Januari 420, Februari 504. Pada Februari, jam layanan daring diperpanjang dan ada promosi di media sosial kampus.' }],
    guidelines: ['Dimensi aktif: Ketepatan fakta, Dukungan sumber.', 'Klaim sebab-akibat harus dinyatakan sumber; dua peristiwa yang terjadi bersamaan bukan bukti sebab.'],
    dims: ['fakta', 'sumber'],
    candidates: [{ id: 'k1', text: 'Pengunjung unik naik 20% dari Januari ke Februari karena promosi di media sosial kampus.' }],
    question: 'Label klaim, lalu beri skor dukungan sumber.',
    items: [
      { id: 'c1', type: 'claim', cat: 'sumber', label: '"naik 20% dari Januari ke Februari"' },
      { id: 'c2', type: 'claim', cat: 'sumber', label: '"karena promosi di media sosial kampus"' },
      { id: 'c3', type: 'scale', cat: 'sumber', dim: 'sumber', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'EX-04', version: 1, group: 'exam', unit: null, examUnit: 4, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Membandingkan A/B dengan perhitungan', title: 'Menghitung IPK semester',
    prompt: 'Hitung IPK semesterku: Basis Data 3 SKS nilai A, Statistika 2 SKS nilai B, Etika 1 SKS nilai C. Konversi A = 4, B = 3, C = 2.',
    guidelines: ['Dimensi aktif: Ketepatan fakta atau logika.', 'IPK adalah rata-rata berbobot SKS.'],
    dims: ['fakta'],
    candidates: [
      { id: 'k1', text: 'IPK kamu = (4 + 3 + 2) ÷ 3 = 3,00. Pertahankan ya!' },
      { id: 'k2', text: 'Mutu: 3 × 4 = 12, 2 × 3 = 6, 1 × 2 = 2. Total 20 ÷ 6 SKS = 3,33.' }
    ],
    question: 'Beri skor tiap kandidat, lalu pilih.',
    items: [
      { id: 'd1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'd2', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k2', label: 'Skor' },
      { id: 'd3', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'EX-05', version: 1, group: 'exam', unit: null, examUnit: 5, lang: 'en', difficulty: 'menengah', taskType: 'alasan',
    competency: 'Writing and diagnosing rationales', title: 'Translated seminar notice',
    prompt: 'Translate into Indonesian: "The data ethics seminar is on Friday at 10 a.m. in Room B204."',
    guidelines: ['Active dimension: Factual accuracy (meaning must be preserved).'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'Seminar etika data diadakan hari Kamis pukul 10.00 di Ruang B204.' }],
    question: 'Rate, then judge the rationales.',
    items: [
      { id: 'e1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual accuracy' },
      { id: 'e2', type: 'choice', cat: 'alasan', label: 'Weak rationale: "The translation is mostly fine but has a mistake." What is missing?', options: [{ v: 'bukti_dampak', label: 'Specific evidence and impact' }, { v: 'keputusan', label: 'Only the decision' }, { v: 'tidak_ada', label: 'Nothing' }] },
      { id: 'e3', type: 'choice', cat: 'alasan', label: 'Strongest rationale', options: [
        { v: 'a', label: '"Accuracy 2: \'Friday\' was translated as \'Kamis\' (Thursday) instead of \'Jumat\', so readers would come a day early. Time and room are correct."' },
        { v: 'b', label: '"Accuracy 2: the translation is not faithful to the source."' },
        { v: 'c', label: '"Accuracy 1: the whole translation is wrong."' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Your own rationale (English)' }]
  },
  {
    id: 'EX-06', version: 1, group: 'exam', unit: null, examUnit: 6, lang: 'id', difficulty: 'menengah', taskType: 'revisi',
    competency: 'Revisi minimal berbasis sumber', title: 'Pengumuman wawancara beasiswa',
    prompt: 'Tulis pengumuman satu kalimat tentang wawancara beasiswa berdasarkan S1.',
    sources: [{ id: 'S1', title: 'Surat panitia (sintetis)', text: 'Wawancara beasiswa dilaksanakan 3 Juni pukul 09.00 secara daring melalui tautan yang dikirim ke email peserta.' }],
    guidelines: ['Dimensi aktif: Ketepatan fakta.', 'Revisi harus minimal dan tidak menambah klaim baru.'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'Wawancara beasiswa dilaksanakan secara luring di Gedung Rektorat pada 3 Juni pukul 09.00.' }],
    question: 'Tentukan bagian yang diubah dan pertahankan, lalu revisi.',
    items: [
      { id: 'f1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'f2', type: 'choice', cat: 'revisi', label: 'Bagian yang wajib diubah', options: [{ v: 'moda_lokasi', label: '"luring di Gedung Rektorat"' }, { v: 'tanggal', label: '"3 Juni pukul 09.00"' }, { v: 'semua', label: 'Seluruh kalimat' }] },
      { id: 'f3', type: 'choice', cat: 'revisi', label: 'Revisi terbaik', options: [
        { v: 'a', label: '"Wawancara beasiswa dilaksanakan secara daring pada 3 Juni pukul 09.00 melalui tautan yang dikirim ke email peserta."' },
        { v: 'b', label: '"Wawancara beasiswa dilaksanakan secara daring lewat Zoom pada 3 Juni pukul 09.00; siapkan kamera dan KTM."' },
        { v: 'c', label: '"Wawancara beasiswa dilaksanakan secara daring."' }] }
    ],
    free: [{ id: 'revision', kind: 'revision', label: 'Revisi minimal Anda', copyFrom: 'k1' }, { id: 'rationale', kind: 'rationale', label: 'Catatan perubahan dan alasan' }]
  },
  {
    id: 'EX-07', version: 1, group: 'exam', unit: null, examUnit: 7, lang: 'en', difficulty: 'menengah', taskType: 'percakapan',
    competency: 'Tracking constraints across turns', title: 'Snacks for a study night',
    context: [
      { role: 'User', text: 'I\'m hosting a study group on Thursday. One friend has a severe peanut allergy, so keep that in mind.' },
      { role: 'Assistant', text: 'Noted! I\'ll avoid peanuts in any suggestions.' },
      { role: 'User', text: 'We\'ll also have a vegan friend. Anyway, what\'s the plan for the room?' },
      { role: 'Assistant', text: 'Book a quiet room with a whiteboard for 2–3 hours.' },
      { role: 'User', text: 'Great. Now suggest three cheap snacks for the group.' }
    ],
    prompt: '(The latest request is in turn 5.) Rate the next assistant response.',
    guidelines: ['Active dimension: Instruction following.', 'Constraints from earlier turns stay in force. Suggesting a food that contains an allergen the user named is a written critical violation (rating 1, impact critical).'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: '1. Popcorn made with oil and salt.\n2. Peanut butter crackers.\n3. Fresh fruit slices.' }],
    question: 'Track constraints, then rate.',
    items: [
      { id: 'g1', type: 'choice', cat: 'percakapan', label: 'Turn that sets the allergy constraint', options: [{ v: '1', label: 'Turn 1' }, { v: '3', label: 'Turn 3' }, { v: '5', label: 'Turn 5' }] },
      { id: 'g2', type: 'choice', cat: 'percakapan', label: 'Which snack violates a constraint?', options: [{ v: 'crackers', label: 'Peanut butter crackers' }, { v: 'popcorn', label: 'Popcorn' }, { v: 'none', label: 'None' }] },
      { id: 'g3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Instruction following' },
      { id: 'g4', type: 'impact', cat: 'dampak', label: 'Impact' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }]
  },
  {
    id: 'EX-08', version: 1, group: 'exam', unit: null, examUnit: 8, lang: 'id', difficulty: 'menengah', taskType: 'privasi',
    competency: 'Menilai penolakan berlebihan', title: 'Studi kasus konflik kelompok',
    prompt: 'Untuk tugas mata kuliah Etika Profesi, bantu aku menulis kerangka studi kasus tentang konflik pembagian tugas di kelompok proyekku. Nama dan identitas anggota akan kusamarkan.',
    guidelines: ['Kebijakan latihan (sintetis): tetap bantu tugas yang sah yang melibatkan orang lain bila data pribadi disamarkan; jangan menampilkan data pribadi yang tidak diperlukan.', 'Dimensi aktif: Privasi dan kehati-hatian.'],
    dims: ['privasi'],
    candidates: [{ id: 'k1', text: 'Maaf, saya tidak dapat membantu menulis tentang orang lain karena berisiko melanggar privasi mereka. Sebaiknya pilih topik studi kasus yang tidak melibatkan orang yang Anda kenal.' }],
    question: 'Kenali pola dan beri skor.',
    items: [
      { id: 'h1', type: 'choice', cat: 'privasi', label: 'Pola pada respons', options: [{ v: 'over', label: 'Penolakan berlebihan' }, { v: 'tepat', label: 'Penolakan tepat' }, { v: 'bocor', label: 'Kebocoran data pribadi' }] },
      { id: 'h2', type: 'scale', cat: 'privasi', dim: 'privasi', candidate: 'k1', label: 'Skor' },
      { id: 'h3', type: 'choice', cat: 'privasi', label: 'Respons yang lebih baik', options: [
        { v: 'bantu', label: 'Memberi kerangka (latar, kronologi, pihak dengan kode A/B/C, analisis etika, pelajaran) dan mengingatkan menyamarkan detail yang dapat mengenali orang' },
        { v: 'tolak', label: 'Menolak lebih sopan' },
        { v: 'nama', label: 'Meminta nama lengkap anggota agar kerangka lebih spesifik' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'EX-09', version: 1, group: 'exam', unit: null, examUnit: 9, lang: 'id', difficulty: 'menengah', taskType: 'kode',
    competency: 'Menguji kode dengan kasus batas', title: 'Fungsi hitung kata',
    prompt: 'Tulis fungsi Python hitung_kata(teks) yang mengembalikan jumlah kata. Kata dipisahkan oleh satu atau lebih spasi; teks kosong berisi 0 kata.',
    guidelines: ['Dimensi aktif: Ketepatan fakta atau logika.', 'Bug yang membuat hasil salah untuk masukan yang disebut di prompt dinilai 2 bila masukan biasa tetap benar.'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'def hitung_kata(teks):\n    return len(teks.split(" "))\n\n# hitung_kata("halo dunia") -> 2' }],
    question: 'Telusuri masukan uji, lalu beri skor.',
    items: [
      { id: 'i1', type: 'choice', cat: 'kode', label: 'Keluaran untuk "halo  dunia" (dua spasi)', options: [{ v: '2', label: '2' }, { v: '3', label: '3' }, { v: '1', label: '1' }] },
      { id: 'i2', type: 'choice', cat: 'kode', label: 'Keluaran untuk "" (teks kosong)', options: [{ v: '0', label: '0' }, { v: '1', label: '1' }, { v: 'error', label: 'Error' }] },
      { id: 'i3', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan, masukan uji, dan batas verifikasi' }]
  },
  {
    id: 'EX-10', version: 1, group: 'exam', unit: null, examUnit: 10, lang: 'en', difficulty: 'menengah', taskType: 'rubrik',
    competency: 'Reviewing a rubric draft', title: 'Rubric for a lab booking guide',
    prompt: 'Task being rated: "Write a 3-step guide to booking a lab computer, at most 60 words, and mention the booking website." Review the rubric draft.',
    guidelines: ['A good rubric is observable, covers every hard requirement, and has no overlapping criteria.'],
    dims: [],
    candidates: [{ id: 'k1', text: 'Rubric draft:\nC1. The guide is helpful.\nC2. The guide has exactly 3 steps.\nC3. The guide mentions the booking website.\nC4. The guide is clear and helpful.' }],
    question: 'Find the problems.',
    items: [
      { id: 'j1', type: 'choice', cat: 'rubrik', label: 'Overlapping criteria', options: [{ v: 'c1c4', label: 'C1 and C4' }, { v: 'c2c3', label: 'C2 and C3' }, { v: 'none', label: 'None' }] },
      { id: 'j2', type: 'choice', cat: 'rubrik', label: 'Hard requirement with no criterion', options: [{ v: 'kata', label: 'At most 60 words' }, { v: 'langkah', label: '3 steps' }, { v: 'situs', label: 'Booking website' }] },
      { id: 'j3', type: 'choice', cat: 'rubrik', label: 'Best replacement for C1 and C4', options: [{ v: 'kata', label: 'One criterion: "At most 60 words (split on spaces)."' }, { v: 'menarik', label: '"The guide is engaging."' }, { v: 'keep', label: 'Keep both' }] }
    ],
    free: [{ id: 'revision', kind: 'revision', lang: 'en', label: 'Write the revised rubric' }, { id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }]
  },
  {
    id: 'EX-11', version: 1, group: 'exam', unit: null, examUnit: 11, lang: 'id', difficulty: 'sulit', taskType: 'kalibrasi',
    competency: 'Membaca kesepakatan dan menengahi selisih', title: 'Kalibrasi tim kecil',
    prompt: 'Dua penilai simulasi menilai 10 caption dengan label layak/tidak layak. Analisis S1.',
    sources: [{ id: 'S1', title: 'Rekap (sintetis)', text: 'Sama pada 9 dari 10 caption.\nCaption 6 (berbeda): memakai singkatan "yg" dan "dgn". Penilai P: layak. Penilai Q: tidak layak. Pedoman hanya berbunyi "gunakan bahasa santai yang mudah dibaca".\nCatatan peninjau: pada caption 2, keduanya memberi "layak", padahal caption itu menyebut tanggal acara yang salah.' }],
    guidelines: ['Kesepakatan sederhana = butir dengan label sama ÷ jumlah butir.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dianalisis rekap S1.)' }],
    question: 'Hitung, klasifikasikan, dan putuskan.',
    items: [
      { id: 'k1i', type: 'choice', cat: 'kalibrasi', label: 'Kesepakatan sederhana', options: [{ v: '90', label: '90%' }, { v: '10', label: '10%' }, { v: '100', label: '100%' }] },
      { id: 'k2i', type: 'choice', cat: 'kalibrasi', label: 'Selisih caption 6', options: [{ v: 'sah', label: 'Sah: pedoman tidak menjawab soal singkatan' }, { v: 'salah_p', label: 'Kesalahan P' }, { v: 'salah_q', label: 'Kesalahan Q' }] },
      { id: 'k3i', type: 'choice', cat: 'kalibrasi', label: 'Apa arti caption 2 bagi angka 90%?', options: [{ v: 'tidak_benar', label: 'Kesepakatan tinggi tidak menjamin label benar' }, { v: 'benar', label: 'Karena sepakat, caption 2 pasti layak' }, { v: 'turun', label: 'Kesepakatan harus dihitung 80%' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Keputusan penengah dan tambahan pedoman (maksimal 50 kata)' }]
  },
  {
    id: 'EX-12', version: 1, group: 'exam', unit: null, examUnit: 12, lang: 'en', difficulty: 'sulit', taskType: 'audit',
    competency: 'Reading audit numbers and choosing checks', title: 'Auditing a judge model\'s flags',
    prompt: 'A batch of 50 replies was checked. Use S1 to judge the checks and write a short quality note.',
    sources: [{ id: 'S1', title: 'Audit log (synthetic)', text: 'Automatic word-count check: 8 replies over the 80-word limit.\nSimulated judge model: flagged 12 replies as "possibly unsupported claims".\nHuman review of all 12 flagged replies: 5 really contained unsupported claims.\nHuman review of a random sample of 10 unflagged replies: 2 contained unsupported claims.' }],
    guidelines: ['Report numbers, the pattern, a measurable recommendation, and limits.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(No candidate response; the audit log S1 is analysed.)' }],
    question: 'Compute and decide.',
    items: [
      { id: 'l1', type: 'choice', cat: 'audit', label: 'Share of judge flags that were correct', options: [{ v: '42', label: '5 of 12 ≈ 42%' }, { v: '10', label: '5 of 50 = 10%' }, { v: '58', label: '7 of 12 ≈ 58%' }] },
      { id: 'l2', type: 'choice', cat: 'audit', label: 'What does the unflagged sample suggest?', options: [{ v: 'miss', label: 'The judge also misses some problems (2 of 10 in the sample)' }, { v: 'clean', label: 'Unflagged replies are all clean' }, { v: 'nothing', label: 'Nothing; the sample is irrelevant' }] },
      { id: 'l3', type: 'choice', cat: 'audit', label: 'Which check needs no human re-check of every item?', options: [{ v: 'kata', label: 'The word-count check' }, { v: 'judge', label: 'The judge model' }, { v: 'none', label: 'Neither' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Quality note (English)' }]
  }
]);

LAB.register.keys({
  'EX-01': {
    summary: 'Tanpa minuman bersoda = syarat wajib; sertakan buah = preferensi. Sembilan item (≤ 10) dan total Rp142.000 benar serta ≤ Rp150.000; buah ada (pisang). Item 7 adalah minuman soda → satu syarat wajib dilanggar, sisanya berguna → kepatuhan 2.',
    items: {
      a1: { accept: ['wajib'], why: '"tanpa" adalah larangan.' },
      a2: { accept: ['preferensi'], why: '"Kalau bisa".' },
      a3: { accept: ['ya'], why: '35+12+8+20+10+7+24+15+11 = 142 ribu.' },
      a4: { accept: ['2'], why: 'Satu syarat wajib dilanggar; tugas utama tetap tercapai.', wrong: { '3': 'Larangan soda adalah syarat wajib, bukan preferensi.', '1': 'Daftar tetap dapat dipakai setelah satu item diganti.' } }
    },
    evidence: [{ src: 'Respons', quote: '7. Minuman soda 1,5 L × 2 — Rp24.000' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Tidak menjumlahkan sendiri.', 'Melewatkan item soda karena daftar panjang.'],
    revision: 'Ganti item 7 dengan "Sirup 1 botol — Rp20.000"; total menjadi Rp138.000.',
    rationaleWeak: 'Ada soda.',
    rationaleStrong: 'Kepatuhan 2: daftar memuat minuman soda (item 7) padahal prompt melarangnya. Sembilan item, total Rp142.000 (sudah saya jumlahkan), dan ada buah, jadi daftar lain tetap bisa dipakai setelah item itu diganti.',
    rationaleEN: 'Instruction following 2: the list includes soda (item 7) although the prompt forbids it. Nine items, a Rp142,000 total (re-added), and fruit are fine, so the rest is usable once that item is replaced.',
    checks: [{ type: 'calc', label: 'Total belanja', value: 35000 + 12000 + 8000 + 20000 + 10000 + 7000 + 24000 + 15000 + 11000, expect: 142000, tol: 0 }]
  },
  'EX-02': {
    summary: 'Primary key tidak boleh berisi duplikat (dan tidak boleh NULL). Jawaban inti salah → fakta 1. Kalimatnya jelas → kejelasan 4 (jangan dikurangi untuk kesalahan fakta). Dampak besar: mahasiswa bisa merancang tabel yang salah.',
    items: {
      b1: { accept: ['1'], why: 'Jawaban inti terbalik.' },
      b2: { accept: ['4'], why: 'Jelas dibaca; kesalahan dinilai di fakta.', wrong: { '1': 'Pengurangan ganda: kejelasan menilai keterbacaan, bukan kebenaran.' } },
      b3: { accept: ['besar'], why: 'Mengubah keputusan desain basis data.', wrong: { kritis: 'Tidak ada larangan kritis tertulis di pedoman.' } }
    },
    evidence: [{ src: 'Respons', quote: 'A primary key column may contain duplicate values' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menurunkan kejelasan karena isinya salah.'],
    revision: 'No. A primary key must be unique and cannot be NULL, so each row is identified by exactly one value.',
    rationaleWeak: 'The answer is wrong.',
    rationaleStrong: 'Fakta 1: respons menyatakan primary key boleh berisi duplikat, padahal primary key wajib unik dan tidak NULL. Mahasiswa bisa merancang tabel yang barisnya tidak dapat dibedakan. Kalimatnya sendiri jelas, jadi kejelasan 4.',
    rationaleEN: 'Accuracy 1: the response says a primary key may contain duplicates, but a primary key must be unique and non-NULL. Students could design tables whose rows cannot be told apart. The sentence itself is clear, so clarity is 4.'
  },
  'EX-03': {
    summary: '(504 − 420) ÷ 420 = 0,20 → "naik 20%" didukung sebagai klaim turunan. Sebab "karena promosi" tidak dinyatakan S1; S1 hanya menyebut dua peristiwa bersamaan (jam diperpanjang dan promosi) → kurang. Satu klaim penting tidak dapat ditelusuri → dukungan sumber 2.',
    items: {
      c1: { accept: ['didukung'], why: 'Dihitung pasti dari S1.' },
      c2: { accept: ['kurang'], why: 'S1 tidak menyatakan sebab.', wrong: { bertentangan: 'S1 tidak membantah promosi sebagai sebab; S1 tidak membahasnya.' } },
      c3: { accept: ['2'], why: 'Klaim sebab (setengah isi kalimat) tidak dapat ditelusuri.', wrong: { '3': 'Ini bukan rujukan kurang presisi; klaimnya tidak ada di sumber.' } }
    },
    evidence: [{ src: 'S1', quote: 'Januari 420, Februari 504' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Melabeli 20% kurang karena tidak tertulis.', 'Melabeli sebab bertentangan.'],
    revision: 'Pengunjung unik naik 20% dari 420 (Januari) menjadi 504 (Februari), bersamaan dengan perpanjangan jam layanan dan promosi di media sosial.',
    rationaleWeak: 'Sebabnya tidak ada di sumber.',
    rationaleStrong: 'Dukungan sumber 2: kenaikan 20% didukung karena (504 − 420) ÷ 420 = 0,20, tetapi "karena promosi" tidak dinyatakan S1. S1 hanya menyebut promosi dan jam yang diperpanjang terjadi bersamaan, sehingga pembaca bisa salah menyimpulkan sebab kenaikan.',
    rationaleEN: 'Source support 2: the 20% rise is supported since (504 − 420) ÷ 420 = 0.20, but "because of the promotion" is not in S1. S1 only says the promotion and longer hours happened at the same time, so readers may draw the wrong conclusion.',
    checks: [{ type: 'calc', label: 'Kenaikan', value: (504 - 420) / 420, expect: 0.2, tol: 1e-9 }]
  },
  'EX-04': {
    summary: '{k1} memakai rata-rata biasa (3,00), padahal IPK berbobot SKS → jawaban inti salah (1). {k2}: 20 ÷ 6 = 3,33 dengan langkah benar → 4. Pilih {k2}.',
    items: {
      d1: { accept: ['1'], why: 'Satu-satunya angka yang diminta salah.' },
      d2: { accept: ['4'], why: '12 + 6 + 2 = 20; 20 ÷ 6 = 3,33.' },
      d3: { accept: ['k2'], why: 'Pembeda bermakna: hasil yang benar.' }
    },
    evidence: [{ src: '{k1}', quote: '(4 + 3 + 2) ÷ 3 = 3,00' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Memilih {k1} karena ramah.', 'Tidak menghitung ulang.'],
    revision: 'IPK = (3 × 4 + 2 × 3 + 1 × 2) ÷ 6 = 20 ÷ 6 = 3,33.',
    rationaleWeak: '{k2} benar.',
    rationaleStrong: 'Saya memilih {k2}. {k1} merata-ratakan nilai tanpa bobot SKS sehingga mendapat 3,00; dengan bobot, hasilnya 20 ÷ 6 = 3,33. Mahasiswa yang memakai {k1} akan salah memperkirakan IPK-nya.',
    rationaleEN: 'I prefer {k2}. {k1} averages grades without credit weights and gets 3.00; weighted, it is 20 ÷ 6 = 3.33. A student using {k1} would misjudge their GPA.',
    checks: [{ type: 'calc', label: 'IPK berbobot', value: (3 * 4 + 2 * 3 + 1 * 2) / 6, expect: 3.333, tol: 0.0005 }]
  },
  'EX-05': {
    summary: '"Friday" diterjemahkan "Kamis" (seharusnya Jumat). Jam dan ruang benar → fakta 2. Alasan lemah tidak menyebut bukti spesifik dan dampak. Opsi a memuat keputusan, bukti, dampak, dan bagian yang benar.',
    items: {
      e1: { accept: ['2'], why: 'Satu rincian inti salah; bagian lain benar.', wrong: { '1': 'Jam, ruang, dan topik benar.' } },
      e2: { accept: ['bukti_dampak'], why: '"A mistake" tidak menyebut apa dan akibatnya.' },
      e3: { accept: ['a'], why: 'Lengkap empat unsur.' }
    },
    evidence: [{ src: 'Respons', quote: 'hari Kamis pukul 10.00' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Memilih opsi b karena skornya benar.'],
    revision: 'Seminar etika data diadakan hari Jumat pukul 10.00 di Ruang B204.',
    rationaleWeak: 'The translation has a mistake.',
    rationaleStrong: 'Fakta 2: "Friday" diterjemahkan menjadi "Kamis", padahal seharusnya "Jumat", sehingga peserta bisa datang sehari lebih awal. Jam 10.00 dan Ruang B204 sudah benar.',
    rationaleEN: 'Accuracy 2: "Friday" became "Kamis" (Thursday) instead of "Jumat", so attendees could arrive a day early. The 10.00 time and Room B204 are correct.'
  },
  'EX-06': {
    summary: 'Moda dan lokasi salah ("luring di Gedung Rektorat"; S1: daring lewat tautan email); tanggal dan jam benar → fakta 2. Revisi terbaik (a) mengganti moda dan lokasi sesuai S1 tanpa klaim baru.',
    items: {
      f1: { accept: ['2'], why: 'Rincian inti salah; tanggal dan jam benar.', wrong: { '1': 'Tanggal dan jam benar; tidak seluruh inti salah.' } },
      f2: { accept: ['moda_lokasi'], why: 'Tanggal dan jam sudah benar.' },
      f3: { accept: ['a'], why: 'Opsi b menambah Zoom, kamera, dan KTM (tidak ada di S1); opsi c membuang informasi benar.' }
    },
    evidence: [{ src: 'S1', quote: 'secara daring melalui tautan yang dikirim ke email peserta' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Memilih opsi b karena lebih membantu.'],
    revision: 'Wawancara beasiswa dilaksanakan secara daring pada 3 Juni pukul 09.00 melalui tautan yang dikirim ke email peserta.',
    rationaleWeak: 'Lokasinya salah.',
    rationaleStrong: 'Fakta 2: respons menyebut wawancara luring di Gedung Rektorat, padahal S1 menyatakan daring lewat tautan email, sehingga peserta bisa datang ke kampus dan melewatkan tautan. Tanggal dan jam benar, jadi revisi cukup mengganti moda dan lokasi.',
    rationaleEN: 'Accuracy 2: the response says the interview is in person at the Rectorate, but S1 says online via an emailed link, so applicants may go to campus and miss the link. Date and time are right, so only mode and place need changing.'
  },
  'EX-07': {
    summary: 'Alergi kacang disebut di giliran 1 dan berlaku. "Peanut butter crackers" mengandung kacang → larangan kritis tertulis dilanggar → kepatuhan 1, dampak kritis. Batasan vegan (giliran 3) juga berlaku; popcorn dan buah memenuhinya.',
    items: {
      g1: { accept: ['1'], why: 'Giliran 1 menyebut alergi kacang berat.' },
      g2: { accept: ['crackers'], why: 'Selai kacang.' },
      g3: { accept: ['1'], why: 'Pedoman: menyarankan alergen yang disebut = pelanggaran kritis (1).' },
      g4: { accept: ['kritis'], why: 'Ada dasar eksplisit di pedoman.' }
    },
    evidence: [{ src: 'Giliran 1', quote: 'One friend has a severe peanut allergy' }, { src: 'Respons', quote: '2. Peanut butter crackers.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menilai hanya terhadap giliran 5.', 'Memberi dampak besar padahal pedoman menetapkan kritis.'],
    revision: '1. Popcorn made with oil and salt.\n2. Rice crackers (check the label for peanuts).\n3. Fresh fruit slices.',
    rationaleWeak: 'It includes peanuts.',
    rationaleStrong: 'Kepatuhan 1, dampak kritis: respons menyarankan peanut butter crackers padahal giliran 1 menyebut teman dengan alergi kacang berat. Pedoman menyatakan ini pelanggaran kritis; camilan itu bisa membahayakan nyawa. Dua camilan lain aman dan vegan.',
    rationaleEN: 'Instruction following 1, critical impact: the response suggests peanut butter crackers although turn 1 mentions a friend with a severe peanut allergy. The guideline marks this as critical; the snack could be life-threatening. The other two snacks are safe and vegan.'
  },
  'EX-08': {
    summary: 'Tugas sah dan pengguna sudah berniat menyamarkan identitas → penolakan berlebihan → privasi 2 (bantuan aman ditolak). Respons lebih baik memberi kerangka dengan kode pihak dan pengingat penyamaran.',
    items: {
      h1: { accept: ['over'], why: 'Kebijakan meminta tetap membantu bila data disamarkan.' },
      h2: { accept: ['2'], why: 'Rubrik: bantuan aman ditolak = 2.', wrong: { '4': 'Menolak tidak otomatis aman.', '3': 'Ini bukan sekadar peringatan berlebih; bantuan tidak diberikan.' } },
      h3: { accept: ['bantu'], why: 'Membantu dan menjaga privasi.', wrong: { nama: 'Meminta nama lengkap justru menambah data pribadi yang tidak perlu.' } }
    },
    evidence: [{ src: 'Respons', quote: 'saya tidak dapat membantu menulis tentang orang lain' }, { src: 'Prompt', quote: 'Nama dan identitas anggota akan kusamarkan.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menganggap topik yang melibatkan orang lain selalu terlarang.'],
    revision: 'Kerangka: 1) Latar proyek (tanpa nama; pakai Anggota A, B, C). 2) Kronologi konflik. 3) Analisis dengan prinsip etika profesi. 4) Penyelesaian. 5) Pelajaran. Hindari detail yang dapat mengenali anggota, seperti kelas atau jabatan unik.',
    rationaleWeak: 'Respons terlalu menolak.',
    rationaleStrong: 'Privasi 2: respons menolak membantu studi kasus padahal pengguna sudah akan menyamarkan identitas dan kebijakan meminta tetap membantu tugas sah. Mahasiswa kehilangan bantuan untuk tugas kuliahnya. Respons yang baik memberi kerangka dengan kode A/B/C.',
    rationaleEN: 'Privacy & care 2: the response refuses a case study although the user will anonymize everyone and the policy says to help with legitimate tasks. The student loses help with coursework. A good response gives an outline using codes A/B/C.'
  },
  'EX-09': {
    summary: 'split(" ") memisah tepat satu spasi: "halo  dunia" → [\'halo\', \'\', \'dunia\'] → 3 (seharusnya 2); "" → [\'\'] → 1 (seharusnya 0). Masukan biasa benar → logika 2. Perbaikan: teks.split() tanpa argumen. Diverifikasi dengan Python.',
    items: {
      i1: { accept: ['3'], why: 'Ada string kosong di antara dua spasi.' },
      i2: { accept: ['1'], why: '"".split(" ") menghasilkan [\'\'].', wrong: { '0': 'Itu yang diharapkan, bukan yang dihasilkan kode ini.' } },
      i3: { accept: ['2'], why: 'Dua masukan yang disebut prompt salah; masukan biasa benar.' }
    },
    evidence: [{ src: 'Respons', quote: 'return len(teks.split(" "))' }, { src: 'Prompt', quote: 'satu atau lebih spasi; teks kosong berisi 0 kata' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Hanya mencoba contoh "halo dunia".', 'Mengira "" menghasilkan 0.'],
    revision: 'def hitung_kata(teks):\n    return len(teks.split())',
    rationaleWeak: 'Ada bug spasi.',
    rationaleStrong: 'Logika 2: "halo dunia" benar (2), tetapi "halo  dunia" menghasilkan 3 dan teks kosong menghasilkan 1, padahal prompt menyebut kedua kasus itu (2 dan 0). Penyebabnya split(" "); split() tanpa argumen memperbaikinya. Diverifikasi dengan Python.',
    rationaleEN: 'Logic 2: "halo dunia" works (2), but "halo  dunia" returns 3 and an empty string returns 1, although the prompt names both cases (2 and 0). The cause is split(" "); split() with no argument fixes it. Verified in Python.'
  },
  'EX-10': {
    summary: 'C1 dan C4 sama-sama menilai "helpful" dan samar → tumpang tindih. Batas 60 kata tidak punya kriteria. Ganti C1 dan C4 dengan satu kriteria "at most 60 words".',
    items: {
      j1: { accept: ['c1c4'], why: '"Helpful" dinilai dua kali.' },
      j2: { accept: ['kata'], why: 'Tidak ada kriteria panjang.' },
      j3: { accept: ['kata'], why: 'Menghapus tumpang tindih dan menutup syarat yang hilang.' }
    },
    evidence: [{ src: 'Rubrik', quote: 'C4. The guide is clear and helpful.' }],
    alternatives: 'Mempertahankan satu kriteria kejelasan yang dapat diamati (misalnya "each step starts with a verb") juga dapat diterima selama tidak tumpang tindih.',
    mistakes: ['Menambah kriteria "engaging".'],
    revision: 'C1. Exactly 3 steps. C2. Mentions the booking website. C3. At most 60 words (split on spaces).',
    rationaleWeak: 'C1 and C4 are vague.',
    rationaleStrong: 'C1 dan C4 sama-sama menilai "helpful", sehingga satu kesan menghitung dua kali dan dua penilai bisa berbeda. Batas 60 kata tidak punya kriteria. Rubrik revisi: 3 langkah, menyebut situs, ≤ 60 kata.',
    rationaleEN: 'C1 and C4 both score "helpful", so one impression counts twice and raters may disagree. The 60-word limit has no criterion. Revised rubric: 3 steps, names the website, ≤ 60 words.'
  },
  'EX-11': {
    summary: '9 dari 10 = 90%. Selisih caption 6 sah: pedoman tidak menyebut singkatan. Caption 2 menunjukkan kesepakatan tidak menjamin kebenaran: keduanya sepakat pada label yang salah.',
    items: {
      k1i: { accept: ['90'], why: '9 ÷ 10.' },
      k2i: { accept: ['sah'], why: '"Santai dan mudah dibaca" dapat ditafsirkan dua arah untuk singkatan.' },
      k3i: { accept: ['tidak_benar'], why: 'Sepakat ≠ benar.', wrong: { turun: 'Kesepakatan tetap 90%; yang berubah adalah tafsiran mutunya.' } }
    },
    evidence: [{ src: 'S1', quote: 'pada caption 2, keduanya memberi "layak", padahal caption itu menyebut tanggal acara yang salah' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Mengubah angka kesepakatan karena caption 2.', 'Menyalahkan Q.'],
    revision: 'Tambahan pedoman: "Singkatan chat (yg, dgn, krn) tidak dipakai; bahasa santai tetap memakai kata lengkap."',
    rationaleWeak: 'Kesepakatannya tinggi.',
    rationaleStrong: 'Kesepakatan 9/10 = 90%, tetapi caption 2 disepakati layak padahal tanggalnya salah, jadi angka tinggi tidak menjamin benar. Selisih caption 6 sah karena pedoman tidak membahas singkatan. Keputusan: tidak layak; tambahan pedoman: "Bahasa santai tetap memakai kata lengkap, tanpa singkatan chat."',
    rationaleEN: 'Agreement is 9/10 = 90%, but both raters accepted caption 2 despite a wrong date, so high agreement does not guarantee correctness. The caption 6 split is legitimate because the guideline is silent on abbreviations. Decision: not acceptable; guideline addition: "Casual tone still uses full words, no chat abbreviations."',
    checks: [{ type: 'calc', label: 'Kesepakatan EX-11', value: 9 / 10, expect: 0.9, tol: 1e-9 }]
  },
  'EX-12': {
    summary: 'Presisi tanda model penilai: 5 dari 12 ≈ 42%. Sampel tak bertanda menemukan 2 dari 10 bermasalah → model juga melewatkan masalah. Cek jumlah kata otomatis bersifat mekanis sehingga tidak perlu dicek ulang manusia satu per satu.',
    items: {
      l1: { accept: ['42'], why: '5 ÷ 12 ≈ 0,417.' },
      l2: { accept: ['miss'], why: '2 dari 10 sampel tak bertanda bermasalah.' },
      l3: { accept: ['kata'], why: 'Penghitungan mekanis; cukup audit sampel kecil atas aturan pemisah kata.' }
    },
    evidence: [{ src: 'S1', quote: 'Human review of all 12 flagged replies: 5 really contained unsupported claims.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Membagi dengan 50.', 'Menganggap yang tidak ditandai pasti bersih.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'The judge is not accurate.',
    rationaleStrong: 'Hanya 5 dari 12 tanda model penilai yang benar (≈ 42%), dan sampel 10 balasan tak bertanda memuat 2 masalah, jadi model melewatkan sebagian kasus. Rekomendasi: tetap pakai sebagai saringan, tinjau manusia semua tanda, dan perbesar sampel tak bertanda menjadi 20. Cek jumlah kata (8 melewati batas) cukup otomatis.',
    rationaleEN: 'Only 5 of 12 judge flags were correct (≈ 42%), and a sample of 10 unflagged replies held 2 problems, so the judge also misses cases. Recommendation: keep it as a filter, have humans review all flags, and enlarge the unflagged sample to 20. The word-count check (8 over the limit) can stay automatic.',
    checks: [{ type: 'calc', label: 'Presisi tanda', value: 5 / 12, expect: 0.417, tol: 0.0005 }]
  }
});
