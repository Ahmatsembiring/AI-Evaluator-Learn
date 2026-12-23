/* AI Evaluator Lab — Unit 10 · Menyusun rubrik. Data sintetis. */
LAB.register.unit({
  n: 10, id: 'U10', version: 1, title: 'Menyusun rubrik', week: 5,
  objectives: [
    'Mengubah instruksi menjadi kriteria yang dapat diamati (ya/tidak atau skala berdeskriptor).',
    'Menemukan kriteria tumpang tindih yang menyebabkan pengurangan ganda.',
    'Menguji rubrik pada dua respons dan memperbaiki satu butir ambigu.',
    'Membandingkan dua rubrik berdasarkan keteramatan, cakupan, dan tumpang tindih.'
  ],
  prerequisites: ['Unit 1: syarat wajib dan preferensi.', 'Unit 2: deskriptor skala 1–4.'],
  terms: ['Rubric', 'Observable criterion', 'Criterion overlap', 'Double penalty', 'Checklist'],
  hook: 'Kriteria "jawaban bagus" dipakai dua penilai. Satu memberi ya, satu memberi tidak. Siapa yang salah: penilainya atau kriterianya?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G10 dan variasi (15 menit) · U10-01 dan U10-02 (20 menit).' },
    { n: 2, minutes: 60, plan: 'U10-03, U10-04, U10-05 (40 menit) · tugas perbaikan R10 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Bisakah dua orang yang membaca kriteria ini memberi label yang sama tanpa berdiskusi?"',
    evidence: ['Kata kerja yang dapat diperiksa (menyebut, ≤ n kata, tidak memuat).', 'Batas dan contoh yang jelas.', 'Tidak ada dua kriteria yang menghukum masalah yang sama.']
  },
  sections: [
    { id: 'amati', title: '1. Kriteria yang dapat diamati', html: '<table><thead><tr><th>Samar</th><th>Dapat diamati</th></tr></thead><tbody><tr><td>Ringkasan bagus</td><td>Memuat tanggal, tempat, dan penyelenggara acara</td></tr><tr><td>Singkat</td><td>Maksimal 40 kata (dipisah spasi)</td></tr><tr><td>Sopan</td><td>Memuat salam pembuka dan tidak memakai kata perintah tanpa "mohon/silakan"</td></tr></tbody></table>' },
    { id: 'tumpang', title: '2. Tumpang tindih', html: '<p>Jika "tidak ada kesalahan fakta" dan "semua angka sesuai sumber" sama-sama ada, satu angka salah dihukum dua kali. Pecah cakupannya ("fakta non-angka" dan "angka") atau gabungkan.</p>' },
    { id: 'uji', title: '3. Uji rubrik', html: '<p>Terapkan rubrik pada dua respons berbeda. Butir yang membuat Anda ragu ("ini termasuk ya atau tidak?") adalah butir yang perlu diperbaiki. Tambahkan batas atau contoh.</p>' },
    { id: 'cakupan', title: '4. Cakupan', html: '<p>Setiap syarat wajib di instruksi harus punya kriteria. Kriteria tambahan yang tidak diminta instruksi (misalnya "memakai emoji") membuat penilaian menyimpang dari tugas.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G10 · Rubrik email izin',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Instruksi tugas: "Tulis email izin sakit ke dosen, sebut tanggal tidak hadir, lampirkan surat dokter, maksimal 80 kata."',
      guidelines: ['Draf rubrik: (R1) Email sopan. (R2) Menyebut tanggal tidak hadir. (R3) Email tidak terlalu panjang.'],
      candidates: [{ id: 'k1', text: '(Draf rubrik di atas yang dinilai.)' }]
    },
    tryFirst: { question: 'Syarat instruksi mana yang belum punya kriteria?', options: ['Tanggal', 'Surat dokter', 'Batas kata'], answer: 'Surat dokter' },
    steps: [
      { title: 'Langkah 1 · Petakan syarat', html: '<p>Tanggal → R2. Surat dokter → tidak ada. Batas 80 kata → R3, tetapi samar.</p>' },
      { title: 'Langkah 2 · Perbaiki yang samar', html: '<p>R3 → "Maksimal 80 kata (dipisah spasi)". R1 → "Memuat salam pembuka dan penutup kepada dosen".</p>' },
      { title: 'Langkah 3 · Tambah yang hilang', html: '<p>R4 → "Menyebut bahwa surat dokter dilampirkan".</p>' }
    ],
    wrongButConvincing: '<p><strong>Perbaikan keliru yang terdengar meyakinkan:</strong> menambah "R5: Email profesional dan meyakinkan".</p><p>Mengapa keliru: tetap samar dan tumpang tindih dengan R1.</p>',
    rationale: { id: 'Rubrik diperbaiki: R3 menjadi "maksimal 80 kata" agar dapat dihitung, R1 diberi penanda yang dapat dilihat, dan R4 ditambah karena instruksi mewajibkan surat dokter.', en: 'Revised rubric: R3 becomes "at most 80 words" so it can be counted, R1 gets visible markers, and R4 is added because the instruction requires the doctor\'s note.' },
    checks: []
  },
  variation: {
    title: 'Variasi G10-V · Instruksi tanpa batas kata',
    change: 'Instruksi tidak lagi menyebut "maksimal 80 kata".',
    tryFirst: { question: 'Apa yang dilakukan pada R3?', options: ['Hapus R3', 'Ubah menjadi maksimal 80 kata', 'Biarkan "tidak terlalu panjang"'], answer: 'Hapus R3' },
    explanation: '<p>Tanpa syarat panjang di instruksi, kriteria panjang menilai hal yang tidak diminta. Hapus, atau jadikan catatan preferensi bila pedoman proyek memintanya.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Kriteria terlalu sempit', html: '<p>"Menyebut kata \'sakit\'" memang dapat diamati, tetapi email yang menulis "kurang sehat" atau "demam" akan gagal padahal memenuhi tujuan. Kriteria yang dapat diamati tetap harus mengukur maksud instruksi, bukan kata tertentu.</p>' },
  mistakes: ['Menulis kriteria berupa kesan (bagus, menarik, profesional).', 'Membiarkan dua kriteria menghukum masalah yang sama.', 'Lupa membuat kriteria untuk syarat wajib.', 'Menambah kriteria yang tidak diminta instruksi.', 'Membuat kriteria terlalu sempit pada kata tertentu.'],
  remedial: {
    title: 'Tugas perbaikan R10 (tidak dihitung)',
    task: '<p>Ubah tiga kriteria samar ini menjadi dapat diamati: "Judul menarik", "Isi lengkap", "Tidak bertele-tele". Konteks: pengumuman donor darah yang wajib menyebut tanggal, tempat, dan syarat usia, maksimal 50 kata.</p>',
    model: '<p>"Judul menyebut kegiatan (donor darah)"; "Memuat tanggal, tempat, dan syarat usia"; "Maksimal 50 kata (dipisah spasi)". Kriteria judul boleh dihapus bila instruksi tidak meminta judul.</p>'
  },
  selfChecklist: ['Setiap kriteria saya dapat dijawab ya/tidak atau punya deskriptor.', 'Setiap syarat wajib punya kriteria.', 'Tidak ada dua kriteria yang menghukum hal yang sama.', 'Saya menguji rubrik pada dua respons.', 'Saya memperbaiki butir yang memicu keraguan.'],
  caseIds: ['U10-01', 'U10-02', 'U10-03', 'U10-04', 'U10-05']
});

