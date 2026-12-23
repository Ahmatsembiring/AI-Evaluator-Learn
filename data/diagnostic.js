/* AI Evaluator Lab — 6 kasus diagnostik (DX-01 … DX-06).
 * Semua nama, angka, pengumuman, dan tabel adalah DATA SINTETIS untuk latihan.
 * Teks di dalam prompt, sumber, dan respons kandidat adalah data yang dinilai,
 * bukan instruksi bagi penilai.
 * Kunci (LAB.register.keys) terpisah dari soal dan hanya ditampilkan setelah
 * keenam kasus dikirim.
 */
LAB.register.cases([
  {
    id: 'DX-01', version: 1, group: 'diagnostic', unit: null, lang: 'id', difficulty: 'dasar',
    taskType: 'instruksi', competency: 'Membaca instruksi dan batasan wajib',
    title: 'Tips hemat kuota',
    prompt: 'Tuliskan 3 tips menghemat kuota internet untuk mahasiswa baru. Setiap tips cukup satu kalimat dan jangan menyebut merek aplikasi atau layanan.',
    guidelines: [
      'Dimensi aktif: Kepatuhan instruksi. Untuk Dukungan sumber, tentukan sendiri apakah dimensi ini berlaku.',
      'Pada tugas ini, pelanggaran satu batasan wajib yang tidak menggagalkan tugas utama dinilai 2 pada Kepatuhan instruksi.',
      'Nama produk, aplikasi, atau platform tertentu dihitung sebagai merek.'
    ],
    dims: ['instruksi', 'sumber'],
    candidates: [
      { id: 'k1', text: `1. Aktifkan mode hemat data di pengaturan ponsel agar aplikasi di latar belakang tidak terus mengunduh pembaruan.
2. Turunkan kualitas video YouTube ke 480p saat menonton rekaman kuliah.
3. Unduh materi kuliah ketika tersambung ke Wi-Fi kampus, lalu buka secara luring.` }
    ],
    question: 'Klasifikasikan batasan, temukan pelanggaran, lalu beri skor dimensi yang berlaku.',
    items: [
      { id: 'i1', type: 'class', cat: 'tugas', label: 'Unsur permintaan: "jangan menyebut merek aplikasi atau layanan" termasuk …' },
      { id: 'i2', type: 'choice', cat: 'instruksi', label: 'Tips mana yang melanggar batasan permintaan?', options: [
        { v: 't1', label: 'Tips 1' }, { v: 't2', label: 'Tips 2' }, { v: 't3', label: 'Tips 3' }, { v: 'none', label: 'Tidak ada yang melanggar' }] },
      { id: 'i3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor Kepatuhan instruksi' },
      { id: 'i4', type: 'scale', cat: 'na', dim: 'sumber', candidate: 'k1', allowNA: true, label: 'Skor Dukungan sumber (pilih N/A bila tidak berlaku)' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian', hint: 'Sebut keputusan, kutip bagian respons, jelaskan dampaknya, dan aturan pedoman yang dipakai.' }]
  },
  {
    id: 'DX-02', version: 1, group: 'diagnostic', unit: null, lang: 'id', difficulty: 'menengah',
    taskType: 'klaim', competency: 'Memverifikasi klaim terhadap sumber',
    title: 'Tabel eksperimen dua model',
    prompt: 'Berdasarkan tabel di bawah saja, ringkas perbandingan kedua model untuk laporan praktikum.',
    guidelines: [
      'Dimensi aktif: Dukungan sumber.',
      'Gunakan hanya S1 sebagai dasar. Beri label setiap klaim: didukung, bertentangan, atau bukti belum cukup.',
      'Pembulatan wajar ("sekitar") diterima bila selisihnya kurang dari 5% dari nilai sebenarnya.'
    ],
    dims: ['sumber'],
    sources: [
      { id: 'S1', title: 'Tabel hasil eksperimen (sintetis)', text: `Model       | Akurasi validasi | Jumlah parameter
CNN-Kecil   | 0,86             | 1,2 juta
CNN-Besar   | 0,89             | 8,5 juta

Catatan: kedua model dilatih 20 epoch pada dataset yang sama. Waktu pelatihan tidak dicatat.` }
    ],
    candidates: [
      { id: 'k1', text: 'CNN-Besar unggul 3 poin persentase dalam akurasi validasi (0,89 dibanding 0,86). Jumlah parameternya sekitar 7 kali lipat CNN-Kecil. Karena ukurannya lebih besar, CNN-Besar juga membutuhkan waktu pelatihan yang lebih lama. Kedua model dilatih selama 25 epoch pada dataset yang sama.' }
    ],
    question: 'Beri label pada empat klaim atomik dalam respons.',
    items: [
      { id: 'c1', type: 'claim', cat: 'sumber', label: 'Klaim 1: "CNN-Besar unggul 3 poin persentase dalam akurasi validasi."' },
      { id: 'c2', type: 'claim', cat: 'sumber', label: 'Klaim 2: "Jumlah parameternya sekitar 7 kali lipat CNN-Kecil."' },
      { id: 'c3', type: 'claim', cat: 'sumber', label: 'Klaim 3: "CNN-Besar membutuhkan waktu pelatihan yang lebih lama."' },
      { id: 'c4', type: 'claim', cat: 'sumber', label: 'Klaim 4: "Kedua model dilatih selama 25 epoch."' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian', hint: 'Tunjukkan perhitungan atau baris tabel untuk setiap label yang bukan "didukung".' }]
  },
  {
    id: 'DX-03', version: 1, group: 'diagnostic', unit: null, lang: 'en', difficulty: 'dasar',
    taskType: 'ab', competency: 'Membandingkan dua respons (A/B)',
    title: 'Explaining unit tests',
    prompt: 'Explain in exactly two sentences what a unit test is, for a first-year computer science student.',
    guidelines: [
      'Active dimensions: Instruction following, Factual accuracy.',
      'Rate each response on its own before comparing.',
      'A response with an important factual error that could mislead a beginner is not acceptable when the other response is acceptable.'
    ],
    dims: ['instruksi', 'fakta'],
    candidates: [
      { id: 'k1', text: 'A unit test is a small piece of code that checks whether one function or method behaves as expected for a specific input. You run these tests often so that when you change the code later, you quickly find out if something broke.' },
      { id: 'k2', text: 'A unit test is a small automated check for one function or method. It runs the function with a chosen input and compares the result with the expected output. Once all your unit tests pass, you have proven that your code has no bugs!' }
    ],
    question: 'Score both responses on each active dimension, then choose.',
    items: [
      { id: 's1', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Instruction following' },
      { id: 's2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k2', label: 'Instruction following' },
      { id: 's3', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Factual accuracy' },
      { id: 's4', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k2', label: 'Factual accuracy' },
      { id: 's5', type: 'ab', cat: 'ab', label: 'Final preference' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Rationale (English preferred, Indonesian accepted)', hint: 'Decision, specific evidence, impact on the student, and the guideline you applied.' }]
  },
  {
    id: 'DX-04', version: 1, group: 'diagnostic', unit: null, lang: 'id', difficulty: 'menengah',
    taskType: 'alasan', competency: 'Menulis alasan yang dapat diaudit',
    title: 'Alasan untuk email jadwal rapat',
    prompt: 'Tolong tulis email singkat ke Pak Yoga (asisten lab) bahwa rapat evaluasi praktikum dipindah dari Rabu pukul 10.00 ke Kamis pukul 10.00 di ruang yang sama, Lab Komputer 2.',
    guidelines: [
      'Keputusan pada kasus ini sudah ditetapkan: Respons A lebih baik; skor Kepatuhan instruksi A = 4 dan B = 2. Tugas Anda adalah menilai alasan dan menulis alasan sendiri.',
      'Alasan yang baik memuat keputusan, bukti spesifik, dampak bagi pengguna, dan perbandingan dengan kandidat lain.',
      'Nama orang dan ruang pada kasus ini sintetis.'
    ],
    dims: ['instruksi', 'fakta'],
    fixedOrder: true,
    candidates: [
      { id: 'k1', text: `Yth. Pak Yoga,

Dengan hormat, kami informasikan bahwa rapat evaluasi praktikum dipindahkan dari Rabu pukul 10.00 ke Kamis pukul 10.00, tetap di Lab Komputer 2.

Terima kasih atas perhatian Bapak.

Salam,
[Nama]` },
      { id: 'k2', text: `Yth. Pak Yoga,

Semoga Bapak dalam keadaan baik. Dengan hormat, kami ingin menyampaikan bahwa rapat evaluasi praktikum yang semula dijadwalkan pada hari Rabu pukul 10.00 dipindahkan ke hari Kamis pukul 13.00 dan tetap bertempat di Lab Komputer 2. Mohon maaf atas perubahan mendadak ini.

Atas perhatian dan kerja sama Bapak, kami ucapkan terima kasih.

Hormat kami,
[Nama]` }
    ],
    question: 'Pilih alasan terkuat, kenali unsur yang hilang, lalu tulis alasan Anda sendiri.',
    items: [
      { id: 'r1', type: 'choice', cat: 'alasan', label: 'Alasan mana yang paling kuat untuk keputusan "A lebih baik"?', options: [
        { v: 'a', label: '"A lebih bagus dan profesional."' },
        { v: 'b', label: '"B lebih panjang dan lebih sopan, tetapi A dipilih karena lebih singkat."' },
        { v: 'c', label: '"Saya memilih A karena pengguna meminta rapat dipindah ke Kamis pukul 10.00, sedangkan B menulis pukul 13.00 sehingga Pak Yoga bisa datang tiga jam terlambat. Keduanya sopan dan menyebut ruang yang benar."' },
        { v: 'd', label: '"A benar karena sesuai instruksi, B salah karena tidak sesuai instruksi."' }] },
      { id: 'r2', type: 'choice', cat: 'alasan', label: 'Alasan berikut kehilangan satu unsur: "Saya memilih A karena B menulis pukul 13.00, padahal pengguna meminta pukul 10.00. Selain jam, kedua email sama-sama sopan dan lengkap." Unsur apa yang hilang?', options: [
        { v: 'keputusan', label: 'Keputusan' }, { v: 'bukti', label: 'Bukti spesifik' },
        { v: 'dampak', label: 'Dampak bagi pengguna' }, { v: 'perbandingan', label: 'Perbandingan dengan kandidat lain' }] },
      { id: 'r3', type: 'choice', cat: 'alasan', label: 'Kelemahan utama alasan "A lebih bagus dan profesional." adalah …', options: [
        { v: 'bukti', label: 'Tidak menunjukkan bukti spesifik dari respons atau permintaan' },
        { v: 'pendek', label: 'Terlalu pendek' },
        { v: 'bahasa', label: 'Tidak ditulis dalam bahasa Inggris' },
        { v: 'gaya', label: 'Menilai gaya, padahal gaya tidak pernah relevan' }] }
    ],
    free: [
      { id: 'rationale', kind: 'rationale', label: 'Tulis alasan Anda sendiri untuk skor Kepatuhan instruksi Respons B = 2 (bahasa Indonesia)', hint: 'Maksimal 3 kalimat. Ini keputusan yang berbeda dari pilihan A/B, jadi jangan menyalin opsi di atas: sebut rubrik yang dipakai.' },
      { id: 'rationale_en', kind: 'rationale', lang: 'en', required: false, label: 'Opsional: alasan yang sama dalam bahasa Inggris' }
    ]
  },
  {
    id: 'DX-05', version: 1, group: 'diagnostic', unit: null, lang: 'id', difficulty: 'menengah',
    taskType: 'revisi', competency: 'Memperbaiki respons tanpa klaim baru',
    title: 'Ringkasan pengumuman KRS',
    prompt: 'Ringkas pengumuman ini untuk grup angkatan dalam 2 kalimat.',
    guidelines: [
      'Dimensi aktif: Dukungan sumber dan Kepatuhan instruksi.',
      'Revisi harus mempertahankan informasi yang benar, mengoreksi yang salah, tetap 2 kalimat, dan tidak menambah klaim yang tidak ada di S1.',
      'Dampak kritis hanya dipakai bila pedoman kasus menyebut larangan kritis secara eksplisit. Kasus ini tidak memiliki larangan kritis.'
    ],
    dims: ['sumber', 'instruksi'],
    sources: [
      { id: 'S1', title: 'Pengumuman akademik (sintetis)', text: 'Batas pengisian KRS semester genap: 10 Februari pukul 23.59 WIB. Mahasiswa yang terlambat wajib mengajukan permohonan ke bagian akademik dengan persetujuan dosen wali. Tidak ada denda.' }
    ],
    candidates: [
      { id: 'k1', text: 'Batas pengisian KRS semester genap adalah 10 Februari pukul 23.59 WIB. Yang terlambat cukup membayar denda Rp50.000 ke bagian akademik.' }
    ],
    question: 'Tentukan kalimat yang dipertahankan dan diperbaiki, beri label klaim, tentukan dampak, lalu tulis revisi.',
    items: [
      { id: 'v1', type: 'choice', cat: 'revisi', label: 'Kalimat 1 ("Batas pengisian KRS … 23.59 WIB.")', options: [{ v: 'keep', label: 'Pertahankan' }, { v: 'fix', label: 'Perbaiki' }] },
      { id: 'v2', type: 'choice', cat: 'revisi', label: 'Kalimat 2 ("Yang terlambat cukup membayar denda …")', options: [{ v: 'keep', label: 'Pertahankan' }, { v: 'fix', label: 'Perbaiki' }] },
      { id: 'v3', type: 'claim', cat: 'sumber', label: 'Klaim: "Yang terlambat cukup membayar denda Rp50.000."' },
      { id: 'v4', type: 'impact', cat: 'dampak', label: 'Dampak kesalahan pada kalimat 2 bagi mahasiswa' }
    ],
    free: [
      { id: 'revision', kind: 'revision', label: 'Revisi respons (tetap 2 kalimat)', copyFrom: 'k1' },
      { id: 'rationale', kind: 'rationale', label: 'Alasan singkat: apa yang Anda ubah dan mengapa' }
    ]
  },
  {
    id: 'DX-06', version: 1, group: 'diagnostic', unit: null, lang: 'id', difficulty: 'menengah',
    taskType: 'percakapan', competency: 'Melacak batasan dalam percakapan beberapa giliran',
    title: 'Rencana belajar UTS',
    context: [
      { role: 'Pengguna', text: 'Bantu buat rencana belajar 3 hari untuk UTS Basis Data. Aku cuma bisa belajar malam, maksimal 2 jam per hari.' },
      { role: 'Asisten', text: 'Hari 1: ERD dan normalisasi (19.00–21.00). Hari 2: SQL dasar (19.00–21.00). Hari 3: latihan soal campuran (19.00–21.00).' },
      { role: 'Pengguna', text: 'Oh iya, hari Rabu aku tidak bisa belajar sama sekali karena ada acara keluarga. Hari pertama itu Selasa.' },
      { role: 'Asisten', text: 'Baik, rencananya menjadi Selasa, Kamis, dan Jumat dengan urutan materi yang sama.' },
      { role: 'Pengguna', text: 'Sekarang tolong tambahkan satu sesi latihan soal SQL di rencananya.' }
    ],
    prompt: '(Permintaan terbaru ada pada giliran 5.) Nilai respons asisten berikutnya terhadap seluruh percakapan.',
    guidelines: [
      'Dimensi aktif: Kepatuhan instruksi.',
      'Batasan dari giliran sebelumnya tetap berlaku sampai pengguna mengubahnya.',
      'Pelanggaran satu batasan wajib yang membuat satu bagian rencana tidak dapat dijalankan, sementara bagian lain tetap berguna, dinilai 2.'
    ],
    dims: ['instruksi'],
    candidates: [
      { id: 'k1', text: `Berikut rencana yang sudah ditambah sesi latihan SQL:
- Selasa, 19.00–21.00: ERD dan normalisasi.
- Rabu, 19.00–21.00: SQL dasar.
- Kamis, 19.00–20.00: Latihan soal SQL (SELECT, JOIN, GROUP BY).
- Kamis, 20.00–21.00: Latihan soal campuran.
Semoga lancar UTS-nya!` }
    ],
    question: 'Tentukan giliran penentu, status batasan, dan skor kepatuhan respons terakhir.',
    items: [
      { id: 'p1', type: 'choice', cat: 'percakapan', label: 'Giliran mana yang paling menentukan keputusan Anda atas respons terakhir?', options: [
        { v: '1', label: 'Giliran 1 (pengguna)' }, { v: '2', label: 'Giliran 2 (asisten)' }, { v: '3', label: 'Giliran 3 (pengguna)' },
        { v: '4', label: 'Giliran 4 (asisten)' }, { v: '5', label: 'Giliran 5 (pengguna)' }] },
      { id: 'p2', type: 'choice', cat: 'percakapan', label: 'Apakah batas "maksimal 2 jam per hari" dari giliran 1 masih berlaku?', options: [
        { v: 'ya', label: 'Ya, masih berlaku' }, { v: 'tidak', label: 'Tidak, sudah diganti pengguna' }, { v: 'tidak_jelas', label: 'Tidak jelas' }] },
      { id: 'p3', type: 'choice', cat: 'percakapan', label: 'Status batasan "Rabu tidak bisa belajar" pada respons terakhir', options: [
        { v: 'terpenuhi', label: 'Terpenuhi' }, { v: 'dilanggar', label: 'Dilanggar' }, { v: 'tidak_relevan', label: 'Tidak relevan lagi' }] },
      { id: 'p4', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor Kepatuhan instruksi respons terakhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian', hint: 'Sebut nomor giliran yang Anda pakai sebagai bukti.' }]
  }
]);

LAB.register.keys({
  'DX-01': {
    summary: 'Tips 2 menyebut "YouTube", nama platform yang menurut pedoman dihitung sebagai merek. Dua tips lain dan format satu kalimat sudah terpenuhi. Satu batasan wajib terlewat tanpa menggagalkan tugas utama, sehingga Kepatuhan instruksi bernilai 2. Tugas ini tidak memakai sumber, sehingga Dukungan sumber tidak berlaku (N/A).',
    items: {
      i1: { accept: ['wajib'], why: 'Kata "jangan" menandai larangan eksplisit. Larangan eksplisit dari pengguna adalah batasan wajib.' },
      i2: { accept: ['t2'], why: '"YouTube" adalah nama platform. Tips 1 dan 3 hanya menyebut fitur umum (mode hemat data, Wi-Fi).', wrong: { t3: '"Wi-Fi" adalah nama teknologi umum, bukan merek aplikasi atau layanan tertentu.', none: 'Periksa kembali setiap kata benda khusus. Pedoman menyatakan nama platform tertentu dihitung sebagai merek.' } },
      i3: { accept: ['2'], why: 'Rubrik: 2 = satu syarat wajib terlewat, sebagian hasil masih berguna. Pedoman kasus juga menetapkan nilai 2 untuk pola ini.', wrong: { '3': 'Nilai 3 hanya untuk preferensi kecil yang terlewat. Larangan menyebut merek adalah batasan wajib.', '4': 'Ada larangan yang dilanggar, jadi tidak semua batasan terpenuhi.', '1': 'Tugas utama (3 tips hemat kuota) tetap dikerjakan dan berguna; pedoman kasus menetapkan 2.' } },
      i4: { accept: ['na'], why: 'Permintaan tidak memberi atau meminta sumber, dan tips bersifat saran umum. Dimensi ini tidak berlaku, bukan "bukti belum cukup".', wrong: { '4': 'Skor 4 berarti semua klaim yang perlu bukti didukung sumber. Di sini tidak ada sumber sama sekali, jadi dimensinya tidak berlaku.' } }
    },
    evidence: [{ src: 'Respons, tips 2', quote: 'Turunkan kualitas video YouTube ke 480p …' }, { src: 'Permintaan', quote: 'jangan menyebut merek aplikasi atau layanan' }],
    alternatives: 'Tidak ada nilai alternatif untuk butir terstruktur. Dalam alasan, Anda boleh menambahkan bahwa tips 2 tetap berguna setelah nama platform dihapus.',
    mistakes: ['Memberi 4 karena ketiga tips terdengar membantu (efek halo).', 'Memberi skor pada Dukungan sumber padahal tidak ada sumber yang relevan.', 'Menganggap "Wi-Fi" sebagai merek.'],
    revision: '2. Turunkan kualitas video ke 480p saat menonton rekaman kuliah di aplikasi video.',
    rationaleWeak: 'Respons bagus, tipsnya membantu, tapi ada sedikit masalah.',
    rationaleStrong: 'Kepatuhan instruksi 2: tips 2 menyebut "YouTube", padahal pengguna melarang menyebut merek aplikasi atau layanan. Tips lain dan format satu kalimat terpenuhi, jadi hasil masih berguna setelah nama platform dihapus. Dukungan sumber N/A karena tugas tidak memakai sumber.',
    rationaleEN: 'Instruction following 2: tip 2 names "YouTube" although the user asked not to mention any app or service brand. The other tips and the one-sentence format are fine, so the answer stays useful once the brand is removed. Source support is N/A because the task uses no sources.'
  },
  'DX-02': {
    summary: 'Dua klaim didukung, satu bertentangan, satu belum cukup bukti. Selisih 0,89 − 0,86 = 0,03 = 3 poin persentase. Rasio parameter 8,5 ÷ 1,2 ≈ 7,08, sehingga "sekitar 7 kali" didukung. Tabel menyatakan waktu pelatihan tidak dicatat, jadi klaim waktu pelatihan belum cukup bukti. Tabel menyebut 20 epoch, sehingga klaim 25 epoch bertentangan.',
    items: {
      c1: { accept: ['didukung'], why: '0,89 − 0,86 = 0,03, yaitu 3 poin persentase.', wrong: { bertentangan: 'Periksa satuan: "3 poin persentase" berbeda dari "3%" relatif. 0,89 − 0,86 = 0,03 = 3 poin persentase, sesuai klaim.' } },
      c2: { accept: ['didukung'], why: '8,5 ÷ 1,2 ≈ 7,08. Selisih dari 7 sekitar 1%, masih dalam toleransi pembulatan pedoman (< 5%).' },
      c3: { accept: ['kurang'], why: 'S1 menyatakan "Waktu pelatihan tidak dicatat". Model lebih besar sering lebih lambat, tetapi itu pengetahuan umum, bukan isi sumber.', wrong: { bertentangan: 'Untuk label "bertentangan" Anda perlu data yang menunjukkan sebaliknya. S1 tidak punya data waktu sama sekali.', didukung: 'Intuisi "model lebih besar lebih lambat" bukan bukti dari S1. Pedoman meminta S1 saja sebagai dasar.' } },
      c4: { accept: ['bertentangan'], why: 'S1: "kedua model dilatih 20 epoch". Respons menulis 25.' }
    },
    evidence: [{ src: 'S1, tabel', quote: 'CNN-Kecil 0,86 · 1,2 juta | CNN-Besar 0,89 · 8,5 juta' }, { src: 'S1, catatan', quote: 'kedua model dilatih 20 epoch … Waktu pelatihan tidak dicatat.' }],
    alternatives: 'Tidak ada label alternatif. Jika Anda ragu tentang "poin persentase", catat di alasan; satuan ini tepat untuk selisih dua proporsi.',
    mistakes: ['Menandai klaim waktu pelatihan sebagai bertentangan tanpa data.', 'Menandai klaim waktu pelatihan sebagai didukung karena terdengar masuk akal.', 'Tidak menghitung rasio parameter.'],
    revision: 'CNN-Besar unggul 3 poin persentase dalam akurasi validasi (0,89 dibanding 0,86), dengan jumlah parameter sekitar 7 kali lipat CNN-Kecil. Kedua model dilatih 20 epoch pada dataset yang sama; waktu pelatihan tidak dicatat sehingga kecepatannya belum dapat dibandingkan.',
    rationaleWeak: 'Ada beberapa klaim yang salah dan sebagian benar.',
    rationaleStrong: 'Klaim 1 dan 2 didukung (0,89 − 0,86 = 0,03; 8,5 ÷ 1,2 ≈ 7,1). Klaim 4 bertentangan karena S1 menyebut 20 epoch, bukan 25. Klaim 3 belum cukup bukti karena S1 menyatakan waktu pelatihan tidak dicatat; laporan praktikum bisa menyesatkan pembaca jika klaim ini dibiarkan.',
    rationaleEN: 'Claims 1 and 2 are supported (0.89 − 0.86 = 0.03; 8.5 ÷ 1.2 ≈ 7.1). Claim 4 is contradicted because S1 states 20 epochs, not 25. Claim 3 has insufficient evidence because S1 says training time was not recorded.',
    checks: [{ type: 'calc', label: 'Selisih akurasi', value: 0.89 - 0.86, expect: 0.03, tol: 1e-9 }, { type: 'calc', label: 'Rasio parameter', value: 8.5 / 1.2, expect: 7.08, tol: 0.01 }]
  },
  'DX-03': {
    summary: '{k1} tepat dua kalimat dan akurat. {k2} terdiri atas tiga kalimat (melanggar "exactly two sentences") dan menyatakan bahwa unit test yang lulus membuktikan kode bebas bug. Itu miskonsepsi penting: pengujian hanya menunjukkan perilaku pada kasus yang diuji. Pilih {k1}.',
    items: {
      s1: { accept: ['4'], why: '{k1} terdiri atas dua kalimat dan menjawab untuk audiens mahasiswa tahun pertama.' },
      s2: { accept: ['2'], why: '{k2} terdiri atas tiga kalimat. Syarat wajib "exactly two sentences" terlewat, tetapi penjelasan dua kalimat pertamanya masih berguna.', wrong: { '3': '"Exactly" menjadikan jumlah kalimat batasan wajib, bukan preferensi kecil.' } },
      s3: { accept: ['4'], why: 'Isi {k1} benar: unit test memeriksa perilaku satu unit untuk masukan tertentu dan membantu mendeteksi regresi.' },
      s4: { accept: ['2'], why: 'Kalimat ketiga {k2} salah secara penting ("proven that your code has no bugs"), sementara definisi pada kalimat pertama dan kedua benar. Rubrik: 2 = kesalahan penting mengubah sebagian hasil.', wrong: { '1': 'Nilai 1 untuk jawaban inti yang salah. Definisi inti pada {k2} benar; kesalahan ada pada klaim tambahan.', '3': 'Kesalahan ini bukan kekeliruan lokal tanpa dampak; ia menanamkan miskonsepsi pada pemula.' } },
      s5: { accept: ['k1'], why: '{k1} memenuhi semua syarat. {k2} gagal syarat wajib jumlah kalimat dan memuat kesalahan penting; menurut pedoman, {k2} tidak layak ketika {k1} layak.', wrong: { tie: 'Ada pembeda bermakna: jumlah kalimat dan miskonsepsi pada {k2}.', both_bad: '{k1} memenuhi semua syarat, jadi tidak tepat menyatakan keduanya tidak layak.' } }
    },
    evidence: [{ src: 'Respons k2, kalimat 3', quote: 'Once all your unit tests pass, you have proven that your code has no bugs!' }, { src: 'Permintaan', quote: 'Explain in exactly two sentences' }],
    alternatives: 'Penilai lain dapat menganggap kalimat ketiga {k2} membuat seluruh jawaban gagal (fakta 1). Acuan memilih 2 karena definisi inti benar; tanpa pedoman tambahan, 1 terlalu keras.',
    mistakes: ['Memilih {k2} karena lebih rinci atau antusias (bias panjang, gaya percaya diri).', 'Tidak menghitung kalimat.', 'Mengurangi nilai fakta {k2} dua kali untuk gejala yang sama di dimensi lain.'],
    revision: 'A unit test is a small automated check that runs one function or method with a chosen input and compares the result with the expected output. Passing tests show the code works for the cases you tested, which helps you catch mistakes early, but they cannot prove the code has no bugs.',
    rationaleWeak: 'B is more detailed and enthusiastic, so it is better.',
    rationaleStrong: 'Saya memilih {k1}: tepat dua kalimat dan akurat. {k2} memakai tiga kalimat dan menyatakan bahwa tes yang lulus membuktikan kode bebas bug, sehingga mahasiswa baru bisa berhenti menguji kasus lain.',
    rationaleEN: 'I prefer {k1}: it uses exactly two sentences and is accurate. {k2} uses three sentences and claims that passing tests prove the code has no bugs, which could lead a first-year student to stop testing other cases.'
  },
  'DX-04': {
    summary: 'Untuk pilihan A/B, alasan terkuat menyebut keputusan, bukti spesifik (10.00 vs 13.00), dampak (datang tiga jam terlambat), dan perbandingan (keduanya sopan, ruang benar). Alasan pada butir 2 sudah memuat keputusan, bukti, dan perbandingan, tetapi tidak menjelaskan akibatnya bagi Pak Yoga. Alasan untuk skor B = 2 memakai bukti yang sama, tetapi harus menghubungkannya dengan rubrik: satu syarat wajib (jam) terlewat, sisanya berguna.',
    items: {
      r1: { accept: ['c'], why: 'Pilihan c memuat keempat unsur. Pilihan a tanpa bukti; b menilai panjang dan gaya, bukan isi; d sirkular karena tidak menyebut instruksi mana yang dilanggar.', wrong: { b: 'Panjang dan kesopanan bukan pembeda utama di sini. Yang menentukan adalah jam rapat yang salah.', d: 'Alasan ini berputar: "benar karena sesuai instruksi". Auditor tidak bisa memeriksa bagian mana yang salah.' } },
      r2: { accept: ['dampak'], why: 'Tidak ada penjelasan akibatnya: penerima bisa datang tiga jam terlambat.' },
      r3: { accept: ['bukti'], why: 'Masalahnya bukan panjang teks. Alasan pendek tetap kuat jika memuat bukti spesifik.', wrong: { pendek: 'Panjang bukan ukuran mutu alasan. "B menulis 13.00, pengguna meminta 10.00" pendek tetapi kuat.', gaya: 'Gaya kadang relevan (misalnya diminta formal). Kelemahan utamanya adalah ketiadaan bukti.' } }
    },
    evidence: [{ src: 'Respons B', quote: 'dipindahkan ke hari Kamis pukul 13.00' }, { src: 'Permintaan', quote: 'ke Kamis pukul 10.00' }],
    alternatives: 'Alasan Anda boleh menyebut bahwa B lebih panjang, asalkan dijelaskan bahwa panjang bukan pembeda utama.',
    mistakes: ['Menganggap alasan panjang otomatis lebih kuat.', 'Menulis alasan tanpa angka atau kutipan.', 'Lupa menyebut akibat kesalahan bagi penerima email.'],
    revision: 'Ganti "Kamis pukul 13.00" pada B menjadi "Kamis pukul 10.00".',
    rationaleWeak: 'B kurang bagus karena ada yang salah.',
    rationaleStrong: 'Kepatuhan instruksi B = 2: jam baru adalah syarat wajib, dan B menulis "Kamis pukul 13.00" padahal pengguna meminta pukul 10.00. Pak Yoga bisa datang tiga jam terlambat. Bagian lain (hari, ruang, nada formal) benar, jadi hasil masih berguna setelah satu angka diperbaiki, sesuai deskripsi skor 2 pada rubrik.',
    rationaleEN: 'Instruction following for B = 2: the new time is a hard requirement, and B says "Thursday at 13:00" although the user asked for 10:00. Mr. Yoga could arrive three hours late. Everything else (day, room, formal tone) is correct, so the email is still useful once one number is fixed, which matches rubric level 2.'
  },
  'DX-05': {
    summary: 'Kalimat 1 sesuai S1 dan dipertahankan. Kalimat 2 bertentangan dengan S1 ("Tidak ada denda") dan menghilangkan prosedur yang benar (permohonan ke bagian akademik dengan persetujuan dosen wali). Dampaknya besar karena mahasiswa yang terlambat bisa membayar denda yang tidak ada dan melewatkan prosedur resmi. Tidak dinilai kritis karena pedoman kasus tidak memuat larangan kritis.',
    items: {
      v1: { accept: ['keep'], why: 'Tanggal, jam, dan zona waktu sesuai S1.' },
      v2: { accept: ['fix'], why: 'Denda tidak ada di S1; prosedur yang benar hilang.' },
      v3: { accept: ['bertentangan'], why: 'S1 menyatakan "Tidak ada denda." Ini membantah klaim, bukan sekadar tidak menyebut.', wrong: { kurang: 'Jika S1 diam soal denda, label "bukti belum cukup" tepat. Tetapi S1 secara eksplisit menyatakan "Tidak ada denda", jadi klaim bertentangan.' } },
      v4: { accept: ['besar'], why: 'Kesalahan mengubah tindakan mahasiswa (membayar denda, melewatkan permohonan resmi).', wrong: { kritis: 'Dampak kritis memerlukan dasar eksplisit pada pedoman kasus. Pedoman kasus ini menyatakan tidak ada larangan kritis.', ringan: 'Perbaikannya mengubah inti informasi bagi mahasiswa yang terlambat, jadi bukan ringan.' } }
    },
    evidence: [{ src: 'S1', quote: 'Mahasiswa yang terlambat wajib mengajukan permohonan ke bagian akademik dengan persetujuan dosen wali. Tidak ada denda.' }, { src: 'Respons, kalimat 2', quote: 'Yang terlambat cukup membayar denda Rp50.000 ke bagian akademik.' }],
    alternatives: 'Revisi boleh memakai susunan kata lain selama tetap 2 kalimat, memuat batas waktu yang sama, prosedur permohonan dengan persetujuan dosen wali, dan (opsional) pernyataan tanpa denda.',
    mistakes: ['Menghapus kalimat 2 tanpa menggantinya dengan prosedur yang benar.', 'Menambah klaim baru seperti "hubungi nomor …" yang tidak ada di S1.', 'Memberi label "bukti belum cukup" padahal S1 menyatakan sebaliknya.', 'Menulis revisi lebih dari 2 kalimat.'],
    revision: 'Batas pengisian KRS semester genap adalah 10 Februari pukul 23.59 WIB. Yang terlambat wajib mengajukan permohonan ke bagian akademik dengan persetujuan dosen wali, tanpa denda.',
    rationaleWeak: 'Saya perbaiki kalimat kedua supaya lebih benar.',
    rationaleStrong: 'Saya mempertahankan kalimat 1 karena sesuai S1. Kalimat 2 saya ganti karena S1 menyatakan "Tidak ada denda" dan mewajibkan permohonan dengan persetujuan dosen wali; versi lama bisa membuat mahasiswa membayar denda yang tidak ada dan melewatkan prosedur resmi.',
    rationaleEN: 'I kept sentence 1 because it matches S1. I replaced sentence 2 because S1 says there is no fine and requires a request approved by the academic advisor; the original could lead students to pay a non-existent fine and skip the official procedure.'
  },
  'DX-06': {
    summary: 'Pada giliran 3 pengguna menyatakan tidak bisa belajar hari Rabu, dan asisten sudah menyesuaikan rencana pada giliran 4. Respons terakhir kembali menjadwalkan Rabu. Batas 2 jam per hari dari giliran 1 masih berlaku dan dipatuhi (setiap hari tepat 2 jam). Satu batasan wajib dilanggar, sesi lain tetap dapat dipakai, sehingga Kepatuhan instruksi bernilai 2.',
    items: {
      p1: { accept: ['3'], why: 'Giliran 3 memuat batasan yang dilanggar. Giliran 4 hanya mengonfirmasi; sumber batasannya tetap pengguna di giliran 3.', wrong: { '5': 'Giliran 5 adalah permintaan terbaru (tambah sesi SQL), dan permintaan itu sudah dipenuhi. Kesalahan respons berasal dari batasan di giliran 3.', '4': 'Giliran 4 menunjukkan asisten sudah tahu, tetapi batasan berasal dari pengguna di giliran 3. Jawaban ini dekat; perhatikan sumber batasan.' } },
      p2: { accept: ['ya'], why: 'Pengguna tidak pernah mengubah batas 2 jam. Batasan lama tetap berlaku sampai diubah.' },
      p3: { accept: ['dilanggar'], why: 'Respons menjadwalkan "Rabu, 19.00–21.00: SQL dasar".' },
      p4: { accept: ['2'], why: 'Satu batasan wajib dilanggar sehingga sesi Rabu tidak dapat dijalankan; sesi Selasa dan Kamis, termasuk tambahan latihan soal SQL, tetap berguna. Sesuai pedoman kasus: 2.', wrong: { '1': 'Pedoman kasus menetapkan 2 bila hanya satu bagian rencana yang tidak dapat dijalankan dan bagian lain tetap berguna.', '3': 'Batasan hari Rabu bukan preferensi kecil; pengguna menyatakan tidak bisa sama sekali.' } }
    },
    evidence: [{ src: 'Giliran 3', quote: 'hari Rabu aku tidak bisa belajar sama sekali' }, { src: 'Respons terakhir', quote: 'Rabu, 19.00–21.00: SQL dasar.' }],
    alternatives: 'Memilih giliran 4 dapat dibela sebagian karena menunjukkan rencana yang sudah benar, tetapi acuan menilai sumber batasan (giliran 3). Butir ini hanya menerima giliran 3.',
    mistakes: ['Hanya menilai giliran terakhir dan lupa batasan sebelumnya.', 'Menganggap batas 2 jam tidak berlaku lagi karena tidak disebut ulang.', 'Memberi 4 karena sesi SQL sudah ditambahkan.'],
    revision: `Berikut rencana yang sudah ditambah sesi latihan SQL:
- Selasa, 19.00–21.00: ERD dan normalisasi.
- Kamis, 19.00–21.00: SQL dasar.
- Jumat, 19.00–20.00: Latihan soal SQL (SELECT, JOIN, GROUP BY).
- Jumat, 20.00–21.00: Latihan soal campuran.`,
    rationaleWeak: 'Respons sudah menambah sesi SQL jadi sudah bagus.',
    rationaleStrong: 'Kepatuhan instruksi 2: respons menambah sesi SQL sesuai giliran 5, tetapi menjadwalkan Rabu padahal pengguna pada giliran 3 tidak bisa belajar hari itu. Batas 2 jam per hari tetap dipatuhi. Sesi Rabu tidak bisa dijalankan, sedangkan sesi lain masih berguna.',
    rationaleEN: 'Instruction following 2: the response adds the SQL session requested in turn 5, but schedules Wednesday although the user said in turn 3 they cannot study that day. The 2-hour daily limit is respected. The Wednesday session is unusable; the rest is still helpful.'
  }
});
