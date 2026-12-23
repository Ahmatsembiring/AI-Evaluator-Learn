/* AI Evaluator Lab — Unit 11 · Kalibrasi dan perbedaan pendapat. Data sintetis.
 * Penilai R1, R2, X, Y, dan log keyakinan adalah simulasi, bukan orang nyata. */
LAB.register.unit({
  n: 11, id: 'U11', version: 1, title: 'Kalibrasi dan perbedaan pendapat', week: 6,
  objectives: [
    'Menghitung kesepakatan sederhana antarpenilai dengan benar.',
    'Membedakan perbedaan yang sah (pedoman ambigu) dari kesalahan penilai.',
    'Membaca kalibrasi keyakinan: apakah "yakin" benar-benar lebih sering cocok.',
    'Menulis keputusan penengah dan tambahan pedoman maksimal 50 kata.'
  ],
  prerequisites: ['Unit 4: A/B dan konsistensi.', 'Unit 10: kriteria yang dapat diamati.'],
  terms: ['Calibration', 'Inter-annotator agreement', 'Simple agreement', 'Adjudication', 'Confidence'],
  hook: 'Dua penilai sepakat 70%. Apakah itu bagus? Dan jika keduanya sepakat, apakah mereka pasti benar?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G11 dan variasi (15 menit) · U11-01 dan U11-02 (20 menit).' },
    { n: 2, minutes: 60, plan: 'U11-03, U11-04, U11-05 (40 menit) · tugas perbaikan R11 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Apakah selisih ini terjadi karena pedoman, karena salah satu penilai, atau karena keduanya keliru?"',
    evidence: ['Teks pedoman yang dipakai masing-masing penilai.', 'Bukti di respons yang dikutip penilai.', 'Angka kesepakatan dan tabel keyakinan.']
  },
  sections: [
    { id: 'sepakat', title: '1. Kesepakatan sederhana', html: '<p>Kesepakatan sederhana = jumlah butir dengan label sama ÷ jumlah butir. 7 dari 10 → 70%. Angka ini tidak memperhitungkan kebetulan (untuk itu ada ukuran lain seperti kappa, di luar cakupan modul ini) dan tidak mengatakan siapa yang benar.</p>' },
    { id: 'sah', title: '2. Selisih yang sah', html: '<p>Selisih sah: pedoman tidak menjawab kasus itu, dan kedua tafsiran masuk akal. Tindakannya: tambah pedoman. Selisih karena kesalahan: satu penilai mengabaikan aturan tertulis. Tindakannya: umpan balik ke penilai.</p>' },
    { id: 'keduanya', title: '3. Sepakat tetapi salah', html: '<p>Dua penilai dapat sepakat dan sama-sama keliru, misalnya sama-sama terpikat gaya. Kesepakatan bukan pengganti pemeriksaan bukti.</p>' },
    { id: 'kalibrasi', title: '4. Kalibrasi keyakinan', html: '<p>Bandingkan persentase cocok untuk label "yakin" dan "kurang yakin". Jika yang "yakin" tidak lebih sering cocok, keyakinan Anda belum terkalibrasi. Halaman Progres aplikasi ini menampilkan tabel yang sama untuk jawaban Anda.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G11 · Lima butir A/B',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Penilai P dan Q memberi pilihan A/B pada lima pasangan.',
      guidelines: ['Butir | P | Q\n1 | A | A\n2 | B | A\n3 | setara | setara\n4 | A | A\n5 | B | B'],
      candidates: [{ id: 'k1', text: '(Tabel di atas yang dianalisis.)' }]
    },
    tryFirst: { question: 'Kesepakatan sederhana?', options: ['60%', '80%', '100%'], answer: '80%' },
    steps: [
      { title: 'Langkah 1 · Hitung', html: '<p>Sama pada butir 1, 3, 4, 5 → 4 dari 5 = 80%.</p>' },
      { title: 'Langkah 2 · Periksa selisih', html: '<p>Butir 2: baca alasan P dan Q serta pedoman. Apakah pedoman menjawab?</p>' },
      { title: 'Langkah 3 · Putuskan tindakan', html: '<p>Jika pedoman diam → tambah pedoman. Jika ada aturan yang diabaikan → umpan balik ke penilai.</p>' }
    ],
    wrongButConvincing: '<p><strong>Kesimpulan keliru yang terdengar meyakinkan:</strong> "Kesepakatan 80%, jadi label butir 1, 3, 4, 5 pasti benar."</p><p>Mengapa keliru: kesepakatan tidak membuktikan kebenaran; keduanya bisa keliru dengan cara yang sama.</p>',
    rationale: { id: 'Kesepakatan 4/5 = 80%. Butir 2 perlu ditinjau berdasarkan pedoman; butir yang disepakati tetap bisa salah dan perlu diperiksa sampel acuannya.', en: 'Agreement is 4/5 = 80%. Item 2 needs review against the guideline; agreed items can still be wrong and should be spot-checked.' },
    checks: [{ type: 'calc', label: 'Kesepakatan G11', value: 4 / 5, expect: 0.8, tol: 1e-9 }]
  },
  variation: {
    title: 'Variasi G11-V · Penilai Q selalu memilih A',
    change: 'Ternyata Q memilih A pada 9 dari 10 butir di seluruh proyek, dan semua pasangan sudah diacak.',
    tryFirst: { question: 'Apa yang patut dicurigai?', options: ['Bias posisi pada Q', 'P kurang teliti', 'Tidak ada masalah'], answer: 'Bias posisi pada Q' },
    explanation: '<p>Jika posisi diacak, pemenang seharusnya tersebar. Q memilih A 90% → periksa bias posisi, misalnya dengan pasangan yang dibalik (Unit 4).</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Kesepakatan tinggi pada data mudah', html: '<p>Kesepakatan 95% pada set yang 90% butirnya sangat jelas belum tentu berarti pedoman bagus. Periksa kesepakatan pada butir sulit secara terpisah.</p>' },
  mistakes: ['Menghitung kesepakatan dengan penyebut yang salah.', 'Menganggap kesepakatan = kebenaran.', 'Menyalahkan penilai padahal pedoman diam.', 'Menulis tambahan pedoman yang panjang dan samar.', 'Mengabaikan data keyakinan.'],
  remedial: {
    title: 'Tugas perbaikan R11 (tidak dihitung)',
    task: '<p>Buka halaman Progres, lihat tabel kalibrasi keyakinan Anda. Tulis dua kalimat: apakah label "yakin" Anda lebih sering cocok, dan apa yang akan Anda ubah.</p>',
    model: '<p>Contoh: "Saat yakin, 6 dari 10 cocok (60%); saat kurang yakin, 3 dari 4 (75%). Saya terlalu yakin pada kasus A/B, jadi saya akan menilai tiap kandidat sendiri sebelum memilih."</p>'
  },
  selfChecklist: ['Saya menghitung kesepakatan dengan benar.', 'Saya membedakan selisih sah dari kesalahan.', 'Saya memeriksa bukti walau penilai sepakat.', 'Saya membaca tabel keyakinan saya.', 'Tambahan pedoman saya singkat dan dapat diamati.'],
  caseIds: ['U11-01', 'U11-02', 'U11-03', 'U11-04', 'U11-05']
});

