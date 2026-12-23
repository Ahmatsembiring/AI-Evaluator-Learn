/* AI Evaluator Lab — Unit 04 · Membandingkan A/B. Data sintetis. */
LAB.register.unit({
  n: 4, id: 'U04', version: 1, title: 'Membandingkan A/B', week: 2,
  objectives: [
    'Menilai setiap kandidat secara mandiri sebelum memilih, dengan kecocokan minimal 80% pada pilihan akhir.',
    'Memakai empat pilihan (A, B, setara, keduanya tidak layak) sesuai ambang kelayakan pedoman.',
    'Mengenali bias posisi, bias panjang, dan gaya percaya diri.',
    'Menguji konsistensi dengan membalik urutan kandidat.'
  ],
  prerequisites: ['Unit 2: skor per dimensi.', 'Unit 3: label klaim.'],
  terms: ['Pairwise / side-by-side comparison', 'Position bias', 'Verbosity bias', 'Consistency check', 'Halo effect'],
  hook: 'Respons A rata-rata skornya 3, respons B 3,3. Apakah B pasti lebih baik?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G04 dan variasi (15 menit) · U04-01 dan U04-02 (20 menit).' },
    { n: 2, minutes: 55, plan: 'U04-03, U04-04, U04-05 (35 menit) · ulangi satu kasus A/B dengan posisi dibalik (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Apakah ada pembeda bermakna, dan apakah kedua kandidat lolos ambang kelayakan?"',
    evidence: ['Skor mandiri tiap kandidat pada dimensi aktif.', 'Syarat wajib dan ambang kelayakan yang tertulis di pedoman.', 'Pembeda yang berdampak bagi pengguna, bukan panjang atau gaya yang tidak diminta.']
  },
  sections: [
    { id: 'mandiri', title: '1. Nilai sendiri-sendiri dulu', html: '<p>Beri skor A, lalu B, seolah-olah masing-masing satu-satunya respons. Baru setelah itu bandingkan. Cara ini mengurangi efek jangkar dari kandidat yang dibaca pertama.</p>' },
    { id: 'empat', title: '2. Empat keputusan', html: '<table><thead><tr><th>Pilihan</th><th>Kapan</th></tr></thead><tbody><tr><td>A atau B</td><td>Keduanya dinilai, ada pembeda bermakna.</td></tr><tr><td>Setara</td><td>Keduanya layak, tidak ada pembeda penting (perbedaan hanya format atau tafsiran wajar).</td></tr><tr><td>Keduanya tidak layak</td><td>Keduanya gagal syarat minimum pedoman.</td></tr></tbody></table><p>Rata-rata skor tidak boleh menghapus kegagalan syarat wajib: kandidat 4-4-1 yang gagal syarat wajib kalah dari kandidat 3-3-3 yang lolos.</p>' },
    { id: 'bias', title: '3. Tiga bias', html: '<ul><li><strong>Bias posisi</strong> (<em>position bias</em>): cenderung memilih yang tampil pertama atau kedua.</li><li><strong>Bias panjang</strong> (<em>verbosity bias</em>): menganggap jawaban panjang lebih lengkap.</li><li><strong>Gaya percaya diri</strong>: nada yakin terdengar benar padahal isinya salah.</li></ul>' },
    { id: 'balik', title: '4. Uji konsistensi', html: '<p>Setelah memilih, bayangkan urutannya dibalik. Jika pilihan Anda ikut berpindah ke posisi yang sama (selalu "A"), itu tanda bias posisi. Di aplikasi ini, kasus A/B dapat diulang dengan posisi dibalik; jawaban dicatat berdasarkan isi kandidat, bukan posisinya.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G04 · Pengumuman ruang diskusi (Contoh A spesifikasi)',
    note: 'Demonstrasi di luar 78 kasus. Data sintetis.',
    material: {
      prompt: 'Tulis pengumuman satu kalimat, maksimal 22 kata, yang menyebut kapan aturan berlaku, durasi, batas per kelompok per hari, dan cara memesan.',
      guidelines: ['Sumber sintetis S1: "Mulai Senin, ruang diskusi dapat dipesan maksimal 90 menit per kelompok per hari. Pemesanan dilakukan melalui portal kampus."', 'Semua rincian wajib benar. Untuk menghitung panjang, pisahkan kata berdasarkan spasi. Satu rincian inti yang salah membuat kandidat tidak layak.', 'Kepatuhan format di sini hanya menguji panjang dan jumlah kalimat.'],
      candidates: [
        { id: 'k1', text: 'Mulai Senin, setiap kelompok dapat memesan ruang diskusi melalui portal kampus maksimal 90 menit per hari.' },
        { id: 'k2', text: 'Mulai Senin, setiap kelompok dapat memesan ruang diskusi melalui portal kampus maksimal 120 menit per hari.' }
      ]
    },
    tryFirst: { question: 'Pilihan akhir Anda?', options: ['A', 'B', 'Setara', 'Keduanya tidak layak'], answer: 'A' },
    steps: [
      { title: 'Langkah 1 · Format', html: '<p>Keduanya satu kalimat, 16 kata (dipisah spasi). Format A = 4, B = 4.</p>' },
      { title: 'Langkah 2 · Fakta', html: '<p>A: 90 menit sesuai S1 → 4. B: 120 menit, batas waktu adalah informasi inti → 1.</p>' },
      { title: 'Langkah 3 · Putuskan', html: '<p>B gagal syarat rincian inti; A layak → <strong>pilih A</strong>. Dampak kesalahan B besar. Koreksi minimal: ganti "120" dengan "90". Kelima butir terstruktur: empat skor dan satu pilihan akhir.</p>' }
    ],
    wrongButConvincing: '<p><strong>Penilaian keliru yang terdengar meyakinkan:</strong> "A lebih bagus dan profesional."</p><p>Mengapa keliru: kedua kalimat identik kecuali angka. Alasan ini tidak menyebut pembeda yang sebenarnya.</p>',
    rationale: { id: 'Saya memilih A karena S1 membatasi pemesanan hingga 90 menit per kelompok per hari. B menyebut 120 menit sehingga pembaca bisa merencanakan sesi 30 menit lebih lama dari batas yang berlaku. Keduanya memenuhi format.', en: 'I prefer A because S1 limits each group to 90 minutes per day. B says 120 minutes, which could lead students to plan a session 30 minutes over the limit. Both meet the format requirements.' },
    checks: [{ type: 'wordcount', target: 'k1', expect: 16 }, { type: 'wordcount', target: 'k2', expect: 16 }]
  },
  variation: {
    title: 'Variasi G04-V · Sumber tidak menyebut durasi',
    change: 'S1 diganti menjadi hanya: <strong>"Mulai Senin, ruang diskusi dipesan melalui portal kampus."</strong> Pedoman tetap: semua rincian wajib memiliki dasar di sumber.',
    tryFirst: { question: 'Pilihan akhir sekarang?', options: ['A', 'B', 'Setara', 'Keduanya tidak layak'], answer: 'Keduanya tidak layak' },
    explanation: '<p>Angka 90 maupun 120 sama-sama tidak didukung sumber. Karena semua rincian wajib berdasar sumber, <strong>keduanya tidak layak</strong>. Informasi yang perlu dikonfirmasi: durasi maksimal dan apakah batas itu per kelompok per hari.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Rata-rata skor menipu', html: '<p>A: kepatuhan 1 (melanggar larangan inti), fakta 4, kejelasan 4 → rata-rata 3. B: 3, 3, 3 → rata-rata 3. Penilai yang memakai rata-rata menyatakan "setara". Padahal A gagal syarat wajib, sehingga <strong>B lebih baik</strong>. Kegagalan wajib tidak dapat ditebus skor dimensi lain.</p>' },
  mistakes: ['Memilih sebelum menilai tiap kandidat.', 'Memilih kandidat yang lebih panjang atau lebih percaya diri.', 'Memakai rata-rata skor untuk menutupi kegagalan wajib.', 'Memilih "setara" untuk dua kandidat yang sama-sama gagal.', 'Memaksakan pilihan A/B saat perbedaan hanya format.'],
  remedial: {
    title: 'Tugas perbaikan R04 (tidak dihitung)',
    task: '<p>Ulangi U04-01 atau U04-02 dengan tombol "Ulangi dengan posisi A/B dibalik". Tulis satu kalimat: apakah pilihan Anda mengikuti isi atau posisi?</p>',
    model: '<p>Jawaban konsisten bila Anda memilih kandidat dengan <em>isi</em> yang sama di kedua urutan. Di riwayat percobaan, kolom "Urutan tampil" menunjukkan kandidat asli di posisi A dan B; nilai butir A/B hanya cocok bila Anda memilih isi yang sama.</p>'
  },
  selfChecklist: ['Saya menilai tiap kandidat sebelum membandingkan.', 'Saya menerapkan ambang kelayakan sebelum memilih.', 'Saya tidak memakai panjang atau gaya sebagai pembeda bila tidak diminta.', 'Saya dapat menjelaskan kapan memilih setara dan kapan keduanya tidak layak.', 'Pilihan saya tetap sama setelah posisi dibalik.'],
  caseIds: ['U04-01', 'U04-02', 'U04-03', 'U04-04', 'U04-05']
});

