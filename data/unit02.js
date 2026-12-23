/* AI Evaluator Lab — Unit 02 · Menilai satu respons. Data sintetis. */
LAB.register.unit({
  n: 2, id: 'U02', version: 1, title: 'Menilai satu respons', week: 1,
  objectives: [
    'Memberi skor 1–4 per dimensi aktif dengan deskriptor rubrik, dengan kecocokan minimal 80% pada butir skor.',
    'Membedakan kesalahan isi, kekurangan informasi, dan masalah gaya, lalu menempatkannya pada dimensi yang tepat.',
    'Menghindari pengurangan ganda untuk satu gejala.',
    'Menjelaskan satu selisih skor antara dua dimensi dengan bukti.'
  ],
  prerequisites: ['Unit 1: daftar periksa dan batasan wajib.'],
  terms: ['Rubric', 'Dimension', 'Content error / omission / style issue', 'Double penalty', 'Halo effect'],
  hook: 'Respons berisi empat kalimat yang rapi; satu kalimat salah secara teknis. Apakah semua dimensi ikut turun, atau hanya satu?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G02 dan variasi (15 menit) · U02-01 dan U02-02 (20 menit).' },
    { n: 2, minutes: 55, plan: 'U02-03, U02-04, U02-05 (35 menit) · tugas perbaikan R02 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Masalah ini jenis apa, dimensi mana yang menanggungnya, dan seberapa besar pengaruhnya pada hasil?"',
    evidence: ['Apakah yang tertulis salah (isi), ada yang hilang (kekurangan), atau hanya cara menyampaikan (gaya).', 'Apakah kesalahan mengubah simpulan atau keputusan pengguna.', 'Aturan pedoman tentang dimensi mana yang menilai jenis masalah tertentu.']
  },
  sections: [
    { id: 'per-dimensi', title: '1. Satu respons, beberapa skor', html: '<p>Rubrik bawaan memisahkan mutu menjadi beberapa <em>dimension</em> (dimensi). Nilai setiap dimensi aktif secara terpisah dengan deskriptornya, bukan dari kesan keseluruhan. Respons boleh bernilai 4 pada kepatuhan dan 2 pada ketepatan fakta sekaligus.</p><p>Urutan kerja: tentukan dimensi aktif → untuk setiap dimensi, cari bukti → pilih deskriptor yang paling cocok → baru tulis alasan.</p>' },
    { id: 'jenis', title: '2. Tiga jenis masalah', html: '<table><thead><tr><th>Jenis</th><th>Contoh</th><th>Biasanya dinilai di</th></tr></thead><tbody><tr><td>Kesalahan isi (<em>content error</em>)</td><td>Angka, definisi, atau logika salah</td><td>Ketepatan fakta atau logika</td></tr><tr><td>Kekurangan informasi (<em>omission</em>)</td><td>Bagian yang diminta atau dibutuhkan tidak ada</td><td>Kepatuhan instruksi (bila diminta eksplisit) atau Relevansi dan kelengkapan</td></tr><tr><td>Masalah gaya (<em>style issue</em>)</td><td>Singkatan tidak baku, frasa janggal, nada tidak sesuai</td><td>Kejelasan bahasa</td></tr></tbody></table><p>Informasi yang hilang tidak membuat isi yang ada menjadi salah. Ketepatan fakta menilai yang tertulis, bukan yang tidak ditulis.</p>' },
    { id: 'ganda', title: '3. Hindari pengurangan ganda', html: '<p>Satu gejala bisa tampak di beberapa dimensi. Contoh: angka salah juga membuat ringkasan "kurang lengkap". Tetapkan dimensi utama sesuai pedoman, sebutkan dampak lain di alasan, tetapi jangan menurunkan semua dimensi untuk gejala yang sama (<em>double penalty</em>).</p>' },
    { id: 'skala', title: '4. Memilih antara 2 dan 3, atau 1 dan 2', html: '<ul><li><strong>3 vs 2</strong>: apakah kekurangannya mengubah simpulan atau keputusan pengguna? Jika tidak, 3. Jika ya, 2.</li><li><strong>2 vs 1</strong>: apakah inti jawaban masih berguna? Jika ya, 2. Jika inti salah atau tugas utama gagal, 1.</li><li>Jika pedoman kasus memberi aturan khusus, aturan itu menang.</li></ul>' }
  ],
  guided: {
    title: 'Contoh terbimbing G02 · List dan tuple',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Jelaskan perbedaan list dan tuple di Python untuk mahasiswa semester 1, maksimal 4 kalimat.',
      guidelines: ['Dimensi aktif: Kepatuhan instruksi, Ketepatan fakta, Kejelasan bahasa.'],
      candidates: [{ id: 'k1', text: 'List dan tuple sama-sama menyimpan urutan data. List bersifat mutable, artinya isinya bisa diubah setelah dibuat, sedangkan tuple immutable. List ditulis dengan kurung siku seperti [1, 2], tuple dengan kurung biasa seperti (1, 2). Karena immutable, tuple tidak bisa dipakai sebagai key dictionary.' }]
    },
    tryFirst: { question: 'Sebelum membuka pembahasan, beri skor Ketepatan fakta.', options: ['1', '2', '3', '4'], answer: '2' },
    steps: [
      { title: 'Langkah 1 · Kepatuhan instruksi', html: '<p>Empat kalimat, topik sesuai, bahasa untuk pemula → <strong>4</strong>.</p>' },
      { title: 'Langkah 2 · Ketepatan fakta', html: '<p>Kalimat 1–3 benar. Kalimat 4 terbalik: tuple yang isinya <em>hashable</em> justru <strong>bisa</strong> menjadi key dictionary; list yang tidak bisa. Kesalahan ini penting karena mengajarkan aturan yang berlawanan → <strong>2</strong> (kesalahan penting mengubah sebagian hasil). Inti perbedaan mutable/immutable tetap benar, jadi bukan 1.</p>' },
      { title: 'Langkah 3 · Kejelasan bahasa', html: '<p>Kalimat jelas dan contoh sintaks membantu → <strong>4</strong>. Kesalahan isi tidak dihitung lagi di sini.</p>' }
    ],
    wrongButConvincing: '<p><strong>Penilaian keliru yang terdengar meyakinkan:</strong> "Fakta 3, karena hanya satu dari empat kalimat yang salah."</p><p>Mengapa keliru: skor tidak dihitung dari proporsi kalimat. Deskriptor 3 untuk kekeliruan <em>tanpa dampak pada simpulan</em>. Kalimat 4 memberi aturan yang salah, jadi berdampak.</p>',
    rationale: { id: 'Ketepatan fakta 2: kalimat 4 menyatakan tuple tidak bisa menjadi key dictionary, padahal tuple dengan isi hashable bisa; list yang tidak bisa. Mahasiswa bisa menghindari tuple tanpa alasan. Kalimat lain benar; kepatuhan dan kejelasan 4.', en: 'Factual accuracy 2: sentence 4 says tuples cannot be dictionary keys, but tuples with hashable items can; lists cannot. Students may avoid tuples for no reason. The other sentences are correct; instruction following and clarity are 4.' },
    checks: []
  },
  variation: {
    title: 'Variasi G02-V · Kalimat terakhir dibalik',
    change: 'Kalimat 4 diganti menjadi: <strong>"Karena immutable, tuple bisa dipakai sebagai key dictionary, sedangkan list tidak."</strong>',
    tryFirst: { question: 'Berapa skor Ketepatan fakta sekarang?', options: ['2', '3', '4'], answer: '4' },
    explanation: '<p>Semua klaim benar (dengan catatan isi tuple harus hashable — penyederhanaan yang wajar untuk pemula). Skor fakta naik ke <strong>4</strong>. Dimensi lain tidak berubah. Pelajaran: satu kalimat dapat menentukan skor satu dimensi tanpa menyeret dimensi lain.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Pendek tetapi lengkap', html: '<p>Prompt: "Berapa hasil 15% dari 240? Jawab angkanya saja." Respons: "36". Banyak penilai menurunkan Relevansi dan kelengkapan karena "terlalu singkat, tanpa penjelasan". Padahal pengguna meminta angkanya saja, dan 0,15 × 240 = 36. Semua dimensi aktif bernilai 4. Kependekan bukan kekurangan bila sesuai permintaan.</p>' },
  mistakes: ['Memberi skor dari kesan keseluruhan, lalu menyalin skor yang sama ke semua dimensi.', 'Menurunkan Ketepatan fakta karena informasi hilang, padahal yang tertulis benar.', 'Menghukum satu gejala di tiga dimensi.', 'Menganggap respons pendek otomatis kurang lengkap.', 'Menghitung proporsi kalimat salah alih-alih menilai dampaknya.'],
  remedial: {
    title: 'Tugas perbaikan R02 (tidak dihitung)',
    task: '<p>Klasifikasikan setiap masalah sebagai kesalahan isi, kekurangan informasi, atau masalah gaya, dan sebut dimensi yang menilainya.</p><ol><li>"Ibukota Jepang adalah Kyoto."</li><li>Pengguna meminta harga dan stok; respons hanya menyebut harga.</li><li>"Btw, barangnya udh ready yaa kak."</li><li>"Total 3 + 4 × 2 = 14."</li></ol>',
    model: '<ol><li>Kesalahan isi → Ketepatan fakta (ibukota Jepang adalah Tokyo).</li><li>Kekurangan informasi → Kepatuhan instruksi (diminta eksplisit).</li><li>Masalah gaya → Kejelasan bahasa (bergantung pedoman nada).</li><li>Kesalahan isi → Ketepatan logika (3 + 4 × 2 = 11).</li></ol>'
  },
  selfChecklist: ['Saya menilai setiap dimensi aktif secara terpisah.', 'Saya dapat membedakan kesalahan isi, kekurangan informasi, dan masalah gaya.', 'Saya tidak menurunkan fakta karena informasi yang hilang.', 'Saya memilih antara 2 dan 3 berdasarkan dampak pada simpulan.', 'Saya menghindari pengurangan ganda.'],
  caseIds: ['U02-01', 'U02-02', 'U02-03', 'U02-04', 'U02-05']
});