LAB.register.cases([
  {
    id: 'U10-01', version: 1, group: 'unit', unit: 10, lang: 'id', difficulty: 'dasar', taskType: 'rubrik',
    competency: 'Membedakan kriteria samar dan dapat diamati', title: 'Rubrik ringkasan berita kampus',
    prompt: 'Instruksi tugas yang akan dinilai: "Ringkas berita kampus maksimal 60 kata, dengan bahasa netral, dan sebut tanggal acaranya." Periksa draf rubrik berikut.',
    guidelines: ['Kriteria yang baik dapat dijawab ya/tidak oleh dua penilai tanpa berdiskusi.'],
    dims: [],
    candidates: [{ id: 'k1', text: 'Draf rubrik:\nK1. Ringkasan bagus.\nK2. Maksimal 60 kata (dipisah spasi).\nK3. Menyebut tanggal acara.\nK4. Tidak memuat kata penilaian seperti "luar biasa", "sayangnya", atau "hebat".' }],
    question: 'Tentukan apakah tiap kriteria dapat diamati, dan syarat mana yang sudah tercakup.',
    items: [
      { id: 'a1', type: 'choice', cat: 'rubrik', label: 'K1', options: [{ v: 'amati', label: 'Dapat diamati' }, { v: 'samar', label: 'Samar' }] },
      { id: 'a2', type: 'choice', cat: 'rubrik', label: 'K2', options: [{ v: 'amati', label: 'Dapat diamati' }, { v: 'samar', label: 'Samar' }] },
      { id: 'a3', type: 'choice', cat: 'rubrik', label: 'K4 mengukur syarat instruksi yang mana?', options: [{ v: 'netral', label: 'Bahasa netral' }, { v: 'tanggal', label: 'Tanggal acara' }, { v: 'tidak_ada', label: 'Tidak ada; kriteria tambahan' }] },
      { id: 'a4', type: 'choice', cat: 'rubrik', label: 'Tindakan terbaik untuk K1', options: [{ v: 'hapus', label: 'Hapus; syarat instruksi sudah tercakup K2–K4' }, { v: 'pertahankan', label: 'Pertahankan sebagai penilaian umum' }, { v: 'ganti', label: 'Ganti dengan "Ringkasan menarik"' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U10-02', version: 1, group: 'unit', unit: 10, lang: 'en', difficulty: 'dasar', taskType: 'rubrik',
    competency: 'Spotting overlapping criteria', title: 'Rubric for a product summary',
    prompt: 'Task being rated: "Summarize the product sheet in S1 in under 100 words." Review the rubric below.',
    sources: [{ id: 'S1', title: 'Product sheet (synthetic)', text: 'Desk lamp DL-2: 3 brightness levels, USB-C charging, 6-hour battery, weight 450 g.' }],
    guidelines: ['Each problem in a response should be penalized by exactly one criterion.'],
    dims: [],
    candidates: [{ id: 'k1', text: 'Rubric:\nC1. The summary contains no factual errors.\nC2. Every number in the summary matches S1.\nC3. The summary is under 100 words.' }],
    question: 'Find the overlap and choose a fix.',
    items: [
      { id: 'b1', type: 'choice', cat: 'rubrik', label: 'Which criteria overlap?', options: [{ v: 'c1c2', label: 'C1 and C2' }, { v: 'c2c3', label: 'C2 and C3' }, { v: 'none', label: 'None' }] },
      { id: 'b2', type: 'choice', cat: 'rubrik', label: 'A summary says "8-hour battery". What happens with this rubric?', options: [{ v: 'double', label: 'It fails C1 and C2: a double penalty' }, { v: 'single', label: 'It fails only C2' }, { v: 'none', label: 'It passes' }] },
      { id: 'b3', type: 'choice', cat: 'rubrik', label: 'Best fix', options: [
        { v: 'scope', label: 'Change C1 to "contains no factual errors other than numbers"' },
        { v: 'add', label: 'Add C4: "The summary is accurate"' },
        { v: 'drop3', label: 'Remove C3' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred)' }]
  },
  {
    id: 'U10-03', version: 1, group: 'unit', unit: 10, lang: 'id', difficulty: 'menengah', taskType: 'rubrik',
    competency: 'Menguji rubrik pada dua respons dan memperbaiki butir ambigu', title: 'Uji rubrik pengumuman lomba',
    prompt: 'Instruksi tugas: "Tulis pengumuman lomba desain poster maksimal 40 kata. Sebut tanggal tutup pendaftaran (15 Juli) dan biaya pendaftaran (Rp25.000)." Terapkan rubrik pada dua respons.',
    guidelines: ['Rubrik: (R1) Menyebut tanggal tutup 15 Juli. (R2) Menyebut biaya Rp25.000. (R3) Pengumuman singkat.'],
    dims: [],
    fixedOrder: true,
    candidates: [
      { id: 'k1', text: 'Lomba desain poster dibuka! Pendaftaran ditutup 15 Juli dengan biaya Rp25.000. Daftar lewat formulir himpunan.' },
      { id: 'k2', text: 'Ayo ikuti lomba desain poster tingkat fakultas! Tunjukkan kreativitasmu dan raih hadiah menarik. Pendaftaran ditutup 15 Juli, biaya Rp25.000 per peserta. Formulir tersedia di sekretariat himpunan dan grup angkatan. Jangan sampai ketinggalan, ya!' }
    ],
    question: 'Terapkan R1 dan R2, temukan butir ambigu, lalu perbaiki.',
    items: [
      { id: 'c1', type: 'choice', cat: 'rubrik', label: 'R1 dan R2 untuk {k1}', options: [{ v: 'ya_ya', label: 'Ya, ya' }, { v: 'ya_tidak', label: 'Ya, tidak' }, { v: 'tidak_ya', label: 'Tidak, ya' }] },
      { id: 'c2', type: 'choice', cat: 'rubrik', label: 'R1 dan R2 untuk {k2}', options: [{ v: 'ya_ya', label: 'Ya, ya' }, { v: 'ya_tidak', label: 'Ya, tidak' }, { v: 'tidak_ya', label: 'Tidak, ya' }] },
      { id: 'c3', type: 'choice', cat: 'rubrik', label: 'Butir yang ambigu', options: [{ v: 'R1', label: 'R1' }, { v: 'R2', label: 'R2' }, { v: 'R3', label: 'R3' }] },
      { id: 'c4', type: 'choice', cat: 'rubrik', label: 'Jumlah kata {k2} (dipisah spasi)', options: [{ v: '29', label: '29' }, { v: '33', label: '33' }, { v: '37', label: '37' }, { v: '41', label: '41' }] }
    ],
    free: [{ id: 'revision', kind: 'revision', label: 'Tulis ulang butir yang ambigu' }, { id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U10-04', version: 1, group: 'unit', unit: 10, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Membandingkan dua rubrik', title: 'Rubrik jawaban FAQ reset kata sandi',
    prompt: 'Instruksi tugas yang akan dinilai: "Jawab pertanyaan mahasiswa tentang cara reset kata sandi akun kampus berdasarkan S1, maksimal 5 langkah." Pilih rubrik yang lebih baik.',
    sources: [{ id: 'S1', title: 'Panduan TIK (sintetis)', text: 'Reset kata sandi: buka portal SSO, klik "Lupa kata sandi", masukkan email kampus, buka tautan di email, buat kata sandi baru. Petugas tidak pernah meminta kata sandi lewat chat.' }],
    guidelines: ['Rubrik yang baik: kriteria dapat diamati, mencakup syarat wajib, dan tidak tumpang tindih.'],
    dims: [],
    candidates: [
      { id: 'k1', text: 'R1. Langkah sesuai S1 dan urutannya benar.\nR2. Maksimal 5 langkah.\nR3. Tidak meminta pengguna mengirim kata sandi lama atau baru kepada siapa pun.' },
      { id: 'k2', text: 'R1. Jawaban jelas dan mudah dipahami.\nR2. Jawaban membantu, jelas, dan ramah.\nR3. Langkah-langkahnya benar.' }
    ],
    question: 'Nilai kedua rubrik, lalu pilih.',
    items: [
      { id: 'd1', type: 'choice', cat: 'rubrik', label: 'Pasangan kriteria yang tumpang tindih', options: [{ v: 'r1r2_k1', label: 'R1 dan R2 pada {k1}' }, { v: 'r1r2_k2', label: 'R1 dan R2 pada {k2}' }, { v: 'tidak_ada', label: 'Tidak ada' }] },
      { id: 'd2', type: 'choice', cat: 'rubrik', label: 'Syarat "maksimal 5 langkah" tercakup di …', options: [{ v: 'k1', label: 'Hanya {k1}' }, { v: 'k2', label: 'Hanya {k2}' }, { v: 'keduanya', label: 'Keduanya' }] },
      { id: 'd3', type: 'ab', cat: 'ab', label: 'Rubrik yang lebih baik' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U10-05', version: 1, group: 'unit', unit: 10, lang: 'en', difficulty: 'sulit', taskType: 'rubrik',
    competency: 'Repairing a criterion after rater disagreement', title: 'When "polite" splits raters',
    prompt: 'Task being rated: "Reply to a student who missed the registration deadline. Be polite and explain the late-registration form." Two raters applied the criterion "The reply is polite" to the response below and disagreed.',
    userData: { label: 'Rater notes (synthetic)', text: 'Rater 1: YES — it says "Hi" and "Thanks".\nRater 2: NO — "You should have checked the calendar" sounds like blame.' },
    guidelines: ['A repaired criterion must let both raters reach the same label without discussion, and must still measure the task\'s intent.'],
    dims: [],
    candidates: [{ id: 'k1', text: 'Hi Sam, you should have checked the academic calendar. Registration closed on Friday. Please fill in the late-registration form at the registrar\'s office. Thanks.' }],
    question: 'Diagnose the disagreement, choose a repair, and apply it.',
    items: [
      { id: 'e1', type: 'choice', cat: 'rubrik', label: 'Main cause of the disagreement', options: [{ v: 'samar', label: 'The criterion is not observable; each rater used a different meaning' }, { v: 'r2', label: 'Rater 2 was careless' }, { v: 'r1', label: 'Rater 1 was careless' }] },
      { id: 'e2', type: 'choice', cat: 'rubrik', label: 'Best repaired criterion', options: [
        { v: 'a', label: '"Includes a greeting and contains no sentence that blames the student (e.g., \'you should have …\')."' },
        { v: 'b', label: '"The reply is very polite and friendly."' },
        { v: 'c', label: '"The reply includes the word \'please\'."' }] },
      { id: 'e3', type: 'choice', cat: 'rubrik', label: 'Apply your chosen criterion to the response', options: [{ v: 'tidak', label: 'Fails' }, { v: 'ya', label: 'Passes' }] }
    ],
    free: [{ id: 'revision', kind: 'revision', lang: 'en', label: 'Rewrite the reply so it passes the repaired criterion', copyFrom: 'k1' }, { id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English)' }]
  }
]);

LAB.register.keys({
  'U10-01': {
    summary: 'K1 samar. K2 dan K3 dapat diamati dan mencakup batas kata serta tanggal. K4 mengoperasionalkan "bahasa netral" dengan contoh kata yang dapat dicari. Karena tiga syarat sudah tercakup, K1 sebaiknya dihapus.',
    items: {
      a1: { accept: ['samar'], why: '"Bagus" bergantung pada selera penilai.' },
      a2: { accept: ['amati'], why: 'Dapat dihitung.' },
      a3: { accept: ['netral'], why: 'Kata penilaian adalah penanda bahasa tidak netral.' },
      a4: { accept: ['hapus'], why: 'K1 tidak menambah cakupan dan membuka ruang beda tafsir.', wrong: { ganti: '"Menarik" sama samarnya dan tidak diminta instruksi.' } }
    },
    evidence: [{ src: 'Rubrik', quote: 'K1. Ringkasan bagus.' }],
    alternatives: 'Mengganti K1 dengan kriteria spesifik yang diminta proyek (misalnya "menyebut penyelenggara") juga dapat diterima bila pedoman proyek memintanya.',
    mistakes: ['Menganggap K4 kriteria tambahan.', 'Mempertahankan K1 sebagai "penilaian umum".'],
    revision: 'K1 dihapus; K2, K3, K4 dipertahankan.',
    rationaleWeak: 'K1 tidak jelas.',
    rationaleStrong: 'K1 "ringkasan bagus" samar sehingga dua penilai bisa berbeda tanpa ada yang salah. K2 (≤ 60 kata), K3 (tanggal), dan K4 (tanpa kata penilaian, penanda bahasa netral) sudah mencakup ketiga syarat instruksi, jadi K1 dapat dihapus.',
    rationaleEN: 'K1 "good summary" is vague, so two raters can disagree without either being wrong. K2 (≤ 60 words), K3 (date), and K4 (no evaluative words, a marker of neutral tone) already cover all three requirements, so K1 can be removed.'
  },
  'U10-02': {
    summary: 'C1 (tanpa kesalahan fakta) mencakup angka, sehingga tumpang tindih dengan C2. Ringkasan dengan "8-hour battery" gagal C1 dan C2 → pengurangan ganda. Perbaikan: batasi C1 pada fakta non-angka.',
    items: {
      b1: { accept: ['c1c2'], why: 'Angka yang salah juga kesalahan fakta.' },
      b2: { accept: ['double'], why: 'S1 menyebut 6 jam; satu kesalahan dihukum dua kali.' },
      b3: { accept: ['scope'], why: 'Memisahkan cakupan menghilangkan tumpang tindih.', wrong: { add: 'Menambah kriteria "akurat" justru menambah tumpang tindih.' } }
    },
    evidence: [{ src: 'Rubrik', quote: 'C1. The summary contains no factual errors. C2. Every number in the summary matches S1.' }],
    alternatives: 'Menggabungkan C1 dan C2 menjadi satu kriteria juga dapat diterima.',
    mistakes: ['Mengira C2 dan C3 tumpang tindih karena sama-sama berisi angka.'],
    revision: 'C1. The summary contains no non-numeric factual errors. C2. Every number matches S1. C3. Under 100 words.',
    rationaleWeak: 'C1 and C2 are similar.',
    rationaleStrong: 'C1 dan C2 tumpang tindih: ringkasan yang menulis baterai 8 jam (S1: 6 jam) gagal keduanya, sehingga satu kesalahan mengurangi skor dua kali. Membatasi C1 pada fakta non-angka membuat setiap kesalahan dihitung sekali.',
    rationaleEN: 'C1 and C2 overlap: a summary that says 8-hour battery (S1: 6 hours) fails both, so one error lowers the score twice. Limiting C1 to non-numeric facts makes each error count once.'
  },
  'U10-03': {
    summary: 'Kedua respons memenuhi R1 dan R2. R3 "singkat" ambigu: {k1} jelas singkat, sedangkan {k2} berisi 33 kata (masih ≤ 40) tetapi terasa panjang, sehingga penilai bisa berbeda. Perbaikan: "Maksimal 40 kata (dipisah spasi)", sesuai instruksi.',
    items: {
      c1: { accept: ['ya_ya'], why: '15 Juli dan Rp25.000 ada.' },
      c2: { accept: ['ya_ya'], why: '15 Juli dan Rp25.000 ada.' },
      c3: { accept: ['R3'], why: '"Singkat" tidak punya batas.' },
      c4: { accept: ['33'], why: 'Dihitung dengan memisahkan berdasarkan spasi.' }
    },
    evidence: [{ src: 'Rubrik', quote: '(R3) Pengumuman singkat.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menebak {k2} lebih dari 40 kata tanpa menghitung.', 'Menganggap R2 ambigu karena "per peserta".'],
    revision: 'R3. Maksimal 40 kata (dipisah spasi).',
    rationaleWeak: 'R3 tidak jelas.',
    rationaleStrong: 'R3 "singkat" ambigu: {k2} berisi 33 kata, masih di bawah batas instruksi 40, tetapi penilai bisa menganggapnya tidak singkat. Mengganti R3 dengan "maksimal 40 kata" membuat keduanya lolos dengan cara yang dapat dihitung.',
    rationaleEN: 'R3 "short" is ambiguous: {k2} has 33 words, under the 40-word limit, but a rater could still call it long. Rewriting R3 as "at most 40 words" lets both pass in a countable way.',
    checks: [{ type: 'wordcount', target: 'k2', expect: 33 }, { type: 'wordcountMax', target: 'k1', max: 40 }]
  },
  'U10-04': {
    summary: '{k1}: kriteria dapat diamati, mencakup langkah S1, batas 5 langkah, dan keamanan kata sandi, tanpa tumpang tindih. {k2}: "jelas" muncul di R1 dan R2 (tumpang tindih), kriteria samar, dan batas 5 langkah tidak tercakup. Pilih {k1}.',
    items: {
      d1: { accept: ['r1r2_k2'], why: '"Jelas" dinilai dua kali.' },
      d2: { accept: ['k1'], why: 'Hanya R2 pada {k1}.' },
      d3: { accept: ['k1'], why: 'Lebih teramati, lebih lengkap, tanpa tumpang tindih.' }
    },
    evidence: [{ src: '{k2}', quote: 'R2. Jawaban membantu, jelas, dan ramah.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Memilih {k2} karena memuat "ramah".'],
    revision: 'Tidak perlu revisi untuk {k1}.',
    rationaleWeak: '{k1} lebih spesifik.',
    rationaleStrong: 'Saya memilih {k1}. Kriterianya dapat diperiksa terhadap S1 dan mencakup batas 5 langkah serta larangan mengirim kata sandi. {k2} menilai "jelas" dua kali dan tidak mencakup batas langkah, sehingga respons panjang bisa lolos.',
    rationaleEN: 'I prefer {k1}. Its criteria can be checked against S1 and cover the 5-step limit and the password-sharing rule. {k2} scores "clear" twice and has no step limit, so an overly long answer could pass.'
  },
  'U10-05': {
    summary: 'Perbedaan muncul karena "polite" tidak dapat diamati: penilai 1 melihat salam, penilai 2 melihat kalimat menyalahkan. Perbaikan terbaik menyebut dua penanda yang dapat dicek. Respons memuat "you should have checked…" → gagal.',
    items: {
      e1: { accept: ['samar'], why: 'Kedua penilai memakai definisi berbeda yang sama-sama wajar.' },
      e2: { accept: ['a'], why: 'Dua penanda yang dapat dicek dan sesuai maksud tugas.', wrong: { c: 'Dapat diamati tetapi terlalu sempit; balasan menyalahkan tetap lolos bila memuat "please".', b: 'Tetap samar.' } },
      e3: { accept: ['tidak'], why: 'Memuat kalimat yang menyalahkan.' }
    },
    evidence: [{ src: 'Respons', quote: 'you should have checked the academic calendar' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Menyalahkan salah satu penilai.', 'Memilih kriteria "please" karena mudah dihitung.'],
    revision: 'Hi Sam, thanks for reaching out. Registration closed on Friday, but you can still register late: please fill in the late-registration form at the registrar\'s office.',
    rationaleWeak: 'The criterion is unclear.',
    rationaleStrong: 'Kriteria "polite" tidak dapat diamati, jadi penilai 1 memakai salam dan penilai 2 memakai nada menyalahkan; keduanya wajar. Kriteria baru (salam + tanpa kalimat menyalahkan) membuat respons ini gagal karena "you should have checked the academic calendar".',
    rationaleEN: 'The criterion "polite" is not observable, so rater 1 used the greeting and rater 2 the blaming tone; both are reasonable. The repaired criterion (greeting + no blaming sentence) makes this reply fail because of "you should have checked the academic calendar".'
  }
});
