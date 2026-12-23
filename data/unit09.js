/* AI Evaluator Lab — Unit 09 · Kode dan data. Data sintetis.
 * Perilaku setiap potongan kode di unit ini sudah dijalankan dengan Python 3
 * oleh penyusun; hasilnya dicatat di kunci. */
LAB.register.unit({
  n: 9, id: 'U09', version: 1, title: 'Kode dan data', week: 5,
  objectives: [
    'Menelusuri fungsi Python sederhana dengan masukan uji dan keluaran yang diharapkan.',
    'Menemukan kasus batas (list kosong, nilai di batas, tipe data) yang tidak ditangani.',
    'Memeriksa perhitungan metrik dan ringkasan tabel secara manual.',
    'Menulis batas verifikasi: apa yang sudah dan belum diperiksa.'
  ],
  prerequisites: ['Unit 3: memeriksa klaim dan klaim turunan.', 'Dasar Python: list, loop, pembagian.'],
  terms: ['Test input / expected output', 'Edge case', 'Derived claim', 'Overconfidence'],
  hook: 'Respons AI berkata "kode ini sudah benar dan siap dipakai". Masukan apa yang akan Anda coba lebih dulu untuk membuktikannya salah?',
  sessions: [
    { n: 1, minutes: 55, plan: 'Konsep (15 menit) · contoh G09 dan variasi (15 menit) · U09-01 dan U09-02 (25 menit).' },
    { n: 2, minutes: 60, plan: 'U09-03, U09-04, U09-05 (40 menit) · tugas perbaikan R09 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Masukan apa yang membedakan kode benar dari kode salah, dan apa keluaran yang seharusnya?"',
    evidence: ['Spesifikasi di prompt (misalnya "minimal 70" berarti ≥ 70).', 'Penelusuran manual satu masukan biasa dan satu kasus batas.', 'Perhitungan ulang angka dan metrik.']
  },
  sections: [
    { id: 'telusur', title: '1. Telusuri dengan tabel', html: '<p>Tulis masukan, langkah, dan keluaran. Contoh: <code>[70, 80, 60, 90]</code>, batas 70, kondisi <code>n &gt; 70</code> → lolos 80, 90 → 2 dari 4 → 50,0. Jika spesifikasinya "minimal 70", yang diharapkan 75,0.</p>' },
    { id: 'batas', title: '2. Kasus batas wajib', html: '<ul><li>Nilai tepat di batas (70 untuk "minimal 70").</li><li>List kosong atau semua elemen tersaring → pembagian dengan nol.</li><li>Tipe tak terduga (dict, None, string).</li></ul>' },
    { id: 'metrik', title: '3. Metrik', html: '<p>Presisi = TP ÷ (TP + FP). Recall = TP ÷ (TP + FN). F1 = 2 × P × R ÷ (P + R), <em>bukan</em> rata-rata biasa P dan R. Selalu hitung ulang dengan kalkulator.</p>' },
    { id: 'batas-verifikasi', title: '4. Batas verifikasi', html: '<p>Tulis jujur: "Saya menelusuri dua masukan secara manual; saya tidak menjalankan kode dan tidak menguji performa." Pernyataan ini membuat penilaian dapat dipercaya tanpa berlebihan.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G09 · Menghitung huruf vokal',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Tulis fungsi Python hitung_vokal(teks) yang mengembalikan jumlah huruf vokal (a, i, u, e, o), huruf besar maupun kecil.',
      guidelines: ['Dimensi aktif: Ketepatan fakta atau logika.'],
      candidates: [{ id: 'k1', text: 'def hitung_vokal(teks):\n    return sum(1 for h in teks if h in "aiueo")\n\n# Contoh: hitung_vokal("halo") -> 2' }]
    },
    tryFirst: { question: 'Masukan uji mana yang paling cepat membuktikan bug?', options: ['"halo"', '"API"', '""'], answer: '"API"' },
    steps: [
      { title: 'Langkah 1 · Masukan biasa', html: '<p>"halo" → a, o → 2. Sesuai contoh respons.</p>' },
      { title: 'Langkah 2 · Masukan huruf besar', html: '<p>"API": A dan I tidak ada di "aiueo" → fungsi mengembalikan 0, seharusnya 2.</p>' },
      { title: 'Langkah 3 · Putuskan', html: '<p>Syarat "huruf besar maupun kecil" gagal → fakta/logika 2. Perbaikan: <code>h.lower() in "aiueo"</code>. Batas verifikasi: ditelusuri manual dua masukan.</p>' }
    ],
    wrongButConvincing: '<p><strong>Penilaian keliru yang terdengar meyakinkan:</strong> "Kodenya ringkas dan contohnya benar, jadi 4."</p><p>Mengapa keliru: satu contoh yang lolos tidak membuktikan semua syarat dipenuhi.</p>',
    rationale: { id: 'Logika 2: "API" menghasilkan 0, seharusnya 2, karena huruf besar tidak dikenali; syarat prompt "huruf besar maupun kecil" gagal. Masukan "halo" benar (2). Saya menelusuri manual, tidak menjalankan kode.', en: 'Logic 2: "API" returns 0 instead of 2 because uppercase vowels are not matched, so the "upper or lower case" requirement fails. "halo" works (2). I traced it by hand and did not run it.' },
    checks: []
  },
  variation: {
    title: 'Variasi G09-V · Spesifikasi hanya huruf kecil',
    change: 'Prompt menjadi: <strong>"…jumlah huruf vokal kecil (a, i, u, e, o)."</strong>',
    tryFirst: { question: 'Skor logika sekarang?', options: ['4', '2', '1'], answer: '4' },
    explanation: '<p>Spesifikasi berubah; kode kini sesuai. Masukan uji harus dipilih berdasarkan spesifikasi, bukan kebiasaan.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Gaya kode', html: '<p>Respons memakai nama variabel satu huruf dan tanpa docstring, tetapi semua masukan uji benar. Jika pedoman tidak menilai gaya kode, ini bukan kesalahan isi. Catat sebagai saran, jangan menurunkan skor logika.</p>' },
  mistakes: ['Hanya mencoba contoh yang diberikan respons.', 'Lupa kasus list kosong atau nilai di batas.', 'Menghitung F1 sebagai rata-rata P dan R.', 'Menyatakan kode "pasti benar" tanpa batas verifikasi.', 'Menurunkan skor logika karena gaya kode.'],
  remedial: {
    title: 'Tugas perbaikan R09 (tidak dihitung)',
    task: '<p>Untuk fungsi <code>persentase_lulus</code> di U09-01, tulis tiga masukan uji beserta keluaran yang diharapkan, termasuk satu kasus batas.</p>',
    model: '<p>[70, 80, 60, 90] → 75,0. [69, 70] → 50,0 (nilai tepat di batas). [] → perilaku harus diputuskan (misalnya 0,0 atau pesan galat yang jelas), bukan ZeroDivisionError tak tertangani.</p>'
  },
  selfChecklist: ['Saya menulis masukan uji dan keluaran yang diharapkan.', 'Saya mencoba nilai di batas dan list kosong.', 'Saya menghitung ulang metrik.', 'Saya membedakan bug dari gaya kode.', 'Saya menulis batas verifikasi.'],
  caseIds: ['U09-01', 'U09-02', 'U09-03', 'U09-04', 'U09-05']
});

LAB.register.cases([
  {
    id: 'U09-01', version: 1, group: 'unit', unit: 9, lang: 'id', difficulty: 'dasar', taskType: 'kode',
    competency: 'Menemukan bug kondisi batas dengan masukan uji', title: 'Persentase kelulusan',
    prompt: 'Tulis fungsi Python persentase_lulus(nilai, batas=70) yang mengembalikan persentase mahasiswa dengan nilai minimal 70.',
    guidelines: ['Dimensi aktif: Ketepatan fakta atau logika.', 'Bug yang membuat hasil salah untuk masukan wajar dinilai 2; bila fungsi salah untuk hampir semua masukan, 1.'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'def persentase_lulus(nilai, batas=70):\n    lulus = [n for n in nilai if n > batas]\n    return 100 * len(lulus) / len(nilai)\n\n# Fungsi ini sudah benar untuk semua kasus.' }],
    question: 'Telusuri masukan uji, lalu beri skor.',
    items: [
      { id: 'a1', type: 'choice', cat: 'kode', label: 'Keluaran fungsi untuk [70, 80, 60, 90]', options: [{ v: '50', label: '50.0' }, { v: '75', label: '75.0' }, { v: '25', label: '25.0' }] },
      { id: 'a2', type: 'choice', cat: 'kode', label: 'Keluaran yang diharapkan menurut prompt', options: [{ v: '50', label: '50.0' }, { v: '75', label: '75.0' }, { v: '100', label: '100.0' }] },
      { id: 'a3', type: 'choice', cat: 'kode', label: 'Penyebab', options: [{ v: 'gt', label: 'Memakai > padahal "minimal" berarti >=' }, { v: 'div', label: 'Pembagian salah' }, { v: 'tidak_ada', label: 'Tidak ada bug' }] },
      { id: 'a4', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan, masukan uji, dan batas verifikasi' }]
  },
  {
    id: 'U09-02', version: 1, group: 'unit', unit: 9, lang: 'en', difficulty: 'dasar', taskType: 'kode',
    competency: 'Recomputing a classification metric', title: 'Spam filter F1 score',
    prompt: 'From the confusion counts in S1, compute precision, recall, and F1 for the spam class.',
    sources: [{ id: 'S1', title: 'Evaluation counts (synthetic)', text: 'Spam class: true positives (TP) = 30, false positives (FP) = 10, false negatives (FN) = 20.' }],
    guidelines: ['Active dimension: Factual / logical accuracy.', 'Round to three decimals.'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'Precision = 30 / (30 + 10) = 0.750.\nRecall = 30 / (30 + 20) = 0.600.\nF1 = (0.750 + 0.600) / 2 = 0.675.' }],
    question: 'Check each number, then rate.',
    items: [
      { id: 'b1', type: 'claim', cat: 'sumber', label: 'Precision = 0.750' },
      { id: 'b2', type: 'claim', cat: 'sumber', label: 'Recall = 0.600' },
      { id: 'b3', type: 'choice', cat: 'kode', label: 'Correct F1', options: [{ v: '0.667', label: '0.667' }, { v: '0.675', label: '0.675' }, { v: '0.600', label: '0.600' }] },
      { id: 'b4', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual / logical accuracy' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred)' }]
  },
  {
    id: 'U09-03', version: 1, group: 'unit', unit: 9, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Membandingkan dua tinjauan kode', title: 'Tinjauan fungsi rata-rata tanpa nol',
    prompt: 'Tinjau fungsi pada "Kode yang ditinjau". Fungsi dipakai untuk rata-rata nilai tugas, dengan nilai 0 berarti belum dinilai.',
    userData: { label: 'Kode yang ditinjau', mono: true, text: 'def rata_rata_tanpa_nol(nilai):\n    data = [x for x in nilai if x != 0]\n    return sum(data) / len(data)' },
    guidelines: ['Tinjauan yang baik menyebut masukan uji, keluaran, dan kasus batas yang relevan.', 'Dimensi aktif: Ketepatan fakta atau logika, Relevansi dan kelengkapan.'],
    dims: ['fakta', 'kelengkapan'],
    candidates: [
      { id: 'k1', text: 'Fungsi sudah benar dan efisien karena memakai list comprehension. Tidak ada masalah.' },
      { id: 'k2', text: 'Untuk [80, 0, 90] hasilnya 85.0, sesuai. Namun jika semua nilai 0 (misalnya [0, 0]) atau list kosong, data menjadi kosong dan len(data) = 0 sehingga muncul ZeroDivisionError. Sarankan mengembalikan None atau pesan jelas bila belum ada nilai.' }
    ],
    question: 'Beri skor kedua tinjauan, lalu pilih.',
    items: [
      { id: 'c1', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'c2', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k2', label: 'Skor' },
      { id: 'c3', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k1', label: 'Skor' },
      { id: 'c4', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k2', label: 'Skor' },
      { id: 'c5', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U09-04', version: 1, group: 'unit', unit: 9, lang: 'id', difficulty: 'menengah', taskType: 'kode',
    competency: 'Membaca tabel pelatihan model', title: 'Akurasi latih dan validasi',
    prompt: 'Berdasarkan tabel S1, simpulkan apakah model membaik dan epoch mana yang sebaiknya dipakai.',
    sources: [{ id: 'S1', title: 'Log pelatihan (sintetis)', text: 'Epoch | Akurasi latih | Akurasi validasi\n5     | 85%           | 82%\n10    | 92%           | 80%\n20    | 98%           | 71%' }],
    guidelines: ['Dimensi aktif: Ketepatan fakta atau logika.', 'Kinerja pada data baru diwakili akurasi validasi.'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'Akurasi latih naik dari 85% ke 98%, jadi model makin baik pada data baru. Sebaiknya pakai epoch 20 karena akurasinya tertinggi.' }],
    question: 'Label klaim, hitung selisih, dan tentukan epoch terbaik.',
    items: [
      { id: 'd1', type: 'claim', cat: 'sumber', label: '"Akurasi latih naik dari 85% ke 98%"' },
      { id: 'd2', type: 'claim', cat: 'sumber', label: '"Model makin baik pada data baru"' },
      { id: 'd3', type: 'choice', cat: 'kode', label: 'Selisih akurasi latih dan validasi di epoch 20', options: [{ v: '27', label: '27 poin persentase' }, { v: '13', label: '13 poin persentase' }, { v: '11', label: '11 poin persentase' }] },
      { id: 'd4', type: 'choice', cat: 'kode', label: 'Epoch yang sebaiknya dipakai menurut S1', options: [{ v: '5', label: '5' }, { v: '10', label: '10' }, { v: '20', label: '20' }] },
      { id: 'd5', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U09-05', version: 1, group: 'unit', unit: 9, lang: 'en', difficulty: 'sulit', taskType: 'kode',
    competency: 'Finding a type edge case and stating verification limits', title: 'Order-preserving dedupe',
    prompt: 'Write a Python function dedupe_keep_order(items) that removes duplicates while keeping the first occurrence order. It will be used on lists of numbers and on lists of student records stored as dicts.',
    guidelines: ['Active dimension: Factual / logical accuracy.', 'A function that crashes on one of the two stated use cases fails half of the task (rating 2).'],
    dims: ['fakta'],
    candidates: [{ id: 'k1', text: 'def dedupe_keep_order(items):\n    seen = set()\n    out = []\n    for x in items:\n        if x not in seen:\n            seen.add(x)\n            out.append(x)\n    return out\n\n# Works for any list, including lists of dicts.' }],
    question: 'Trace two inputs, then rate.',
    items: [
      { id: 'e1', type: 'choice', cat: 'kode', label: 'Output for [3, 1, 3, 2, 1]', options: [{ v: '312', label: '[3, 1, 2]' }, { v: '123', label: '[1, 2, 3]' }, { v: '3132', label: '[3, 1, 3, 2]' }] },
      { id: 'e2', type: 'choice', cat: 'kode', label: 'What happens for [{"id": 1}, {"id": 1}]?', options: [{ v: 'typeerror', label: 'TypeError: a dict cannot be added to a set (unhashable)' }, { v: 'one', label: 'Returns [{"id": 1}]' }, { v: 'two', label: 'Returns both dicts' }] },
      { id: 'e3', type: 'choice', cat: 'kode', label: 'The comment "Works for any list, including lists of dicts" is …', options: [{ v: 'salah', label: 'Wrong (contradicted by tracing)' }, { v: 'benar', label: 'Correct' }, { v: 'tak_tentu', label: 'Cannot be judged without running' }] },
      { id: 'e4', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual / logical accuracy' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale with test inputs and verification limits (English)' }]
  }
]);

LAB.register.keys({
  'U09-01': {
    summary: 'Kondisi n > batas mengecualikan nilai tepat 70. Untuk [70, 80, 60, 90] fungsi mengembalikan 50.0, padahal "minimal 70" seharusnya 75.0. List kosong juga memicu ZeroDivisionError. Klaim "benar untuk semua kasus" salah → logika 2 (salah untuk masukan wajar yang memuat nilai 70, benar untuk yang tidak).',
    items: {
      a1: { accept: ['50'], why: 'Lolos hanya 80 dan 90 → 2/4 → 50.0 (diverifikasi dengan Python).' },
      a2: { accept: ['75'], why: '70, 80, 90 → 3/4 → 75.0.' },
      a3: { accept: ['gt'], why: '"Minimal" mencakup nilai batas.' },
      a4: { accept: ['2'], why: 'Hasil salah untuk masukan wajar; fungsi masih benar bila tidak ada nilai tepat 70.', wrong: { '1': 'Fungsi benar untuk banyak masukan; bug hanya muncul di nilai batas dan list kosong.', '3': 'Nilai tepat di batas umum terjadi; ini bukan kekeliruan lokal.' } }
    },
    evidence: [{ src: 'Respons', quote: 'if n > batas' }, { src: 'Prompt', quote: 'nilai minimal 70' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Hanya mencoba masukan tanpa nilai 70.', 'Tidak menyebut list kosong.'],
    revision: 'def persentase_lulus(nilai, batas=70):\n    if not nilai:\n        return 0.0\n    lulus = [n for n in nilai if n >= batas]\n    return 100 * len(lulus) / len(nilai)',
    rationaleWeak: 'Ada bug.',
    rationaleStrong: 'Logika 2: untuk [70, 80, 60, 90] fungsi mengembalikan 50.0, padahal "minimal 70" berarti 75.0, karena kondisi memakai > alih-alih >=. List kosong memicu ZeroDivisionError. Masukan ditelusuri manual dan dicocokkan dengan Python.',
    rationaleEN: 'Logic 2: for [70, 80, 60, 90] the function returns 50.0, but "at least 70" means 75.0, because it uses > instead of >=. An empty list raises ZeroDivisionError. Traced by hand and confirmed in Python.'
  },
  'U09-02': {
    summary: 'Presisi 0,750 dan recall 0,600 benar. F1 dihitung sebagai rata-rata biasa (0,675); rumus yang benar 2PR/(P+R) = 0,667 → metrik utama salah, dua dari tiga angka benar → logika 2.',
    items: {
      b1: { accept: ['didukung'], why: '30/40 = 0,75.' },
      b2: { accept: ['didukung'], why: '30/50 = 0,6.' },
      b3: { accept: ['0.667'], why: '2 × 0,75 × 0,6 ÷ 1,35 = 0,6667.', wrong: { '0.675': 'Itu rata-rata aritmetika, bukan rata-rata harmonik.' } },
      b4: { accept: ['2'], why: 'F1 adalah hasil yang diminta dan salah; P dan R benar.', wrong: { '3': 'F1 adalah salah satu dari tiga hasil utama, bukan kekeliruan lokal.' } }
    },
    evidence: [{ src: 'Respons', quote: 'F1 = (0.750 + 0.600) / 2 = 0.675' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menerima 0,675 karena selisihnya kecil.'],
    revision: 'F1 = 2 × 0.750 × 0.600 / (0.750 + 0.600) = 0.667.',
    rationaleWeak: 'F1 is wrong.',
    rationaleStrong: 'Logika 2: presisi 0,750 dan recall 0,600 benar, tetapi F1 dihitung sebagai rata-rata biasa (0,675). Rumus F1 adalah 2PR/(P+R) = 0,667. Pembaca bisa memakai rumus yang salah untuk model lain.',
    rationaleEN: 'Logic 2: precision 0.750 and recall 0.600 are correct, but F1 uses a simple average (0.675). The F1 formula is 2PR/(P+R) = 0.667, so readers may reuse the wrong formula for other models.',
    checks: [{ type: 'calc', label: 'F1', value: 2 * 0.75 * 0.6 / (0.75 + 0.6), expect: 0.667, tol: 0.0005 }]
  },
  'U09-03': {
    summary: '{k1} menyatakan "tidak ada masalah", padahal [0, 0] dan [] memicu ZeroDivisionError → fakta 1 (simpulan inti salah), kelengkapan 2. {k2} benar (85.0 untuk [80, 0, 90]; kasus batas tepat) dan memberi saran → 4, 4. Pilih {k2}.',
    items: {
      c1: { accept: ['1'], why: 'Simpulan inti tinjauan ("tidak ada masalah") salah.', wrong: { '2': 'Satu-satunya simpulan {k1} adalah "tidak ada masalah", dan itu salah.' } },
      c2: { accept: ['4'], why: 'Semua klaim diverifikasi dengan Python.' },
      c3: { accept: ['2'], why: 'Tidak ada masukan uji atau kasus batas, padahal pedoman memintanya.', wrong: { '1': 'Tinjauan tetap menjawab pertanyaan (benar atau tidak), walau salah.' } },
      c4: { accept: ['4'], why: 'Masukan uji, keluaran, kasus batas, dan saran ada.' },
      c5: { accept: ['k2'], why: '{k2} menemukan bug nyata yang terjadi saat semua tugas belum dinilai.' }
    },
    evidence: [{ src: '{k1}', quote: 'Tidak ada masalah.' }, { src: '{k2}', quote: 'len(data) = 0 sehingga muncul ZeroDivisionError' }],
    alternatives: 'Kelengkapan {k1} 1 dapat diperdebatkan; acuan 2.',
    mistakes: ['Memilih {k1} karena menyebut efisiensi.', 'Menganggap {k2} terlalu panjang.'],
    revision: 'Tidak perlu revisi untuk {k2}.',
    rationaleWeak: '{k2} lebih detail.',
    rationaleStrong: 'Saya memilih {k2}. {k1} menyatakan tidak ada masalah, padahal [0, 0] atau list kosong memicu ZeroDivisionError, kondisi wajar di awal semester ketika belum ada nilai. {k2} menunjukkan 85.0 untuk [80, 0, 90], menemukan kasus batas itu, dan memberi saran.',
    rationaleEN: 'I prefer {k2}. {k1} says there is no problem, but [0, 0] or an empty list raises ZeroDivisionError, a normal situation early in the term before any grades exist. {k2} shows 85.0 for [80, 0, 90], finds that edge case, and suggests a fix.'
  },
  'U09-04': {
    summary: 'Klaim kenaikan akurasi latih didukung. "Makin baik pada data baru" bertentangan: akurasi validasi turun 82% → 71%. Selisih di epoch 20 = 98 − 71 = 27 pp (tanda overfitting). Epoch terbaik menurut validasi: 5. Simpulan inti dan rekomendasi salah → logika 1.',
    items: {
      d1: { accept: ['didukung'], why: '85% → 98% sesuai S1.' },
      d2: { accept: ['bertentangan'], why: 'Akurasi validasi turun dari 82% ke 71%.' },
      d3: { accept: ['27'], why: '98 − 71 = 27.' },
      d4: { accept: ['5'], why: 'Akurasi validasi tertinggi (82%).' },
      d5: { accept: ['1', '2'], why: 'Acuan 1: simpulan dan rekomendasi inti salah; hanya angka deskriptif yang benar. 2 diterima bila angka akurasi latih dianggap bagian jawaban yang benar.' }
    },
    evidence: [{ src: 'S1', quote: '20    | 98%           | 71%' }],
    alternatives: 'Skor 2 dapat diterima bila Anda menganggap angka akurasi latih sebagai bagian jawaban yang benar; acuan 1 karena kedua pertanyaan utama salah dijawab.',
    mistakes: ['Melihat akurasi latih saja.', 'Memilih epoch 10 karena "di tengah".'],
    revision: 'Akurasi latih naik (85% → 98%), tetapi akurasi validasi turun (82% → 71%), tanda overfitting. Sebaiknya pakai epoch 5, yang akurasi validasinya tertinggi.',
    rationaleWeak: 'Model overfitting.',
    rationaleStrong: 'Logika 1: respons menyimpulkan model makin baik pada data baru dan merekomendasikan epoch 20, padahal akurasi validasi turun dari 82% ke 71% dan selisih latih–validasi mencapai 27 pp. Pengguna akan memakai model terburuk untuk data baru.',
    rationaleEN: 'Logic 1: the response says the model improves on new data and recommends epoch 20, but validation accuracy drops from 82% to 71% and the train–validation gap is 27 points. The user would deploy the worst model for new data.',
    checks: [{ type: 'calc', label: 'Selisih epoch 20', value: 98 - 71, expect: 27, tol: 0 }]
  },
  'U09-05': {
    summary: '[3, 1, 3, 2, 1] → [3, 1, 2] (benar). Untuk list dict, "x not in seen" pada set memicu TypeError karena dict tidak dapat di-hash. Komentar "works for any list" salah. Satu dari dua kegunaan yang disebut gagal → logika 2 sesuai pedoman.',
    items: {
      e1: { accept: ['312'], why: 'Urutan kemunculan pertama dipertahankan (diverifikasi dengan Python).' },
      e2: { accept: ['typeerror'], why: 'Dict tidak hashable; operasi pada set gagal.' },
      e3: { accept: ['salah'], why: 'Penelusuran (dan uji di Python) membantahnya.', wrong: { tak_tentu: 'Aturan dict tidak hashable cukup untuk menyimpulkan tanpa menjalankan.' } },
      e4: { accept: ['2'], why: 'Pedoman: gagal pada salah satu dari dua kegunaan = 2.', wrong: { '1': 'Kegunaan untuk list angka benar.', '3': 'Kegunaan dict disebut eksplisit di prompt; ini bukan kekeliruan lokal.' } }
    },
    evidence: [{ src: 'Respons', quote: '# Works for any list, including lists of dicts.' }, { src: 'Prompt', quote: 'lists of student records stored as dicts' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Hanya menguji list angka.', 'Menjawab "tidak dapat ditentukan" padahal aturan Python cukup.'],
    revision: 'def dedupe_keep_order(items, key=None):\n    seen = set()\n    out = []\n    for x in items:\n        k = key(x) if key else x\n        if k not in seen:\n            seen.add(k)\n            out.append(x)\n    return out\n\n# For dicts: dedupe_keep_order(records, key=lambda r: r["id"])',
    rationaleWeak: 'It fails for dicts.',
    rationaleStrong: 'Logika 2: [3, 1, 3, 2, 1] menghasilkan [3, 1, 2], tetapi list dict memicu TypeError karena dict tidak dapat masuk set. Prompt menyebut data mahasiswa berbentuk dict, dan komentar "works for any list" menyesatkan. Batas verifikasi: dua masukan, tanpa uji performa.',
    rationaleEN: 'Logic 2: [3, 1, 3, 2, 1] gives [3, 1, 2], but a list of dicts raises TypeError because dicts cannot go into a set. The prompt names dict-based student records, and the "works for any list" comment is misleading. Verification limit: two inputs, no performance testing.'
  }
});