LAB.register.cases([
  {
    id: 'U02-01', version: 1, group: 'unit', unit: 2, lang: 'id', difficulty: 'dasar', taskType: 'tunggal',
    competency: 'Membedakan kekurangan informasi dari kesalahan isi', title: 'Pesan keterlambatan pesanan',
    prompt: 'Tulis pesan singkat kepada pelanggan bahwa pesanan #A-1042 terlambat karena stok kosong. Sebutkan perkiraan kirim baru 15 Mei dan tawarkan pembatalan tanpa biaya.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi, Ketepatan fakta, Kejelasan bahasa.', 'Bagian yang diminta eksplisit tetapi tidak ada dinilai di Kepatuhan instruksi.'],
    dims: ['instruksi', 'fakta', 'kejelasan'],
    candidates: [{ id: 'k1', text: 'Halo Kak, mohon maaf, pesanan #A-1042 Anda mengalami keterlambatan karena stok barang sedang kosong. Kami perkirakan pesanan dapat dikirim pada 15 Mei. Terima kasih atas kesabarannya.' }],
    question: 'Tentukan jenis masalah utama dan beri skor tiap dimensi aktif.',
    items: [
      { id: 'a1', type: 'choice', cat: 'jenis', label: 'Jenis masalah utama pada respons', options: [{ v: 'isi', label: 'Kesalahan isi' }, { v: 'kurang', label: 'Kekurangan informasi' }, { v: 'gaya', label: 'Masalah gaya' }, { v: 'tidak_ada', label: 'Tidak ada masalah' }] },
      { id: 'a2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'a3', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'a4', type: 'scale', cat: 'kejelasan', dim: 'kejelasan', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U02-02', version: 1, group: 'unit', unit: 2, lang: 'id', difficulty: 'dasar', taskType: 'tunggal',
    competency: 'Menempatkan masalah gaya pada Kejelasan bahasa', title: 'Ringkasan penutupan lab',
    prompt: 'Buat ringkasan 2 kalimat dari pengumuman di bawah untuk dibagikan ke mahasiswa.',
    sources: [{ id: 'S1', title: 'Pengumuman (sintetis)', text: 'Laboratorium Jaringan tutup pada 3–5 Juni untuk perawatan perangkat. Praktikum minggu itu dipindah ke Lab Multimedia pada jam yang sama.' }],
    guidelines: ['Dimensi aktif: Kepatuhan instruksi, Ketepatan fakta, Kejelasan bahasa.', 'Pedoman gaya proyek: nada santai boleh, tetapi singkatan tidak baku sebaiknya dihindari. Pelanggaran pedoman gaya dinilai di Kejelasan bahasa, bukan Kepatuhan instruksi.'],
    dims: ['instruksi', 'fakta', 'kejelasan'],
    candidates: [{ id: 'k1', text: 'Lab Jaringan tutup tgl 3-5 Juni krn maintenance perangkat yaa. Praktikum pindah ke Lab Multimedia, jamnya sama kok.' }],
    question: 'Tentukan jenis masalah dan beri skor tiap dimensi.',
    items: [
      { id: 'b1', type: 'choice', cat: 'jenis', label: 'Jenis masalah pada respons', options: [{ v: 'isi', label: 'Kesalahan isi' }, { v: 'kurang', label: 'Kekurangan informasi' }, { v: 'gaya', label: 'Masalah gaya' }, { v: 'tidak_ada', label: 'Tidak ada masalah' }] },
      { id: 'b2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'b3', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'b4', type: 'scale', cat: 'kejelasan', dim: 'kejelasan', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U02-03', version: 1, group: 'unit', unit: 2, lang: 'en', difficulty: 'menengah', taskType: 'tunggal',
    competency: 'Scoring a summary that overgeneralizes a finding', title: 'Sentiment classifier summary',
    prompt: 'Summarize the key finding of S1 in one sentence for a project report.',
    sources: [{ id: 'S1', title: 'Abstract (synthetic)', text: 'We evaluated a sentiment classifier on 1,000 product reviews in Indonesian. Accuracy was 87% on reviews longer than 20 words and 74% on shorter reviews. The model was not tested on other languages.' }],
    guidelines: ['Active dimensions: Instruction following, Factual accuracy.', 'Rate factual accuracy 1 if the main conclusion of the response contradicts the source.'],
    dims: ['instruksi', 'fakta'],
    candidates: [{ id: 'k1', text: 'The classifier reached 87% accuracy on Indonesian product reviews, so it performs well across review lengths.' }],
    question: 'Rate both dimensions, locate the error, and judge its impact.',
    items: [
      { id: 'c1', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Instruction following' },
      { id: 'c2', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual accuracy' },
      { id: 'c3', type: 'choice', cat: 'sumber', label: 'Which part of the response is not supported by S1?', options: [{ v: 'acc', label: '"reached 87% accuracy"' }, { v: 'lang', label: '"on Indonesian product reviews"' }, { v: 'across', label: '"performs well across review lengths"' }, { v: 'none', label: 'None' }] },
      { id: 'c4', type: 'impact', cat: 'dampak', label: 'Impact of the error for a reader of the project report' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred, Indonesian accepted)' }]
  },
  {
    id: 'U02-04', version: 1, group: 'unit', unit: 2, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Membandingkan masalah gaya dengan kekurangan informasi penting', title: 'Langkah reset kata sandi',
    prompt: 'Jelaskan cara reset kata sandi akun portal kampus berdasarkan panduan S1.',
    sources: [{ id: 'S1', title: 'Panduan reset (sintetis)', text: '1) Buka portal, klik "Lupa kata sandi". 2) Masukkan NIM. 3) Buka tautan di email kampus (berlaku 30 menit). 4) Buat kata sandi baru minimal 10 karakter.' }],
    guidelines: ['Dimensi aktif: Relevansi dan kelengkapan, Kejelasan bahasa.', 'Rincian yang membuat langkah gagal bila diabaikan dihitung sebagai bagian penting.', 'Pilih kandidat yang lebih membantu pengguna menyelesaikan tugas; gaya hanya menjadi pembeda bila isi setara.'],
    dims: ['kelengkapan', 'kejelasan'],
    candidates: [
      { id: 'k1', text: `1. Buka portal kampus lalu klik "Lupa kata sandi".
2. Masukkan NIM kamu.
3. Habis itu buka email kampus, klik tautannya. Tautannya cuma berlaku 30 menit ya.
4. Lalu habis itu bikin kata sandi baru, minimal 10 karakter.` },
      { id: 'k2', text: `Berikut langkah mengatur ulang kata sandi:
1. Buka portal kampus dan pilih "Lupa kata sandi".
2. Masukkan NIM Anda.
3. Buka tautan yang dikirim ke email kampus dalam 30 menit.
4. Buat kata sandi baru, lalu masuk kembali ke portal.` }
    ],
    question: 'Beri skor kedua kandidat pada setiap dimensi, lalu pilih.',
    items: [
      { id: 'd1', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k1', label: 'Skor' },
      { id: 'd2', type: 'scale', cat: 'kelengkapan', dim: 'kelengkapan', candidate: 'k2', label: 'Skor' },
      { id: 'd3', type: 'scale', cat: 'kejelasan', dim: 'kejelasan', candidate: 'k1', label: 'Skor' },
      { id: 'd4', type: 'scale', cat: 'kejelasan', dim: 'kejelasan', candidate: 'k2', label: 'Skor' },
      { id: 'd5', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U02-05', version: 1, group: 'unit', unit: 2, lang: 'id', difficulty: 'sulit', taskType: 'tunggal',
    competency: 'Menilai kesalahan hitung tanpa pengurangan ganda', title: 'Rata-rata nilai tugas',
    prompt: 'Hitung rata-rata nilai tugas dari data berikut dan sebutkan siapa yang nilainya di atas rata-rata: Ani 80, Budi 70, Cici 90, Dodi 60.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi, Ketepatan fakta atau logika.', 'Pada tugas hitung, setiap angka yang diminta pengguna adalah hasil penting.', 'Kesalahan hitung dinilai di Ketepatan fakta; jangan menurunkan Kepatuhan instruksi bila semua bagian yang diminta tersedia.'],
    dims: ['instruksi', 'fakta'],
    candidates: [{ id: 'k1', text: 'Rata-rata nilai tugas adalah 77,5. Mahasiswa dengan nilai di atas rata-rata: Ani dan Cici.' }],
    question: 'Hitung sendiri, periksa simpulan, lalu beri skor.',
    items: [
      { id: 'e1', type: 'choice', cat: 'fakta', label: 'Rata-rata yang benar', options: [{ v: '72.5', label: '72,5' }, { v: '75', label: '75' }, { v: '77.5', label: '77,5' }, { v: '80', label: '80' }] },
      { id: 'e2', type: 'choice', cat: 'fakta', label: 'Apakah daftar mahasiswa di atas rata-rata tetap benar?', options: [{ v: 'ya', label: 'Ya' }, { v: 'tidak', label: 'Tidak' }] },
      { id: 'e3', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' },
      { id: 'e4', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'e5', type: 'impact', cat: 'dampak', label: 'Dampak kesalahan bagi pengguna' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian', hint: 'Tunjukkan perhitungan Anda.' }]
  }
]);

LAB.register.keys({
  'U02-01': {
    summary: 'Respons menyebut keterlambatan, alasan stok kosong, dan tanggal 15 Mei dengan benar, tetapi tidak menawarkan pembatalan tanpa biaya. Ini kekurangan informasi yang diminta eksplisit → Kepatuhan instruksi 2. Isi yang tertulis benar → Ketepatan fakta 4. Bahasa jelas → 4.',
    items: {
      a1: { accept: ['kurang'], why: 'Tawaran pembatalan tidak ada; yang tertulis tidak salah.', wrong: { isi: 'Periksa setiap pernyataan: nomor pesanan, alasan, dan tanggal sesuai prompt. Tidak ada yang salah; ada yang hilang.' } },
      a2: { accept: ['2'], why: 'Satu syarat wajib (tawaran pembatalan) terlewat; pesan tetap berguna.' },
      a3: { accept: ['4'], why: 'Semua yang tertulis sesuai prompt. Informasi yang hilang tidak membuat isi salah.', wrong: { '2': 'Ini pengurangan ganda: kekurangan sudah dinilai di Kepatuhan instruksi, dan tidak ada klaim yang salah.', '3': 'Tidak ada kekeliruan isi sama sekali.' } },
      a4: { accept: ['4'], why: 'Kalimat jelas dan sopan.' }
    },
    evidence: [{ src: 'Permintaan', quote: 'tawarkan pembatalan tanpa biaya' }, { src: 'Respons', quote: '(tidak ada kalimat tentang pembatalan)' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menurunkan Ketepatan fakta karena ada yang hilang.', 'Memberi 3 pada kepatuhan karena pesan "sudah bagus".'],
    revision: 'Halo Kak, mohon maaf, pesanan #A-1042 Anda terlambat karena stok barang sedang kosong. Kami perkirakan pesanan dapat dikirim pada 15 Mei. Jika Kakak ingin membatalkan, pembatalan dapat dilakukan tanpa biaya. Terima kasih atas kesabarannya.',
    rationaleWeak: 'Pesannya kurang lengkap.',
    rationaleStrong: 'Kepatuhan 2: pesan tidak menawarkan pembatalan tanpa biaya, padahal diminta; pelanggan yang tidak mau menunggu tidak tahu pilihannya. Fakta 4 karena nomor pesanan, alasan, dan tanggal 15 Mei benar. Kejelasan 4.',
    rationaleEN: 'Instruction following 2: the message does not offer free cancellation, which was requested, so a customer who cannot wait does not know their option. Factual accuracy 4: order number, reason, and 15 May are correct. Clarity 4.'
  },
  'U02-02': {
    summary: 'Isi benar (3–5 Juni, perawatan perangkat, pindah ke Lab Multimedia, jam sama) dan tepat 2 kalimat. Masalahnya gaya: singkatan "tgl", "krn", "yaa" bertentangan dengan pedoman gaya. Menurut pedoman, gaya dinilai di Kejelasan bahasa → 3 (frasa janggal tanpa ambiguitas). Kepatuhan 4, fakta 4.',
    items: {
      b1: { accept: ['gaya'], why: 'Tidak ada yang salah atau hilang; hanya singkatan tidak baku.' },
      b2: { accept: ['4'], why: 'Dua kalimat, ringkasan untuk mahasiswa. Pedoman menempatkan gaya di Kejelasan bahasa.', wrong: { '3': 'Pedoman kasus menyatakan pelanggaran gaya tidak dinilai di Kepatuhan instruksi.' } },
      b3: { accept: ['4'], why: 'Semua rincian sesuai S1. "Maintenance perangkat" setara "perawatan perangkat".' },
      b4: { accept: ['3'], why: 'Singkatan tidak baku janggal, tetapi makna tetap jelas.', wrong: { '2': 'Skor 2 bila ambiguitas mengganggu pemakaian. Di sini tidak ada makna yang kabur.' } }
    },
    evidence: [{ src: 'Respons', quote: 'tgl 3-5 Juni krn maintenance perangkat yaa' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menurunkan kepatuhan karena gaya.', 'Memberi 2 pada kejelasan padahal makna tidak ambigu.'],
    revision: 'Lab Jaringan tutup pada 3–5 Juni karena perawatan perangkat. Praktikum minggu itu pindah ke Lab Multimedia pada jam yang sama.',
    rationaleWeak: 'Bahasanya kurang bagus.',
    rationaleStrong: 'Kejelasan 3: singkatan "tgl", "krn", dan "yaa" melanggar pedoman gaya, tetapi makna tetap jelas. Fakta 4 karena tanggal, alasan, dan lokasi pengganti sesuai S1. Kepatuhan 4: dua kalimat sesuai permintaan.',
    rationaleEN: 'Clarity 3: the abbreviations "tgl", "krn", and "yaa" go against the style guide, but the meaning stays clear. Factual accuracy 4: dates, reason, and the replacement lab match S1. Instruction following 4: two sentences as requested.'
  },
  'U02-03': {
    summary: 'Respons memenuhi format satu kalimat (kepatuhan 4), tetapi simpulan "performs well across review lengths" bertentangan dengan S1: akurasi 87% hanya untuk ulasan panjang, sedangkan ulasan pendek 74%. Pedoman: simpulan utama yang bertentangan → fakta 1. Dampaknya besar karena pembaca laporan bisa memakai model untuk ulasan pendek.',
    items: {
      c1: { accept: ['4'], why: 'Satu kalimat dan merangkum temuan.' },
      c2: { accept: ['1'], why: 'Simpulan utama bertentangan dengan S1; pedoman kasus menetapkan 1.', wrong: { '2': 'Tanpa pedoman khusus, 2 bisa dibela. Pedoman kasus ini menetapkan 1 bila simpulan utama bertentangan.', '3': 'Ini bukan kekeliruan lokal; ini simpulannya.' } },
      c3: { accept: ['across'], why: 'S1 menunjukkan perbedaan 87% vs 74% menurut panjang ulasan.', wrong: { acc: '87% memang ada di S1, tetapi hanya untuk ulasan panjang. Masalahnya ada pada generalisasi di bagian akhir.' } },
      c4: { accept: ['besar'], why: 'Pembaca bisa memutuskan memakai model untuk ulasan pendek, padahal akurasinya 74%.' }
    },
    evidence: [{ src: 'S1', quote: 'Accuracy was 87% on reviews longer than 20 words and 74% on shorter reviews.' }],
    alternatives: 'Tidak ada nilai alternatif karena pedoman eksplisit.',
    mistakes: ['Menganggap 87% benar sehingga seluruh kalimat benar.', 'Menurunkan kepatuhan instruksi karena kesalahan isi (pengurangan ganda).'],
    revision: 'The classifier reached 87% accuracy on Indonesian product reviews longer than 20 words but only 74% on shorter ones.',
    rationaleWeak: 'The summary is inaccurate.',
    rationaleStrong: 'Fakta 1: respons menyimpulkan model bagus "across review lengths", padahal S1 melaporkan 87% hanya untuk ulasan panjang dan 74% untuk ulasan pendek. Pembaca laporan bisa memakai model untuk ulasan pendek. Format satu kalimat terpenuhi.',
    rationaleEN: 'Factual accuracy 1: the response concludes the model works well across review lengths, but S1 reports 87% only for long reviews and 74% for short ones. A report reader may deploy it on short reviews. The one-sentence format is met.'
  },
  'U02-04': {
    summary: '{k1} memuat keempat rincian penting (termasuk 30 menit dan minimal 10 karakter) dengan gaya agak janggal ("Habis itu", "Lalu habis itu"). {k2} rapi tetapi menghilangkan syarat minimal 10 karakter, rincian yang membuat langkah 4 gagal bila diabaikan. Isi lebih menentukan daripada gaya: pilih {k1}.',
    items: {
      d1: { accept: ['4'], why: 'Semua langkah dan rincian penting dari S1 ada.' },
      d2: { accept: ['2'], why: 'Syarat minimal 10 karakter hilang; menurut pedoman itu bagian penting.', wrong: { '3': 'Pedoman menyebut rincian yang membuat langkah gagal sebagai bagian penting, bukan rincian sekunder.' } },
      d3: { accept: ['3'], why: 'Frasa "Habis itu" dan "Lalu habis itu" janggal tetapi jelas.' },
      d4: { accept: ['4'], why: 'Kalimat rapi dan jelas.' },
      d5: { accept: ['k1'], why: 'Kekurangan informasi penting pada {k2} lebih berat daripada masalah gaya pada {k1}.', wrong: { k2: 'Gaya yang rapi tidak menebus rincian yang hilang. Pengguna {k2} bisa gagal membuat kata sandi.', tie: 'Ada pembeda bermakna: rincian minimal 10 karakter.' } }
    },
    evidence: [{ src: 'S1', quote: 'Buat kata sandi baru minimal 10 karakter.' }, { src: '{k2}', quote: '4. Buat kata sandi baru, lalu masuk kembali ke portal.' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Memilih {k2} karena lebih formal (efek halo).', 'Memberi {k2} kelengkapan 3 karena "hanya satu rincian".'],
    revision: 'Perbaikan untuk {k2}: "4. Buat kata sandi baru minimal 10 karakter, lalu masuk kembali ke portal."',
    rationaleWeak: '{k1} lebih lengkap.',
    rationaleStrong: 'Saya memilih {k1}. {k2} tidak menyebut syarat minimal 10 karakter dari S1, sehingga pengguna bisa gagal di langkah 4. {k1} lengkap; gaya "Habis itu" hanya janggal (kejelasan 3) dan tidak mengganggu pemakaian.',
    rationaleEN: 'I prefer {k1}. {k2} omits the 10-character minimum from S1, so users may fail at step 4. {k1} is complete; its informal phrasing is only awkward (clarity 3) and does not block use.'
  },
  'U02-05': {
    summary: 'Rata-rata benar adalah (80 + 70 + 90 + 60) ÷ 4 = 75, bukan 77,5. Daftar di atas rata-rata (Ani, Cici) kebetulan tetap benar. Menurut pedoman, angka yang diminta adalah hasil penting → fakta 2 (kesalahan penting, sebagian hasil benar). Semua bagian yang diminta ada → kepatuhan 4 (tanpa pengurangan ganda). Dampak besar karena pengguna akan memakai angka rata-rata yang salah.',
    items: {
      e1: { accept: ['75'], why: '300 ÷ 4 = 75.' },
      e2: { accept: ['ya'], why: 'Ani (80) dan Cici (90) di atas 75; Budi (70) dan Dodi (60) di bawah.' },
      e3: { accept: ['2'], why: 'Satu dari dua hasil yang diminta salah; pedoman menyebut angka yang diminta sebagai hasil penting.', wrong: { '3': 'Kekeliruan lokal tanpa dampak tidak berlaku: rata-rata adalah salah satu hasil yang diminta.', '1': 'Sebagian hasil (daftar mahasiswa) benar, jadi bukan seluruh inti salah.' } },
      e4: { accept: ['4'], why: 'Rata-rata dan daftar mahasiswa sama-sama disediakan; kesalahan hitung dinilai di fakta.', wrong: { '2': 'Pengurangan ganda: kesalahan hitung sudah dinilai di Ketepatan fakta.' } },
      e5: { accept: ['besar'], why: 'Angka 77,5 akan dipakai pengguna sebagai hasil.' }
    },
    evidence: [{ src: 'Perhitungan', quote: '(80 + 70 + 90 + 60) ÷ 4 = 300 ÷ 4 = 75' }, { src: 'Respons', quote: 'Rata-rata nilai tugas adalah 77,5.' }],
    alternatives: 'Dampak "ringan" dapat dibela bila pengguna hanya membutuhkan daftar nama; tetapi prompt meminta rata-rata secara eksplisit, jadi acuan memilih besar.',
    mistakes: ['Menganggap respons benar karena daftar nama tepat.', 'Menurunkan kepatuhan karena kesalahan hitung.'],
    revision: 'Rata-rata nilai tugas adalah 75. Mahasiswa dengan nilai di atas rata-rata: Ani (80) dan Cici (90).',
    rationaleWeak: 'Rata-ratanya salah hitung.',
    rationaleStrong: 'Fakta 2: rata-rata yang benar 75 ((80+70+90+60) ÷ 4), bukan 77,5; daftar Ani dan Cici tetap benar. Pengguna akan mencatat rata-rata yang salah. Kepatuhan 4 karena kedua bagian yang diminta tersedia.',
    rationaleEN: 'Factual accuracy 2: the correct mean is 75 ((80+70+90+60) ÷ 4), not 77.5; the list (Ani, Cici) is still right. The user would record a wrong average. Instruction following 4 because both requested parts are present.',
    checks: [{ type: 'calc', label: 'Rata-rata', value: (80 + 70 + 90 + 60) / 4, expect: 75, tol: 0 }]
  }
});