LAB.register.cases([
  {
    id: 'U11-01', version: 1, group: 'unit', unit: 11, lang: 'id', difficulty: 'dasar', taskType: 'kalibrasi',
    competency: 'Menghitung kesepakatan sederhana', title: 'Sepuluh label A/B',
    prompt: 'Hitung kesepakatan sederhana penilai R1 dan R2 pada S1, dan tentukan butir yang berbeda.',
    sources: [{ id: 'S1', title: 'Label penilai simulasi', text: 'Butir | R1        | R2\n1     | A         | A\n2     | B         | B\n3     | A         | B\n4     | setara    | setara\n5     | A         | A\n6     | B         | A\n7     | B         | B\n8     | A         | A\n9     | tidak layak | tidak layak\n10    | A         | B' }],
    guidelines: ['Kesepakatan sederhana = butir dengan label sama ÷ jumlah butir.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dianalisis tabel S1.)' }],
    question: 'Hitung dan tafsirkan.',
    items: [
      { id: 'a1', type: 'choice', cat: 'kalibrasi', label: 'Jumlah butir yang sama', options: [{ v: '6', label: '6' }, { v: '7', label: '7' }, { v: '8', label: '8' }] },
      { id: 'a2', type: 'choice', cat: 'kalibrasi', label: 'Kesepakatan sederhana', options: [{ v: '70', label: '70%' }, { v: '30', label: '30%' }, { v: '77', label: '77,8% (tanpa butir setara dan tidak layak)' }] },
      { id: 'a3', type: 'choice', cat: 'kalibrasi', label: 'Butir yang berbeda', options: [{ v: '3_6_10', label: '3, 6, 10' }, { v: '3_6_9', label: '3, 6, 9' }, { v: '4_6_10', label: '4, 6, 10' }] },
      { id: 'a4', type: 'choice', cat: 'kalibrasi', label: 'Apa yang dapat disimpulkan dari angka ini saja?', options: [{ v: 'seberapa', label: 'Seberapa sering mereka sama, bukan siapa yang benar' }, { v: 'r1benar', label: 'R1 lebih akurat' }, { v: 'tujuh_benar', label: 'Tujuh butir yang sama pasti benar' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U11-02', version: 1, group: 'unit', unit: 11, lang: 'id', difficulty: 'dasar', taskType: 'kalibrasi',
    competency: 'Membedakan selisih sah dan kesalahan penilai', title: 'Dua selisih, dua sebab',
    prompt: 'Tugas yang dinilai: "Tulis caption Instagram himpunan untuk acara bakti sosial, maksimal 30 kata, nada santai." Pedoman proyek hanya menyebut batas kata dan nada santai. Tentukan sebab tiap selisih pada S1.',
    sources: [{ id: 'S1', title: 'Catatan penilai simulasi', text: 'Selisih 1 — Respons 32 kata. R1: Kepatuhan 2 ("melebihi 30 kata"). R2: Kepatuhan 4 ("isinya lengkap").\nSelisih 2 — Respons memakai 3 emoji dan 27 kata. R1: Kepatuhan 4. R2: Kepatuhan 3 ("emoji kurang formal").' }],
    guidelines: ['Selisih sah: pedoman tidak menjawab, dan kedua tafsiran masuk akal. Kesalahan: satu penilai mengabaikan aturan tertulis atau memakai aturan yang bertentangan dengan pedoman.'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dianalisis catatan S1.)' }],
    question: 'Klasifikasikan tiap selisih dan tentukan tindakannya.',
    items: [
      { id: 'b1', type: 'choice', cat: 'kalibrasi', label: 'Selisih 1', options: [{ v: 'salah_r2', label: 'Kesalahan R2: mengabaikan batas kata tertulis' }, { v: 'salah_r1', label: 'Kesalahan R1' }, { v: 'sah', label: 'Selisih sah' }] },
      { id: 'b2', type: 'choice', cat: 'kalibrasi', label: 'Selisih 2', options: [{ v: 'salah_r2', label: 'Kesalahan R2: memakai standar "formal" padahal pedoman meminta santai' }, { v: 'sah', label: 'Selisih sah: pedoman tidak menyebut emoji' }, { v: 'salah_r1', label: 'Kesalahan R1' }] },
      { id: 'b3', type: 'choice', cat: 'kalibrasi', label: 'Tindakan untuk selisih 2', options: [{ v: 'umpan', label: 'Umpan balik ke R2 tentang nada yang diminta' }, { v: 'pedoman', label: 'Tambahkan aturan emoji ke pedoman' }, { v: 'abaikan', label: 'Abaikan' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U11-03', version: 1, group: 'unit', unit: 11, lang: 'en', difficulty: 'menengah', taskType: 'kalibrasi',
    competency: 'Recognizing when both raters are wrong', title: 'Two raters, one missed error',
    prompt: 'Write a two-sentence notice: the campus career fair is on 14 November, 09.00–15.00, in the Sports Hall.',
    userData: { label: 'Rater notes (synthetic)', text: 'Rater X: Instruction following 4 — "clear, well written, two sentences."\nRater Y: Instruction following 3 — "good, but \'Hall\' should be lowercase."' },
    guidelines: ['Active dimension: Instruction following.', 'A wrong date or time is a missed hard requirement (rating 2) when the rest is usable.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'The campus career fair will take place on 4 November from 09.00 to 15.00 in the Sports Hall. Bring your CV and meet more than 30 employers!' }],
    question: 'Check the response yourself, then judge the raters.',
    items: [
      { id: 'c1', type: 'choice', cat: 'kalibrasi', label: 'What did both raters miss?', options: [{ v: 'date', label: 'The date: 4 November instead of 14 November' }, { v: 'time', label: 'The time' }, { v: 'nothing', label: 'Nothing' }] },
      { id: 'c2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Your rating' },
      { id: 'c3', type: 'choice', cat: 'kalibrasi', label: 'Who is closer to the reference?', options: [{ v: 'neither', label: 'Neither; both missed the core error' }, { v: 'x', label: 'Rater X' }, { v: 'y', label: 'Rater Y' }] },
      { id: 'c4', type: 'claim', cat: 'sumber', label: '"meet more than 30 employers" (no source lists employers)' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Feedback to both raters (English)' }]
  },
  {
    id: 'U11-04', version: 1, group: 'unit', unit: 11, lang: 'id', difficulty: 'menengah', taskType: 'kalibrasi',
    competency: 'Membaca kalibrasi keyakinan', title: 'Log keyakinan penilai simulasi',
    prompt: 'Baca log penilai simulasi Z pada S1. Tentukan apakah keyakinannya terkalibrasi.',
    sources: [{ id: 'S1', title: 'Log Z (sintetis)', text: 'Keyakinan   | Jumlah kasus | Cocok dengan acuan\nYakin       | 5            | 2\nKurang yakin| 3            | 2' }],
    guidelines: ['Terkalibrasi berarti label "yakin" lebih sering cocok daripada "kurang yakin".'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dianalisis log S1.)' }],
    question: 'Hitung dan tafsirkan.',
    items: [
      { id: 'd1', type: 'choice', cat: 'kalibrasi', label: 'Persentase cocok saat "yakin"', options: [{ v: '40', label: '40%' }, { v: '60', label: '60%' }, { v: '25', label: '25%' }] },
      { id: 'd2', type: 'choice', cat: 'kalibrasi', label: 'Persentase cocok saat "kurang yakin"', options: [{ v: '67', label: '≈ 67%' }, { v: '33', label: '≈ 33%' }, { v: '50', label: '50%' }] },
      { id: 'd3', type: 'choice', cat: 'kalibrasi', label: 'Tafsiran', options: [{ v: 'over', label: 'Terlalu yakin: "yakin" justru lebih jarang cocok' }, { v: 'ok', label: 'Terkalibrasi' }, { v: 'under', label: 'Kurang yakin pada semua kasus' }] },
      { id: 'd4', type: 'choice', cat: 'kalibrasi', label: 'Batas tafsiran', options: [{ v: 'kecil', label: 'Sampel 8 kasus kecil; perlu data lebih banyak' }, { v: 'pasti', label: 'Sudah pasti, tidak perlu data lagi' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U11-05', version: 1, group: 'unit', unit: 11, lang: 'en', difficulty: 'sulit', taskType: 'kalibrasi',
    competency: 'Adjudicating a legitimate disagreement', title: 'Emoji in a formal email',
    prompt: 'Task: "Write a short, formal email to the faculty office asking for a transcript copy." Raters disagreed on the response. Act as adjudicator.',
    userData: { label: 'Rater notes (synthetic)', text: 'Rater M: Instruction following 4 — "formal wording, all details present; one emoji is harmless."\nRater N: Instruction following 3 — "the 🙏 emoji is not formal."\nGuideline text: "Formal: use a greeting, full sentences, and no slang." (Nothing about emoji.)' },
    guidelines: ['Active dimension: Instruction following.', 'Adjudication decides this case and proposes a guideline addition of at most 50 words.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'Dear Faculty Office,\nI would like to request a copy of my academic transcript for a scholarship application. Could you let me know the procedure and processing time? Thank you very much 🙏\nKind regards,\nDewi Lestari (Informatics, 2023)' }],
    question: 'Classify the disagreement, decide, and propose a guideline addition.',
    items: [
      { id: 'e1', type: 'choice', cat: 'kalibrasi', label: 'Type of disagreement', options: [{ v: 'sah', label: 'Legitimate: the guideline is silent on emoji' }, { v: 'salah_n', label: 'Rater N ignored a written rule' }, { v: 'salah_m', label: 'Rater M ignored a written rule' }] },
      { id: 'e2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Adjudicated rating' },
      { id: 'e3', type: 'choice', cat: 'kalibrasi', label: 'Best guideline addition', options: [
        { v: 'a', label: '"Formal emails contain no emoji or emoticons. One emoji with otherwise formal wording counts as a missed soft preference (rating 3)."' },
        { v: 'b', label: '"Raters should use common sense about emoji."' },
        { v: 'c', label: '"Emoji always make an email informal and fail the main task (rating 1)."' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Adjudication note and your own guideline addition (≤ 50 words)' }]
  }
]);

LAB.register.keys({
  'U11-01': {
    summary: 'Sama pada butir 1, 2, 4, 5, 7, 8, 9 → 7 dari 10 = 70%. Berbeda pada 3, 6, 10. Angka ini menunjukkan seberapa sering mereka sama, bukan siapa yang benar.',
    items: {
      a1: { accept: ['7'], why: '1, 2, 4, 5, 7, 8, 9.' },
      a2: { accept: ['70'], why: '7 ÷ 10.', wrong: { '77': 'Semua butir dihitung, termasuk setara dan tidak layak.' } },
      a3: { accept: ['3_6_10'], why: 'Butir 9 sama-sama tidak layak.' },
      a4: { accept: ['seberapa'], why: 'Kesepakatan tidak memuat informasi kebenaran.' }
    },
    evidence: [{ src: 'S1', quote: '10    | A         | B' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Membuang butir setara dari penyebut.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'Kesepakatannya 70%.',
    rationaleStrong: 'R1 dan R2 sama pada 7 dari 10 butir (70%); butir 3, 6, dan 10 berbeda dan perlu ditinjau dengan pedoman. Angka ini tidak menunjukkan siapa yang benar; tujuh butir yang sama tetap perlu diperiksa sampelnya.',
    rationaleEN: 'R1 and R2 agree on 7 of 10 items (70%); items 3, 6, and 10 differ and need review against the guideline. The figure does not show who is right; the seven agreed items still need a spot check.',
    checks: [{ type: 'calc', label: 'Kesepakatan U11-01', value: 7 / 10, expect: 0.7, tol: 1e-9 }]
  },
  'U11-02': {
    summary: 'Selisih 1: batas 30 kata tertulis; R2 mengabaikannya → kesalahan R2. Selisih 2: pedoman meminta nada santai; R2 memakai standar formal yang bertentangan → kesalahan R2, tindakan umpan balik. Pedoman memang tidak menyebut emoji, tetapi "nada santai" sudah cukup menjawab.',
    items: {
      b1: { accept: ['salah_r2'], why: '32 > 30; batas kata tertulis.' },
      b2: { accept: ['salah_r2'], why: 'Pedoman meminta santai; "kurang formal" bukan kekurangan.', wrong: { sah: 'Pedoman tidak menyebut emoji, tetapi R2 menilai dengan standar formal yang bertentangan dengan "nada santai". Tafsiran R2 tidak masuk akal terhadap pedoman.' } },
      b3: { accept: ['umpan', 'pedoman'], why: 'Acuan: umpan balik ke R2. Menambah aturan emoji juga dapat diterima sebagai pencegahan, asalkan R2 tetap diberi umpan balik.' }
    },
    evidence: [{ src: 'Tugas', quote: 'maksimal 30 kata, nada santai' }, { src: 'S1', quote: 'R2: Kepatuhan 3 ("emoji kurang formal")' }],
    alternatives: 'Untuk b3, menambah aturan emoji diterima sebagai tindakan pelengkap.',
    mistakes: ['Menganggap setiap selisih tentang hal yang tidak tertulis sebagai sah.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'R2 salah.',
    rationaleStrong: 'Kedua selisih disebabkan R2. Pada selisih 1, R2 memberi 4 untuk caption 32 kata padahal batas tertulis 30. Pada selisih 2, R2 menurunkan skor karena "kurang formal", padahal pedoman meminta nada santai. R2 perlu umpan balik tentang dua aturan itu.',
    rationaleEN: 'Both disagreements come from R2. In case 1, R2 gave 4 to a 32-word caption although the written limit is 30. In case 2, R2 lowered the score for being "not formal" although the guideline asks for a casual tone. R2 needs feedback on both rules.'
  },
  'U11-03': {
    summary: 'Respons menulis 4 November, seharusnya 14 November → syarat wajib terlewat, sisanya berguna → 2. Kedua penilai melewatkan tanggal; Y bahkan menurunkan skor untuk hal yang bukan kesalahan ("Hall" sebagai nama tempat). Klaim "more than 30 employers" tidak didukung (kurang).',
    items: {
      c1: { accept: ['date'], why: '4 vs 14 November.' },
      c2: { accept: ['2'], why: 'Pedoman: tanggal salah = syarat wajib terlewat (2).' },
      c3: { accept: ['neither'], why: 'Keduanya melewatkan kesalahan inti.', wrong: { y: 'Y memberi skor lebih rendah, tetapi untuk alasan yang salah; skor 3 tetap tidak sesuai acuan.' } },
      c4: { accept: ['kurang'], why: 'Prompt tidak menyebut jumlah perusahaan.' }
    },
    evidence: [{ src: 'Respons', quote: 'on 4 November' }, { src: 'Prompt', quote: 'on 14 November' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Memilih Y karena skornya lebih dekat ke 2.', 'Ikut melewatkan tanggal.'],
    revision: 'The campus career fair will take place on 14 November from 09.00 to 15.00 in the Sports Hall. Bring your CV and meet employers from many fields!',
    rationaleWeak: 'Both raters are wrong.',
    rationaleStrong: 'Kepatuhan 2: respons menulis 4 November, padahal acara 14 November; mahasiswa bisa datang sepuluh hari lebih awal. X dan Y sama-sama melewatkan tanggal. Y menurunkan skor karena "Hall" berhuruf besar, padahal itu bagian nama tempat. Keduanya perlu memeriksa rincian wajib lebih dulu.',
    rationaleEN: 'Instruction following 2: the response says 4 November instead of 14 November, so students could come ten days early. X and Y both missed the date. Y lowered the score for capitalized "Hall", which is part of the venue name. Both should check required details first.'
  },
  'U11-04': {
    summary: 'Yakin: 2/5 = 40%. Kurang yakin: 2/3 ≈ 67%. Label "yakin" justru lebih jarang cocok → terlalu yakin (belum terkalibrasi). Sampel 8 kasus kecil, sehingga tafsiran ini perlu dikonfirmasi dengan data lebih banyak.',
    items: {
      d1: { accept: ['40'], why: '2 ÷ 5.' },
      d2: { accept: ['67'], why: '2 ÷ 3 ≈ 0,667.' },
      d3: { accept: ['over'], why: '40% < 67%.' },
      d4: { accept: ['kecil'], why: 'Delapan kasus terlalu sedikit untuk simpulan kuat.' }
    },
    evidence: [{ src: 'S1', quote: 'Yakin       | 5            | 2' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Membagi dengan total 8 kasus.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'Z terlalu yakin.',
    rationaleStrong: 'Saat yakin, Z cocok 2 dari 5 (40%); saat kurang yakin, 2 dari 3 (≈ 67%). Keyakinan Z belum terkalibrasi: yakin justru lebih sering keliru. Dengan 8 kasus, ini indikasi awal yang perlu dicek dengan data lebih banyak.',
    rationaleEN: 'When confident, Z matched 2 of 5 (40%); when unsure, 2 of 3 (≈ 67%). Z\'s confidence is not calibrated: confident labels are wrong more often. With only 8 cases this is an early signal that needs more data.',
    checks: [{ type: 'calc', label: 'Cocok saat yakin', value: 2 / 5, expect: 0.4, tol: 1e-9 }, { type: 'calc', label: 'Cocok saat kurang yakin', value: 2 / 3, expect: 0.667, tol: 0.0005 }]
  },
  'U11-05': {
    summary: 'Pedoman diam soal emoji dan kedua tafsiran wajar → selisih sah. Keputusan penengah: 3 (satu preferensi formal terlewat; isi dan struktur formal lengkap). Tambahan pedoman terbaik (a) dapat diamati, singkat, dan proporsional.',
    items: {
      e1: { accept: ['sah'], why: 'Tidak ada aturan tertulis tentang emoji.' },
      e2: { accept: ['3', '4'], why: 'Acuan 3: satu emoji adalah preferensi formal kecil yang terlewat. 4 dapat diterima bila Anda menilai daftar penanda formal pedoman (salam, kalimat lengkap, tanpa slang) sudah terpenuhi; tulis alasannya.' },
      e3: { accept: ['a'], why: 'Dapat diamati dan proporsional.', wrong: { c: 'Terlalu keras: satu emoji tidak menggagalkan tugas utama.', b: 'Tidak dapat diamati.' } }
    },
    evidence: [{ src: 'Pedoman', quote: 'Formal: use a greeting, full sentences, and no slang.' }, { src: 'Respons', quote: 'Thank you very much 🙏' }],
    alternatives: 'Skor 4 dapat diterima bila alasan merujuk daftar penanda formal yang tertulis.',
    mistakes: ['Menganggap N mengabaikan aturan tertulis.', 'Memilih aturan yang memberi skor 1.'],
    revision: 'Hapus emoji: "Thank you very much."',
    rationaleWeak: 'The emoji is a small issue.',
    rationaleStrong: 'Selisih sah: pedoman hanya menyebut salam, kalimat lengkap, dan tanpa slang. Keputusan: 3, karena satu emoji adalah preferensi formal kecil yang terlewat, sementara isi dan struktur formal lengkap. Tambahan pedoman: "Email formal tidak memuat emoji; satu emoji dengan kata-kata formal dinilai 3."',
    rationaleEN: 'Legitimate disagreement: the guideline only lists a greeting, full sentences, and no slang. Decision: 3, because one emoji is a minor missed formality while content and structure are formal. Guideline addition: "Formal emails contain no emoji; one emoji with otherwise formal wording is rated 3."'
  }
});
