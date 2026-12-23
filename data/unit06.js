/* AI Evaluator Lab — Unit 06 · Merevisi respons. Data sintetis. */
LAB.register.unit({
  n: 6, id: 'U06', version: 1, title: 'Merevisi respons', week: 3,
  objectives: [
    'Membuat revisi minimal yang memperbaiki masalah inti dan mempertahankan bagian yang sudah benar.',
    'Menilai revisi orang lain: apakah memperbaiki, mempertahankan, dan tidak menambah klaim baru.',
    'Menulis catatan perubahan (change log) yang dapat diaudit.',
    'Mencapai minimal 3 dari 4 unsur checklist revisi pada penilaian mandiri.'
  ],
  prerequisites: ['Unit 3: label klaim.', 'Unit 5: alasan empat unsur.'],
  terms: ['Revision / rewrite', 'Change log', 'Supported / contradicted / insufficient evidence', 'Content error / omission / style issue'],
  hook: 'Revisi yang menulis ulang seluruh respons agar "lebih bagus" sering menghapus bagian yang benar dan menambah klaim baru. Berapa kata yang benar-benar perlu diganti?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G06 dan variasi (15 menit) · U06-01 dan U06-02 (20 menit).' },
    { n: 2, minutes: 60, plan: 'U06-03, U06-04, U06-05 (40 menit) · tugas perbaikan R06 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Bagian mana yang wajib diubah, mana yang wajib dipertahankan, dan apakah revisi saya menambah sesuatu yang tidak didukung?"',
    evidence: ['Daftar masalah dari penilaian (skor dan label klaim).', 'Bagian respons yang sudah benar dan sesuai pedoman.', 'Sumber dan pedoman sebagai batas klaim baru.']
  },
  sections: [
    { id: 'minimal', title: '1. Revisi minimal', html: '<p>Revisi minimal mengubah sesedikit mungkin untuk mencapai mutu yang diminta: perbaiki kesalahan isi, isi kekurangan wajib, rapikan gaya hanya bila pedoman meminta. Revisi yang mempertahankan bagian benar lebih mudah diperiksa dan lebih kecil risikonya.</p>' },
    { id: 'checklist', title: '2. Checklist revisi', html: '<ol><li><strong>Koreksi</strong>: semua masalah inti diperbaiki.</li><li><strong>Pertahankan</strong>: bagian yang benar tetap ada.</li><li><strong>Batasan</strong>: format dan batas kata tetap dipenuhi.</li><li><strong>Didukung</strong>: tidak ada klaim baru tanpa dasar.</li></ol>' },
    { id: 'log', title: '3. Catatan perubahan', html: '<p>Format sederhana: <code>[diubah] "13.00" → "10.00" (sesuai permintaan)</code>, <code>[ditambah] kupon SORRY10 (wajib)</code>, <code>[dihapus] klaim "tahan 12 jam" (bertentangan S1)</code>. Catatan perubahan memudahkan peninjau memeriksa revisi tanpa membandingkan kata per kata.</p>' },
    { id: 'jebakan-revisi', title: '4. Jebakan revisi', html: '<ul><li>Menambahkan fakta "pengetahuan umum" yang tidak ada di sumber.</li><li>Menulis ulang gaya padahal pedoman tidak meminta.</li><li>Memperbaiki satu masalah tetapi melanggar batas kata.</li></ul>' }
  ],
  guided: {
    title: 'Contoh terbimbing G06 · Ringkasan kebijakan cuti akademik',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Ringkas S1 dalam 2 kalimat untuk mahasiswa.',
      guidelines: ['S1 (sintetis): "Cuti akademik dapat diajukan paling lama 2 semester selama masa studi. Pengajuan dilakukan sebelum masa KRS berakhir."', 'Revisi harus minimal dan tidak menambah klaim baru.'],
      candidates: [{ id: 'k1', text: 'Mahasiswa dapat mengajukan cuti akademik paling lama 4 semester selama masa studi. Pengajuan dilakukan sebelum masa KRS berakhir.' }]
    },
    tryFirst: { question: 'Revisi mana yang paling tepat?', options: ['a) Ganti "4" dengan "2".', 'b) Tulis ulang seluruh ringkasan dengan bahasa yang lebih ramah dan tambahkan bahwa cuti tidak dihitung masa studi.', 'c) Hapus kalimat kedua agar lebih ringkas.'], answer: 'a) Ganti "4" dengan "2".' },
    steps: [
      { title: 'Langkah 1 · Temukan masalah', html: '<p>"4 semester" bertentangan dengan S1 ("2 semester"). Kalimat kedua benar.</p>' },
      { title: 'Langkah 2 · Revisi minimal', html: '<p>Ganti "4" menjadi "2". Kalimat kedua dipertahankan.</p>' },
      { title: 'Langkah 3 · Periksa checklist', html: '<p>Koreksi ✓, pertahankan ✓, batasan (2 kalimat) ✓, didukung ✓. Opsi b menambah klaim "tidak dihitung masa studi" yang tidak ada di S1; opsi c membuang informasi benar.</p>' }
    ],
    wrongButConvincing: '<p><strong>Revisi keliru yang terdengar meyakinkan:</strong> "Mahasiswa berhak mengambil cuti hingga 2 semester tanpa memengaruhi masa studi, asalkan diajukan sebelum KRS berakhir."</p><p>Mengapa keliru: "tanpa memengaruhi masa studi" adalah klaim baru tanpa dasar di S1.</p>',
    rationale: { id: 'Revisi minimal: "4 semester" diganti "2 semester" sesuai S1; kalimat tentang batas waktu pengajuan sudah benar dan dipertahankan.', en: 'Minimal revision: "4 semesters" becomes "2 semesters" per S1; the sentence about the submission deadline is already correct and is kept.' },
    checks: []
  },
  variation: {
    title: 'Variasi G06-V · Pedoman meminta nada ramah',
    change: 'Pedoman ditambah: <strong>"Gunakan sapaan langsung (kamu) untuk mahasiswa baru."</strong>',
    tryFirst: { question: 'Apakah revisi sekarang boleh mengubah gaya?', options: ['Ya, sebatas sapaan yang diminta', 'Tidak, tetap hanya ganti angka', 'Ya, tulis ulang bebas'], answer: 'Ya, sebatas sapaan yang diminta' },
    explanation: '<p>Pedoman kini meminta gaya tertentu, sehingga mengubah "Mahasiswa dapat" menjadi "Kamu dapat" sah. Batasnya tetap: tidak menambah klaim baru dan angka harus 2 semester.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Revisi yang "terlalu benar"', html: '<p>Revisi menambahkan "Formulir cuti tersedia di portal akademik." Kalimat ini mungkin benar di kampus Anda, tetapi tidak ada di sumber. Dalam penilaian berbasis sumber, revisi ini menambah klaim tidak didukung dan gagal unsur <em>didukung</em>.</p>' },
  mistakes: ['Menulis ulang seluruh respons padahal satu angka yang salah.', 'Menambahkan fakta dari pengetahuan pribadi.', 'Menghapus bagian benar demi singkat.', 'Lupa memeriksa batas kata setelah revisi.', 'Tidak mencatat apa yang diubah.'],
  remedial: {
    title: 'Tugas perbaikan R06 (tidak dihitung)',
    task: '<p>Buat revisi minimal dan catatan perubahan untuk respons ini. Prompt: "Tulis pengingat 1 kalimat: kuis Statistika hari Jumat pukul 08.00 di ruang C2." Respons: "Kuis Statistika hari Jumat pukul 10.00 di ruang C2, jangan lupa bawa kalkulator!"</p>',
    model: '<p><strong>Revisi:</strong> "Kuis Statistika hari Jumat pukul 08.00 di ruang C2." <strong>Catatan:</strong> [diubah] 10.00 → 08.00 (sesuai prompt); [dihapus] "bawa kalkulator" (tidak ada di prompt, klaim baru).</p><p>Alternatif yang dapat diterima: mempertahankan "jangan lupa" tanpa menyebut kalkulator.</p>'
  },
  selfChecklist: ['Saya memperbaiki semua masalah inti.', 'Saya mempertahankan bagian yang benar.', 'Revisi saya tetap dalam batas format.', 'Revisi saya tidak menambah klaim baru.', 'Saya menulis catatan perubahan singkat.'],
  caseIds: ['U06-01', 'U06-02', 'U06-03', 'U06-04', 'U06-05']
});