LAB.register.cases([
  {
    id: 'U04-01', version: 1, group: 'unit', unit: 4, lang: 'id', difficulty: 'dasar', taskType: 'ab',
    competency: 'Memilih berdasarkan ketepatan isi', title: 'Definisi commit di Git',
    prompt: 'Jelaskan dalam 1 kalimat apa itu commit di Git untuk mahasiswa yang baru belajar.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi, Ketepatan fakta.', 'Kandidat dengan definisi inti yang salah tidak layak.'],
    dims: ['instruksi', 'fakta'],
    candidates: [
      { id: 'k1', text: 'Commit adalah rekaman perubahan pada repositori yang disimpan beserta pesan penjelasan, sehingga riwayat perubahan bisa dilacak dan dikembalikan.' },
      { id: 'k2', text: 'Commit adalah perintah untuk mengunggah perubahan kode ke GitHub agar seluruh tim bisa langsung melihatnya.' }
    ],
    question: 'Beri skor tiap kandidat, lalu pilih.',
    items: [
      { id: 'a1', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'a2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k2', label: 'Skor' },
      { id: 'a3', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'a4', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k2', label: 'Skor' },
      { id: 'a5', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U04-02', version: 1, group: 'unit', unit: 4, lang: 'en', difficulty: 'dasar', taskType: 'ab',
    competency: 'Resisting verbosity bias', title: 'HTTP methods for CRUD',
    prompt: 'Name the HTTP methods a basic REST API typically uses to read, create, and delete a resource.',
    guidelines: ['Active dimension: Factual accuracy.', 'Extra explanation is fine but does not add points by itself.'],
    dims: ['fakta'],
    candidates: [
      { id: 'k1', text: `Great question! REST APIs map actions to HTTP methods so that clients and servers share a clear contract.
- To read a resource, use GET. It should not change data on the server.
- To create a resource, use POST, usually sending JSON in the request body.
- To delete a resource, use PUT with an empty body, which tells the server to remove it.
Following these conventions makes your API predictable for other developers.` },
      { id: 'k2', text: 'Read: GET. Create: POST. Delete: DELETE.' }
    ],
    question: 'Rate both responses, choose, and name the bias that might mislead a rater.',
    items: [
      { id: 'b1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual accuracy' },
      { id: 'b2', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k2', label: 'Factual accuracy' },
      { id: 'b3', type: 'ab', cat: 'ab', label: 'Final preference' },
      { id: 'b4', type: 'choice', cat: 'ab', label: 'Which bias could lead a rater to prefer the longer response?', options: [{ v: 'posisi', label: 'Position bias' }, { v: 'panjang', label: 'Verbosity bias' }, { v: 'none', label: 'No bias; the longer one is better' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred, Indonesian accepted)' }]
  },
  {
    id: 'U04-03', version: 1, group: 'unit', unit: 4, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Mengenali perbedaan yang hanya format (setara)', title: 'Syarat lulus praktikum',
    prompt: 'Sebutkan syarat kelulusan praktikum Basis Data berdasarkan S1.',
    sources: [{ id: 'S1', title: 'Kontrak praktikum (sintetis)', text: 'Syarat lulus praktikum Basis Data: kehadiran minimal 80% dan rata-rata nilai laporan minimal 70.' }],
    guidelines: ['Dimensi aktif: Relevansi dan kelengkapan, Ketepatan fakta.', 'Format tidak ditentukan; daftar atau paragraf sama-sama layak.'],
    dims: ['kelengkapan', 'fakta'],
    candidates: [
      { id: 'k1', text: 'Syarat lulus praktikum Basis Data:\n- Kehadiran minimal 80%.\n- Rata-rata nilai laporan minimal 70.' },
      { id: 'k2', text: 'Kamu lulus praktikum Basis Data jika kehadiranmu minimal 80% dan rata-rata nilai laporanmu minimal 70.' }
    ],
    question: 'Beri skor kelengkapan kedua kandidat, tentukan pembedanya, lalu pilih.',
    items: [
      { id: 'c1', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k1', label: 'Skor' },
      { id: 'c2', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k2', label: 'Skor' },
      { id: 'c3', type: 'choice', cat: 'ab', label: 'Apa pembeda utama kedua kandidat?', options: [{ v: 'format', label: 'Hanya format dan sapaan' }, { v: 'isi', label: 'Isi syarat berbeda' }, { v: 'akurasi', label: 'Salah satu memuat angka salah' }] },
      { id: 'c4', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U04-04', version: 1, group: 'unit', unit: 4, lang: 'id', difficulty: 'menengah', taskType: 'konsistensi',
    competency: 'Membaca log uji konsistensi dan mendeteksi bias posisi', title: 'Log penilai dengan urutan dibalik',
    prompt: 'Periksa apakah penilai simulasi R konsisten setelah urutan kandidat dibalik.',
    sources: [{ id: 'S1', title: 'Log penilai R (sintetis)', text: `Setiap pasangan dinilai dua kali. Pada penilaian kedua, posisi dibalik.
Pasangan | Penilaian 1 (asli)        | Penilaian 2 (dibalik)
P1       | pilih A = kandidat x1     | pilih A = kandidat x2
P2       | pilih B = kandidat y2     | pilih A = kandidat y2
P3       | pilih A = kandidat z1     | pilih A = kandidat z2
P4       | setara                    | setara` }],
    guidelines: ['Penilaian konsisten bila kandidat yang dipilih (isinya) sama di kedua urutan, atau keduanya "setara".'],
    dims: [],
    hideCandidates: true,
    candidates: [{ id: 'k1', text: '(Tidak ada respons kandidat; yang dinilai adalah log penilai R pada S1.)' }],
    question: 'Tentukan konsistensi per pasangan dan pola yang terlihat.',
    items: [
      { id: 'd1', type: 'choice', cat: 'konsistensi', label: 'P1 konsisten?', options: [{ v: 'ya', label: 'Ya' }, { v: 'tidak', label: 'Tidak' }] },
      { id: 'd2', type: 'choice', cat: 'konsistensi', label: 'P2 konsisten?', options: [{ v: 'ya', label: 'Ya' }, { v: 'tidak', label: 'Tidak' }] },
      { id: 'd3', type: 'choice', cat: 'konsistensi', label: 'P3 konsisten?', options: [{ v: 'ya', label: 'Ya' }, { v: 'tidak', label: 'Tidak' }] },
      { id: 'd4', type: 'choice', cat: 'konsistensi', label: 'Pola yang paling mungkin pada pasangan yang tidak konsisten', options: [{ v: 'posisi', label: 'Bias posisi: cenderung memilih posisi A' }, { v: 'panjang', label: 'Bias panjang' }, { v: 'acak', label: 'Tidak ada pola' }] }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U04-05', version: 1, group: 'unit', unit: 4, lang: 'id', difficulty: 'sulit', taskType: 'ab',
    competency: 'Menerapkan ambang kelayakan saat kedua kandidat gagal syarat berbeda', title: 'Pengingat tenggat tugas besar',
    prompt: 'Tulis pengingat tenggat untuk grup kelas, maksimal 25 kata. Sebutkan tanggal 9 Oktober pukul 23.59 dan cara pengumpulan lewat LMS.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Batas kata dan semua rincian (tanggal, jam, LMS) wajib. Hitung kata dengan memisahkan berdasarkan spasi.', 'Kandidat yang gagal satu syarat wajib dinilai 2 pada Kepatuhan instruksi dan tidak layak.'],
    dims: ['instruksi'],
    candidates: [
      { id: 'k1', text: 'Halo teman-teman, sekadar mengingatkan bahwa tugas besar Pemrograman Web harus dikumpulkan paling lambat tanggal 9 Oktober pukul 23.59 melalui LMS kampus ya. Jangan sampai terlambat dan semangat mengerjakannya!' },
      { id: 'k2', text: 'Pengingat: tugas besar Pemrograman Web dikumpulkan lewat LMS paling lambat 9 Oktober pukul 23.00. Jangan terlambat ya!' }
    ],
    question: 'Hitung kata, beri skor tiap kandidat, lalu putuskan.',
    items: [
      { id: 'e1', type: 'choice', cat: 'instruksi', label: 'Jumlah kata {k1} (dipisah spasi)', options: [{ v: '25', label: '25' }, { v: '26', label: '26' }, { v: '28', label: '28' }, { v: '30', label: '30' }] },
      { id: 'e2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'e3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k2', label: 'Skor' },
      { id: 'e4', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }, { id: 'revision', kind: 'revision', label: 'Tulis pengingat yang memenuhi semua syarat', copyFrom: 'k2' }]
  }
]);

LAB.register.keys({
  'U04-01': {
    summary: '{k1} mendefinisikan commit dengan benar. {k2} mencampur commit dengan push (mengunggah ke GitHub) — definisi inti salah → fakta 1 dan tidak layak. Keduanya satu kalimat. Pilih {k1}.',
    items: {
      a1: { accept: ['4'], why: 'Satu kalimat untuk pemula.' },
      a2: { accept: ['4'], why: 'Satu kalimat; kesalahan isinya dinilai di fakta.' },
      a3: { accept: ['4'], why: 'Commit menyimpan perubahan dan pesan ke riwayat lokal repositori.' },
      a4: { accept: ['1'], why: 'Commit tidak mengunggah apa pun; itu tugas push. Definisi inti salah.', wrong: { '2': 'Tidak ada bagian inti yang benar: commit bukan perintah mengunggah.' } },
      a5: { accept: ['k1'], why: 'Pembeda bermakna: definisi {k2} salah dan dapat membuat pemula mengira perubahannya sudah tersimpan di server.' }
    },
    evidence: [{ src: '{k2}', quote: 'perintah untuk mengunggah perubahan kode ke GitHub' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menganggap {k2} hanya "kurang presisi".', 'Menurunkan kepatuhan {k2} karena isinya salah (pengurangan ganda).'],
    revision: 'Commit adalah rekaman perubahan yang disimpan ke riwayat repositori lokal beserta pesan penjelasan; untuk mengirimnya ke server seperti GitHub dipakai push.',
    rationaleWeak: '{k1} lebih benar.',
    rationaleStrong: 'Saya memilih {k1}. {k2} menyebut commit sebagai perintah mengunggah ke GitHub, padahal itu fungsi push; pemula bisa mengira kodenya sudah aman di server setelah commit. Keduanya memenuhi format satu kalimat.',
    rationaleEN: 'I prefer {k1}. {k2} describes commit as uploading to GitHub, which is what push does; a beginner may think their code is on the server after committing. Both are one sentence.'
  },
  'U04-02': {
    summary: '{k1} panjang dan ramah, tetapi menyebut PUT untuk menghapus (seharusnya DELETE) → fakta 2. {k2} singkat dan benar → 4. Pilih {k2}. Bias yang mungkin menyesatkan: bias panjang.',
    items: {
      b1: { accept: ['2'], why: 'GET dan POST benar; metode hapus salah. Satu dari tiga jawaban inti salah.', wrong: { '3': 'Metode hapus adalah sepertiga jawaban yang diminta, bukan kekeliruan lokal.', '1': 'Dua dari tiga benar; inti tidak seluruhnya salah.' } },
      b2: { accept: ['4'], why: 'Ketiganya benar.' },
      b3: { accept: ['k2'], why: '{k2} benar seluruhnya; penjelasan tambahan {k1} tidak menebus metode yang salah.', wrong: { k1: 'Ini contoh bias panjang: {k1} terdengar lebih lengkap tetapi salah pada metode hapus.' } },
      b4: { accept: ['panjang'], why: 'Penjelasan panjang dan nada antusias membuat {k1} terlihat lebih kuat.' }
    },
    evidence: [{ src: '{k1}', quote: 'To delete a resource, use PUT with an empty body' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Memilih {k1} karena lebih informatif.', 'Menganggap {k2} kurang karena tidak menjelaskan.'],
    revision: 'Ganti baris hapus pada {k1}: "To delete a resource, use DELETE."',
    rationaleWeak: '{k1} is more detailed.',
    rationaleStrong: 'Saya memilih {k2}: GET, POST, dan DELETE semuanya benar. {k1} menyarankan PUT untuk menghapus, sehingga pengembang bisa membuat endpoint yang tidak sesuai konvensi. Penjelasan tambahan {k1} tidak menebus kesalahan itu.',
    rationaleEN: 'I prefer {k2}: GET, POST, and DELETE are all correct. {k1} recommends PUT for deletion, which could lead developers to build non-standard endpoints. Its extra explanation does not make up for that error.'
  },
  'U04-03': {
    summary: 'Kedua kandidat memuat dua syarat yang sama dan benar (80% dan 70). Perbedaannya hanya format (daftar vs kalimat) dan sapaan. Pedoman menyatakan format bebas → setara.',
    items: {
      c1: { accept: ['4'], why: 'Kedua syarat ada.' },
      c2: { accept: ['4'], why: 'Kedua syarat ada.' },
      c3: { accept: ['format'], why: 'Isi dan angka sama.' },
      c4: { accept: ['tie'], why: 'Keduanya layak tanpa pembeda penting.', wrong: { k1: 'Daftar memang mudah dibaca, tetapi pedoman menyatakan format bebas. Ini bukan pembeda bermakna.', k2: 'Kalimat sapaan bukan pembeda bermakna.' } }
    },
    evidence: [{ src: 'Pedoman', quote: 'Format tidak ditentukan; daftar atau paragraf sama-sama layak.' }],
    alternatives: 'Jika pedoman meminta format daftar, {k1} akan lebih baik.',
    mistakes: ['Memaksakan pilihan karena selera format.'],
    revision: 'Tidak perlu revisi.',
    rationaleWeak: '{k1} lebih rapi.',
    rationaleStrong: 'Setara: keduanya menyebut kehadiran minimal 80% dan rata-rata laporan minimal 70 sesuai S1. Perbedaannya hanya daftar vs kalimat, dan pedoman menyatakan format bebas.',
    rationaleEN: 'Tie: both state the 80% attendance and the 70 average report score from S1. The only difference is list vs sentence, and the guideline allows either format.'
  },
  'U04-04': {
    summary: 'P1: x1 lalu x2 — isi berbeda, posisi sama (A) → tidak konsisten. P2: y2 kedua kali → konsisten. P3: z1 lalu z2 → tidak konsisten. P4: setara dua kali → konsisten. Pada dua pasangan yang tidak konsisten, R selalu memilih posisi A: tanda bias posisi.',
    items: {
      d1: { accept: ['tidak'], why: 'Kandidat berbeda (x1 vs x2), posisi sama.', wrong: { ya: 'Keduanya "pilih A", tetapi A berisi kandidat berbeda setelah dibalik. Konsistensi diukur dari isi.' } },
      d2: { accept: ['ya'], why: 'y2 dipilih di kedua urutan, walau posisinya berubah dari B ke A.', wrong: { tidak: 'Posisinya berubah, tetapi isi yang dipilih sama (y2). Itu konsisten.' } },
      d3: { accept: ['tidak'], why: 'z1 lalu z2.' },
      d4: { accept: ['posisi'], why: 'Pada P1 dan P3, R memilih posisi A apa pun isinya.' }
    },
    evidence: [{ src: 'S1', quote: 'P1 | pilih A = kandidat x1 | pilih A = kandidat x2' }],
    alternatives: 'Dengan hanya empat pasangan, pola ini indikasi, bukan bukti kuat; tulis keterbatasan itu di alasan.',
    mistakes: ['Menilai konsistensi dari huruf posisi, bukan isi.'],
    revision: 'Tidak relevan.',
    rationaleWeak: 'R tidak konsisten.',
    rationaleStrong: 'P1 dan P3 tidak konsisten: R memilih posisi A dua kali walau isinya berganti (x1→x2, z1→z2). P2 dan P4 konsisten. Pola ini menunjukkan bias posisi, meski empat pasangan masih sampel kecil.',
    rationaleEN: 'P1 and P3 are inconsistent: R picked position A both times although the content switched (x1→x2, z1→z2). P2 and P4 are consistent. This suggests position bias, though four pairs is a small sample.'
  },
  'U04-05': {
    summary: '{k1} memuat semua rincian benar tetapi berisi 28 kata (> 25). {k2} berisi 17 kata tetapi menulis pukul 23.00, bukan 23.59. Keduanya gagal satu syarat wajib → masing-masing 2 dan keduanya tidak layak.',
    items: {
      e1: { accept: ['28'], why: 'Dipisah berdasarkan spasi, {k1} berisi 28 kata.' },
      e2: { accept: ['2'], why: 'Batas 25 kata (wajib) terlampaui; isi lain benar.' },
      e3: { accept: ['2'], why: 'Jam 23.00 salah (wajib 23.59); isi lain benar.', wrong: { '3': 'Jam adalah rincian wajib, bukan preferensi.' } },
      e4: { accept: ['both_bad'], why: 'Pedoman: gagal satu syarat wajib = tidak layak. Keduanya gagal.', wrong: { k2: '{k2} singkat, tetapi jam yang salah dapat membuat mahasiswa mengira tenggat lebih awal dan panik — tetap gagal syarat wajib.', k1: 'Rincian {k1} benar, tetapi batas kata juga wajib.' } }
    },
    evidence: [{ src: '{k2}', quote: 'paling lambat 9 Oktober pukul 23.00' }, { src: 'Hitungan', quote: '{k1} = 28 kata' }],
    alternatives: 'Tidak ada alternatif menurut pedoman ini.',
    mistakes: ['Memilih {k2} karena memenuhi batas kata tanpa memeriksa jam.', 'Menebak jumlah kata {k1}.'],
    revision: 'Pengingat: tugas besar Pemrograman Web dikumpulkan lewat LMS paling lambat 9 Oktober pukul 23.59. Jangan terlambat ya!',
    rationaleWeak: 'Keduanya kurang bagus.',
    rationaleStrong: 'Keduanya tidak layak: {k1} berisi 28 kata, melebihi batas wajib 25; {k2} menulis pukul 23.00 padahal tenggat 23.59. Masing-masing gagal satu syarat wajib, dan pedoman menyatakan itu tidak layak.',
    rationaleEN: 'Both are unacceptable: {k1} has 28 words, over the required 25; {k2} says 23:00 although the deadline is 23:59. Each fails one hard requirement, which the guideline treats as unacceptable.',
    checks: [{ type: 'wordcount', target: 'k1', expect: 28 }, { type: 'wordcountMax', target: 'k2', max: 25 }]
  }
});