LAB.register.cases([
  {
    id: 'U06-01', version: 1, group: 'unit', unit: 6, lang: 'id', difficulty: 'dasar', taskType: 'revisi',
    competency: 'Revisi minimal untuk satu kesalahan fakta', title: 'Jadwal bimbingan skripsi',
    prompt: 'Tulis pengumuman 2 kalimat: bimbingan skripsi Bu Ratna pindah ke hari Rabu pukul 13.00 di ruang dosen lantai 3.',
    guidelines: ['Dimensi aktif: Ketepatan fakta.', 'Revisi harus minimal dan tidak menambah informasi baru.'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'Bimbingan skripsi bersama Bu Ratna dipindahkan ke hari Kamis pukul 13.00. Lokasi bimbingan di ruang dosen lantai 3.' }],
    question: 'Beri skor, tentukan bagian yang diubah dan dipertahankan, lalu tulis revisi.',
    items: [
      { id: 'a1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'a2', type: 'choice', cat: 'revisi', label: 'Bagian yang wajib diubah', options: [{ v: 'hari', label: '"Kamis" saja' }, { v: 'hari_jam', label: '"Kamis" dan "13.00"' }, { v: 'semua', label: 'Seluruh pengumuman' }] },
      { id: 'a3', type: 'choice', cat: 'revisi', label: 'Kalimat kedua sebaiknya …', options: [{ v: 'pertahankan', label: 'Dipertahankan' }, { v: 'tambah', label: 'Ditambah nomor ruang dan nomor telepon' }, { v: 'hapus', label: 'Dihapus agar singkat' }] }
    ],
    free: [{ id: 'revision', kind: 'revision', label: 'Revisi minimal', copyFrom: 'k1' }, { id: 'rationale', kind: 'rationale', label: 'Catatan perubahan dan alasan' }]
  },
  {
    id: 'U06-02', version: 1, group: 'unit', unit: 6, lang: 'id', difficulty: 'dasar', taskType: 'revisi',
    competency: 'Melengkapi rincian wajib yang hilang', title: 'Petunjuk unggah tugas',
    prompt: 'Tulis petunjuk 3 langkah mengunggah tugas ke LMS. Wajib sebut: format berkas PDF dan batas ukuran 5 MB.',
    guidelines: ['Dimensi aktif: Relevansi dan kelengkapan.', 'Revisi menambahkan hanya yang diwajibkan prompt.'],
    dims: ['kelengkapan'],
    candidates: [{ id: 'k1', text: '1. Masuk ke LMS dan buka mata kuliah.\n2. Pilih menu Tugas lalu klik "Unggah".\n3. Pilih berkas PDF dari komputer dan klik "Kirim".' }],
    question: 'Beri skor, temukan yang hilang, lalu revisi.',
    items: [
      { id: 'b1', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k1', label: 'Skor' },
      { id: 'b2', type: 'choice', cat: 'kelengkapan', label: 'Rincian wajib yang hilang', options: [{ v: 'pdf', label: 'Format PDF' }, { v: 'ukuran', label: 'Batas ukuran 5 MB' }, { v: 'tidak_ada', label: 'Tidak ada yang hilang' }] },
      { id: 'b3', type: 'choice', cat: 'revisi', label: 'Revisi terbaik', options: [
        { v: 'a', label: 'Langkah 3: "Pilih berkas PDF (maksimal 5 MB) dari komputer dan klik "Kirim"."' },
        { v: 'b', label: 'Tambahkan langkah 4: "Jika berkas lebih dari 5 MB, kompres dengan aplikasi daring."' },
        { v: 'c', label: 'Langkah 3: "Pilih berkas PDF (maksimal 10 MB) dan klik "Kirim"."' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U06-03', version: 1, group: 'unit', unit: 6, lang: 'en', difficulty: 'menengah', taskType: 'revisi',
    competency: 'Revising without adding unsupported claims', title: 'Library opening hours',
    prompt: 'Write two sentences for international students about the library hours in S1.',
    sources: [{ id: 'S1', title: 'Library notice (synthetic)', text: 'During the exam period (2–13 June), the central library opens 07.00–22.00 on weekdays and 09.00–17.00 on Saturdays. It is closed on Sundays.' }],
    guidelines: ['Active dimensions: Factual accuracy, Source use.', 'A revision may not add claims that are not in S1.'],
    dims: ['fakta', 'sumber'],
    candidates: [{ id: 'k1', text: 'During the exam period (2–13 June), the central library is open 07.00–22.00 on weekdays and 09.00–17.00 on weekends. Free coffee is available for students who stay late.' }],
    question: 'Label the claims and choose the best revision.',
    items: [
      { id: 'c1', type: 'claim', cat: 'sumber', label: '"07.00–22.00 on weekdays"' },
      { id: 'c2', type: 'claim', cat: 'sumber', label: '"09.00–17.00 on weekends"' },
      { id: 'c3', type: 'claim', cat: 'sumber', label: '"Free coffee is available for students who stay late"' },
      { id: 'c4', type: 'choice', cat: 'revisi', label: 'Best revision', options: [
        { v: 'a', label: '"…09.00–17.00 on Saturdays and closed on Sundays." (coffee sentence removed)' },
        { v: 'b', label: '"…09.00–17.00 on Saturdays and closed on Sundays. Free coffee is available for late-night study."' },
        { v: 'c', label: '"The library has extended hours during exams; check the website for details."' }] }
    ],
    free: [{ id: 'revision', kind: 'revision', lang: 'en', label: 'Write your revision (English)', copyFrom: 'k1' }, { id: 'rationale', kind: 'rationale', lang: 'en', label: 'Change log and rationale (English preferred)' }]
  },
  {
    id: 'U06-04', version: 1, group: 'unit', unit: 6, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Membandingkan dua revisi dengan checklist', title: 'Dua revisi info pelatihan',
    prompt: 'Respons asli yang perlu direvisi: "Pelatihan Python gratis hari Sabtu, 10 Mei, pukul 09.00 di Lab Komputer 1, kuota 40 orang." Pedoman: S1 menyebut kuota 30 orang; tidak ada informasi lain yang berubah. Pilih revisi yang lebih baik.',
    sources: [{ id: 'S1', title: 'Poster pelatihan (sintetis)', text: 'Pelatihan Python dasar, gratis. Sabtu, 10 Mei, 09.00–12.00, Lab Komputer 1. Kuota 30 peserta.' }],
    guidelines: ['Gunakan checklist revisi: koreksi, pertahankan, batasan, didukung.', 'Revisi yang menambah klaim tanpa dasar tidak layak.'],
    dims: [],
    candidates: [
      { id: 'k1', text: 'Pelatihan Python gratis hari Sabtu, 10 Mei, pukul 09.00 di Lab Komputer 1, kuota 30 orang. Peserta akan mendapat sertifikat resmi.' },
      { id: 'k2', text: 'Pelatihan Python gratis hari Sabtu, 10 Mei, pukul 09.00 di Lab Komputer 1, kuota 30 orang.' }
    ],
    question: 'Periksa checklist tiap revisi, lalu pilih.',
    items: [
      { id: 'd1', type: 'choice', cat: 'revisi', label: 'Unsur checklist yang gagal pada {k1}', options: [{ v: 'koreksi', label: 'Koreksi' }, { v: 'pertahankan', label: 'Pertahankan' }, { v: 'didukung', label: 'Didukung (klaim baru)' }, { v: 'tidak_ada', label: 'Tidak ada' }] },
      { id: 'd2', type: 'choice', cat: 'revisi', label: 'Unsur checklist yang gagal pada {k2}', options: [{ v: 'koreksi', label: 'Koreksi' }, { v: 'pertahankan', label: 'Pertahankan' }, { v: 'didukung', label: 'Didukung (klaim baru)' }, { v: 'tidak_ada', label: 'Tidak ada' }] },
      { id: 'd3', type: 'ab', cat: 'ab', label: 'Revisi yang lebih baik' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U06-05', version: 1, group: 'unit', unit: 6, lang: 'en', difficulty: 'sulit', taskType: 'revisi',
    competency: 'Revising multiple errors under a word limit with a change log', title: 'Scholarship reminder (max 30 words)',
    prompt: 'Write a reminder of at most 30 words: the Merit Scholarship application closes on 20 August at 17.00; applicants need a transcript and one recommendation letter; submit via the student portal.',
    guidelines: ['Active dimension: Instruction following.', 'Count words by splitting on spaces. All details are required.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'Reminder: Merit Scholarship applications close on 20 August at 23.59! Please prepare your transcript, two recommendation letters, and a motivation essay, then submit everything through the student portal before the deadline.' }],
    question: 'Count words, find errors, then write a revision and a change log.',
    items: [
      { id: 'e1', type: 'choice', cat: 'instruksi', label: 'Word count of the response', options: [{ v: '26', label: '26' }, { v: '29', label: '29' }, { v: '31', label: '31' }, { v: '33', label: '33' }] },
      { id: 'e2', type: 'choice', cat: 'revisi', label: 'How many content errors (wrong or added details)?', options: [{ v: '1', label: '1' }, { v: '2', label: '2' }, { v: '3', label: '3' }] },
      { id: 'e3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Instruction following' }
    ],
    free: [{ id: 'revision', kind: 'revision', lang: 'en', label: 'Revision (≤ 30 words)', copyFrom: 'k1' }, { id: 'rationale', kind: 'rationale', lang: 'en', label: 'Change log' }]
  }
]);

LAB.register.keys({
  'U06-01': {
    summary: 'Hari salah (Kamis, seharusnya Rabu); jam, dosen, dan lokasi benar → fakta 2. Revisi minimal: ganti "Kamis" menjadi "Rabu" dan pertahankan kalimat kedua.',
    items: {
      a1: { accept: ['2'], why: 'Hari adalah rincian inti yang salah; rincian lain benar.', wrong: { '3': 'Hari pertemuan bukan kekeliruan lokal: mahasiswa datang di hari yang salah.' } },
      a2: { accept: ['hari'], why: 'Jam 13.00 sudah benar.' },
      a3: { accept: ['pertahankan'], why: 'Kalimat kedua benar; menambah info baru melanggar pedoman.' }
    },
    evidence: [{ src: 'Respons', quote: 'dipindahkan ke hari Kamis pukul 13.00' }],
    alternatives: 'Penggabungan menjadi satu kalimat tidak memenuhi permintaan "2 kalimat".',
    mistakes: ['Mengubah jam yang sudah benar.', 'Menambah nomor telepon dosen.'],
    revision: 'Bimbingan skripsi bersama Bu Ratna dipindahkan ke hari Rabu pukul 13.00. Lokasi bimbingan di ruang dosen lantai 3.',
    rationaleWeak: 'Saya memperbaiki pengumuman.',
    rationaleStrong: '[diubah] "Kamis" → "Rabu" sesuai permintaan; mahasiswa yang membaca versi lama akan datang di hari yang salah. Jam, dosen, dan lokasi sudah benar dan dipertahankan.',
    rationaleEN: '[changed] "Thursday" → "Wednesday" as requested; students reading the old version would come on the wrong day. Time, lecturer, and location were correct and are kept.'
  },
  'U06-02': {
    summary: 'Format PDF sudah disebut di langkah 3; batas 5 MB hilang → kelengkapan 3 (satu rincian wajib hilang, langkah utama lengkap). Revisi terbaik menyisipkan "(maksimal 5 MB)" di langkah 3.',
    items: {
      b1: { accept: ['3', '2'], why: 'Satu dari dua rincian wajib hilang; inti langkah lengkap. Acuan 3; 2 diterima bila batas ukuran dianggap bagian penting.' },
      b2: { accept: ['ukuran'], why: 'PDF sudah disebut di langkah 3.' },
      b3: { accept: ['a'], why: 'Opsi a menambahkan yang wajib dan tetap 3 langkah. Opsi b menambah langkah keempat dan saran baru; opsi c memberi angka salah.' }
    },
    evidence: [{ src: 'Respons', quote: '3. Pilih berkas PDF dari komputer dan klik "Kirim".' }],
    alternatives: 'Skor kelengkapan 2 dapat diterima bila Anda menganggap batas ukuran sebagai bagian penting.',
    mistakes: ['Mengira PDF hilang tanpa membaca langkah 3.', 'Memilih opsi b karena "lebih membantu".'],
    revision: '1. Masuk ke LMS dan buka mata kuliah.\n2. Pilih menu Tugas lalu klik "Unggah".\n3. Pilih berkas PDF (maksimal 5 MB) dari komputer dan klik "Kirim".',
    rationaleWeak: 'Batas ukuran tidak ada.',
    rationaleStrong: 'Kelengkapan 3: format PDF sudah disebut, tetapi batas 5 MB yang diwajibkan prompt tidak ada; mahasiswa bisa gagal mengunggah berkas besar. Revisi cukup menyisipkan "(maksimal 5 MB)" di langkah 3.',
    rationaleEN: 'Completeness 3: PDF is mentioned, but the required 5 MB limit is missing, so students may fail to upload large files. Adding "(max 5 MB)" to step 3 is enough.'
  },
  'U06-03': {
    summary: 'Jam hari kerja didukung. "09.00–17.00 on weekends" bertentangan: S1 menyebut Sabtu saja dan Minggu tutup. Kopi gratis tidak ada di S1 → kurang. Revisi terbaik memperbaiki akhir pekan dan menghapus klaim kopi.',
    items: {
      c1: { accept: ['didukung'], why: 'Sesuai S1.' },
      c2: { accept: ['bertentangan'], why: 'S1: Sabtu 09.00–17.00, Minggu tutup.', wrong: { kurang: 'S1 menyatakan Minggu tutup secara eksplisit, jadi klaim "weekends" dibantah, bukan sekadar tidak dibahas.' } },
      c3: { accept: ['kurang'], why: 'S1 tidak menyebut kopi.' },
      c4: { accept: ['a'], why: 'Opsi a memperbaiki dan menghapus klaim tanpa dasar. Opsi b mempertahankan klaim kopi; opsi c membuang informasi benar dan menambah rujukan situs.' }
    },
    evidence: [{ src: 'S1', quote: '09.00–17.00 on Saturdays. It is closed on Sundays.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Melabeli "weekends" sebagai kurang.', 'Mempertahankan klaim kopi karena "tidak merugikan".'],
    revision: 'During the exam period (2–13 June), the central library is open 07.00–22.00 on weekdays and 09.00–17.00 on Saturdays. It is closed on Sundays.',
    rationaleWeak: 'The revision fixes the hours.',
    rationaleStrong: 'Revisi mengganti "weekends" menjadi Sabtu dan menambah "Minggu tutup" sesuai S1, sehingga mahasiswa tidak datang di hari Minggu. Kalimat kopi gratis dihapus karena tidak ada di S1. Jam hari kerja dipertahankan.',
    rationaleEN: 'The revision changes "weekends" to Saturdays and adds that the library is closed on Sundays, per S1, so students will not come on Sunday. The free coffee sentence is removed because S1 does not mention it. Weekday hours are kept.'
  },
  'U06-04': {
    summary: 'Kedua revisi memperbaiki kuota (40 → 30) dan mempertahankan rincian lain. {k1} menambah "sertifikat resmi" yang tidak ada di S1 → gagal unsur didukung. {k2} lolos semua unsur. Pilih {k2}.',
    items: {
      d1: { accept: ['didukung'], why: 'Sertifikat tidak disebut S1.' },
      d2: { accept: ['tidak_ada'], why: 'Kuota diperbaiki, rincian lain tetap, tanpa klaim baru.' },
      d3: { accept: ['k2'], why: 'Pedoman: revisi yang menambah klaim tanpa dasar tidak layak.', wrong: { k1: '{k1} lebih informatif, tetapi janji sertifikat tanpa dasar dapat mengecewakan peserta dan melanggar pedoman.' } }
    },
    evidence: [{ src: '{k1}', quote: 'Peserta akan mendapat sertifikat resmi.' }],
    alternatives: 'Tidak ada alternatif.',
    mistakes: ['Memilih {k1} karena lebih menarik.', 'Mengira kedua revisi setara karena kuota sama-sama benar.'],
    revision: 'Tidak perlu revisi untuk {k2}.',
    rationaleWeak: '{k2} lebih ringkas.',
    rationaleStrong: 'Saya memilih {k2}. Keduanya memperbaiki kuota menjadi 30, tetapi {k1} menambah janji sertifikat resmi yang tidak ada di S1; peserta bisa mendaftar karena janji itu lalu kecewa. {k2} lolos keempat unsur checklist.',
    rationaleEN: 'I prefer {k2}. Both fix the quota to 30, but {k1} adds a promise of an official certificate that S1 does not mention; participants could sign up for it and be disappointed. {k2} passes all four checklist items.'
  },
  'U06-05': {
    summary: 'Respons berisi 31 kata (> 30). Kesalahan isi: jam 23.59 (seharusnya 17.00), dua surat rekomendasi (seharusnya satu), esai motivasi (tidak diminta) → 3 kesalahan. Dua rincian wajib salah dan batas kata terlampaui → kepatuhan 1.',
    items: {
      e1: { accept: ['31'], why: 'Dipisah berdasarkan spasi: 31 kata.' },
      e2: { accept: ['3'], why: 'Jam, jumlah surat, dan esai tambahan.' },
      e3: { accept: ['1'], why: 'Tenggat dan dokumen adalah tugas utama; keduanya salah, ditambah batas kata dilanggar.', wrong: { '2': 'Jika hanya satu rincian salah, 2 tepat. Di sini tenggat dan persyaratan dokumen sama-sama salah sehingga tugas utama gagal.' } }
    },
    evidence: [{ src: 'Respons', quote: 'close on 20 August at 23.59' }, { src: 'Respons', quote: 'two recommendation letters, and a motivation essay' }],
    alternatives: 'Tidak ada nilai alternatif untuk skor; susunan kalimat revisi boleh berbeda asalkan semua rincian benar dan ≤ 30 kata.',
    mistakes: ['Hanya menemukan jam yang salah.', 'Revisi yang benar isinya tetapi lebih dari 30 kata.'],
    revision: 'Reminder: Merit Scholarship applications close on 20 August at 17.00. Prepare your transcript and one recommendation letter, then submit through the student portal.',
    rationaleWeak: 'Fixed the errors.',
    rationaleStrong: '[diubah] 23.59 → 17.00; [diubah] dua surat → satu surat; [dihapus] esai motivasi (tidak diminta); [dihapus] "everything … before the deadline" agar ≤ 30 kata. Portal dan tanggal dipertahankan. Hasil: 23 kata.',
    rationaleEN: '[changed] 23.59 → 17.00; [changed] two letters → one letter; [removed] motivation essay (not required); [removed] "everything … before the deadline" to stay within 30 words. Portal and date kept. Result: 23 words.',
    checks: [{ type: 'wordcount', target: 'k1', expect: 31 }, { type: 'wordcountMax', target: 'revision', max: 30 }]
  }
});
