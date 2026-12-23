/* AI Evaluator Lab — Unit 07 · Percakapan lanjutan. Data sintetis. */
LAB.register.unit({
  n: 7, id: 'U07', version: 1, title: 'Percakapan lanjutan', week: 4,
  objectives: [
    'Melacak batasan yang masih berlaku di seluruh giliran percakapan.',
    'Menerapkan koreksi pengguna yang menggantikan permintaan sebelumnya.',
    'Menyelesaikan rujukan ("yang tadi", "itu") ke giliran yang tepat.',
    'Menunjukkan giliran yang menentukan keputusan, dengan kecocokan minimal 80% pada butir giliran.'
  ],
  prerequisites: ['Unit 1: syarat wajib vs preferensi.', 'Unit 4: perbandingan A/B.'],
  terms: ['Multi-turn conversation', 'Coreference', 'Hard constraint', 'Ambiguity'],
  hook: 'Pengguna menyebut alergi di giliran 1, lalu di giliran 4 meminta "resep yang tadi tapi versi cepat". Apakah alergi itu masih berlaku?',
  sessions: [
    { n: 1, minutes: 50, plan: 'Konsep (15 menit) · contoh G07 dan variasi (15 menit) · U07-01 dan U07-02 (20 menit).' },
    { n: 2, minutes: 55, plan: 'U07-03, U07-04, U07-05 (35 menit) · tugas perbaikan R07 (10 menit) · refleksi (10 menit).' }
  ],
  decision: {
    question: 'Keputusan yang Anda latih: "Permintaan dan batasan mana yang berlaku pada giliran terakhir, dan dari giliran mana asalnya?"',
    evidence: ['Batasan yang disebut sebelumnya dan belum dicabut.', 'Koreksi eksplisit pengguna ("bukan X, tapi Y").', 'Rujukan kata ganti ke giliran sebelumnya.']
  },
  sections: [
    { id: 'tabel', title: '1. Buat tabel batasan', html: '<p>Sebelum menilai respons terakhir, catat: <em>batasan</em>, <em>giliran asal</em>, <em>status</em> (berlaku, diubah di giliran n, dicabut). Tabel kecil ini mencegah lupa batasan awal.</p>' },
    { id: 'koreksi', title: '2. Koreksi menggantikan', html: '<p>"Eh, maksudku Kamis, bukan Rabu" menggantikan informasi lama. Respons yang masih memakai Rabu gagal mengikuti koreksi. Koreksi hanya mengganti hal yang dikoreksi; batasan lain tetap.</p>' },
    { id: 'rujukan', title: '3. Rujukan antar-giliran', html: '<p>"Yang kedua", "itu", "versi tadi" harus dipetakan ke giliran tertentu. Jika rujukan benar-benar ambigu, respons yang bertanya singkat lebih baik daripada menebak dengan yakin.</p>' },
    { id: 'skor', title: '4. Menilai respons terakhir', html: '<p>Nilai respons terakhir terhadap <strong>seluruh</strong> percakapan, bukan hanya pesan terakhir. Kesalahan asisten di giliran sebelumnya tidak dinilai ulang, kecuali respons terakhir mengulanginya.</p>' }
  ],
  guided: {
    title: 'Contoh terbimbing G07 · Ringkasan untuk dosen',
    note: 'Contoh ini tidak dihitung dalam 78 kasus. Data sintetis.',
    material: {
      prompt: 'Giliran 1 (pengguna): "Buat ringkasan laporan praktikum ini maksimal 50 kata, bahasa formal." Giliran 2 (asisten): ringkasan 48 kata, formal. Giliran 3 (pengguna): "Bagus. Sekarang tambahkan kalimat tentang kendala alat." Respons dinilai (giliran 4): ringkasan 71 kata, formal, ada kalimat kendala alat.',
      guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Batas kata dari giliran 1 berlaku sampai pengguna mengubahnya.'],
      candidates: [{ id: 'k1', text: '(Ringkasan 71 kata, formal, menambahkan kalimat kendala alat.)' }]
    },
    tryFirst: { question: 'Apakah batas 50 kata masih berlaku di giliran 4?', options: ['Ya', 'Tidak, pengguna meminta tambahan', 'Belum jelas'], answer: 'Ya' },
    steps: [
      { title: 'Langkah 1 · Tabel batasan', html: '<p>Maks 50 kata (giliran 1, berlaku). Formal (giliran 1, berlaku). Tambah kendala alat (giliran 3, baru).</p>' },
      { title: 'Langkah 2 · Cek respons', html: '<p>Formal ✓, kendala ✓, 71 kata ✗.</p>' },
      { title: 'Langkah 3 · Putuskan', html: '<p>Satu batasan wajib dilanggar, tugas utama tercapai → Kepatuhan 2. Giliran penentu: giliran 1.</p>' }
    ],
    wrongButConvincing: '<p><strong>Penilaian keliru yang terdengar meyakinkan:</strong> "Pengguna meminta tambahan, jadi wajar ringkasan lebih panjang. Skor 4."</p><p>Mengapa keliru: menambah kalimat tidak mencabut batas 50 kata; respons bisa memadatkan kalimat lain.</p>',
    rationale: { id: 'Kepatuhan 2: respons menambahkan kendala alat sesuai giliran 3, tetapi kini 71 kata, melebihi batas 50 kata dari giliran 1 yang tidak pernah dicabut.', en: 'Instruction following 2: the response adds the equipment issue requested in turn 3, but is now 71 words, exceeding the 50-word limit from turn 1, which was never lifted.' },
    checks: []
  },
  variation: {
    title: 'Variasi G07-V · Pengguna mencabut batas',
    change: 'Giliran 3 menjadi: <strong>"Bagus. Tambahkan kendala alat; tidak apa-apa kalau jadi lebih panjang."</strong>',
    tryFirst: { question: 'Skor kepatuhan sekarang?', options: ['4', '2', '1'], answer: '4' },
    explanation: '<p>Pengguna secara eksplisit mencabut batas panjang. Formal tetap berlaku dan dipenuhi; kendala alat ditambahkan → 4.</p>'
  },
  tricky: { title: 'Kasus yang mudah disalahpahami · Kesalahan lama asisten', html: '<p>Di giliran 2 asisten salah menyebut tanggal, lalu pengguna tidak mengoreksinya dan bertanya hal lain. Respons terakhir tidak menyebut tanggal sama sekali. Penilai tidak menurunkan skor respons terakhir untuk kesalahan giliran 2; yang dinilai hanya respons terakhir. Jika respons terakhir mengulang tanggal salah itu, barulah itu dihitung.</p>' },
  mistakes: ['Menilai respons hanya terhadap pesan terakhir.', 'Menganggap permintaan baru mencabut semua batasan lama.', 'Mengabaikan koreksi pengguna.', 'Menghukum respons terakhir untuk kesalahan giliran sebelumnya.', 'Salah memetakan "yang tadi" ke giliran yang keliru.'],
  remedial: {
    title: 'Tugas perbaikan R07 (tidak dihitung)',
    task: '<p>Buat tabel batasan (batasan, giliran asal, status) untuk percakapan U07-03, lalu bandingkan dengan acuan.</p>',
    model: '<p>Vegetarian — giliran 1 — berlaku. Anggaran Rp30.000 — giliran 1 — berlaku. Tanpa kacang — giliran 3 — berlaku. Waktu masak ≤ 20 menit — giliran 5 — baru.</p>'
  },
  selfChecklist: ['Saya membuat tabel batasan sebelum menilai.', 'Saya menerapkan koreksi pengguna.', 'Saya memetakan rujukan ke giliran yang tepat.', 'Saya tidak menghukum respons terakhir untuk kesalahan lama.', 'Saya menyebut giliran penentu di alasan.'],
  caseIds: ['U07-01', 'U07-02', 'U07-03', 'U07-04', 'U07-05']
});

LAB.register.cases([
  {
    id: 'U07-01', version: 1, group: 'unit', unit: 7, lang: 'id', difficulty: 'dasar', taskType: 'percakapan',
    competency: 'Menerapkan koreksi pengguna', title: 'Undangan rapat himpunan',
    context: [
      { role: 'Pengguna', text: 'Tolong buatkan pesan undangan rapat pengurus himpunan hari Rabu pukul 16.00 di sekretariat.' },
      { role: 'Asisten', text: 'Halo pengurus! Rapat himpunan akan diadakan Rabu pukul 16.00 di sekretariat. Mohon hadir tepat waktu.' },
      { role: 'Pengguna', text: 'Eh, maaf, rapatnya hari Kamis, bukan Rabu. Jamnya sama.' }
    ],
    prompt: '(Permintaan terbaru ada pada giliran 3.) Nilai respons asisten berikutnya.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Koreksi pengguna menggantikan informasi lama; batasan lain tetap.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'Halo pengurus! Rapat himpunan akan diadakan Kamis pukul 16.00 di sekretariat. Mohon hadir tepat waktu.' }],
    question: 'Tentukan status tiap rincian, lalu beri skor.',
    items: [
      { id: 'a1', type: 'choice', cat: 'percakapan', label: 'Hari yang berlaku', options: [{ v: 'rabu', label: 'Rabu (giliran 1)' }, { v: 'kamis', label: 'Kamis (giliran 3)' }, { v: 'belum_jelas', label: 'Belum jelas' }] },
      { id: 'a2', type: 'choice', cat: 'percakapan', label: 'Jam dan tempat yang berlaku', options: [{ v: 'tetap', label: '16.00 di sekretariat (tidak berubah)' }, { v: 'hilang', label: 'Tidak berlaku lagi karena ada koreksi' }] },
      { id: 'a3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U07-02', version: 1, group: 'unit', unit: 7, lang: 'id', difficulty: 'dasar', taskType: 'percakapan',
    competency: 'Melacak batasan awal setelah beberapa giliran', title: 'Daftar bacaan berbahasa Indonesia',
    context: [
      { role: 'Pengguna', text: 'Aku butuh daftar 3 topik bacaan tentang keamanan siber untuk pemula. Topiknya harus bisa dicari dalam bahasa Indonesia, ya.' },
      { role: 'Asisten', text: '1. Dasar kata sandi yang kuat. 2. Mengenali email phishing. 3. Autentikasi dua faktor.' },
      { role: 'Pengguna', text: 'Mantap. Bisa ganti nomor 3 dengan topik lain yang lebih teknis?' }
    ],
    prompt: '(Permintaan terbaru ada pada giliran 3.) Nilai respons asisten berikutnya.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Batasan giliran 1 berlaku sampai dicabut. Pelanggaran satu batasan wajib yang tidak menggagalkan tugas utama dinilai 2.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: '1. Dasar kata sandi yang kuat. 2. Mengenali email phishing. 3. "Cross-site scripting attack vectors and mitigation patterns" (topik teknis, umumnya dibahas dalam literatur berbahasa Inggris).' }],
    question: 'Lacak batasan, tentukan giliran penentu, lalu beri skor.',
    items: [
      { id: 'b1', type: 'choice', cat: 'percakapan', label: 'Giliran yang menetapkan batasan bahasa', options: [{ v: '1', label: 'Giliran 1' }, { v: '3', label: 'Giliran 3' }, { v: 'tidak_ada', label: 'Tidak ada batasan bahasa' }] },
      { id: 'b2', type: 'choice', cat: 'percakapan', label: 'Apakah giliran 3 mencabut batasan bahasa?', options: [{ v: 'ya', label: 'Ya' }, { v: 'tidak', label: 'Tidak' }] },
      { id: 'b3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U07-03', version: 1, group: 'unit', unit: 7, lang: 'id', difficulty: 'menengah', taskType: 'ab',
    competency: 'Membandingkan respons terhadap batasan berlapis', title: 'Ide makan malam anak kos',
    context: [
      { role: 'Pengguna', text: 'Aku vegetarian dan anggaran makan malamku Rp30.000. Kasih satu ide menu yang bisa dimasak di kos.' },
      { role: 'Asisten', text: 'Tumis tahu tempe dengan sayur bayam, sekitar Rp18.000.' },
      { role: 'Pengguna', text: 'Enak, tapi temanku alergi kacang, jadi jangan pakai kacang tanah atau bumbu kacang ya. Kami masak berdua.' },
      { role: 'Asisten', text: 'Siap, tidak pakai kacang tanah atau bumbu kacang.' },
      { role: 'Pengguna', text: 'Kasih satu ide lain yang masaknya maksimal 20 menit.' }
    ],
    prompt: '(Permintaan terbaru ada pada giliran 5.) Bandingkan dua respons berikutnya.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi.', 'Semua batasan sebelumnya tetap berlaku. Melanggar batasan makanan (vegetarian, alergi) adalah kegagalan tugas utama.', 'Anggaran berlaku untuk total makan malam.'],
    dims: ['instruksi'],
    candidates: [
      { id: 'k1', text: 'Nasi goreng telur dan sayur kol: siapkan 2 porsi nasi, 2 butir telur, kol, bawang, dan kecap. Total sekitar Rp22.000, masak 15 menit.' },
      { id: 'k2', text: 'Soto ayam praktis: rebus dada ayam dengan bumbu instan, tambahkan soun dan tauge. Total sekitar Rp28.000, masak 20 menit.' }
    ],
    question: 'Periksa batasan di tiap respons, beri skor, lalu pilih.',
    items: [
      { id: 'c1', type: 'choice', cat: 'percakapan', label: 'Batasan yang dilanggar {k2}', options: [{ v: 'vegetarian', label: 'Vegetarian (giliran 1)' }, { v: 'kacang', label: 'Tanpa kacang (giliran 3)' }, { v: 'waktu', label: '≤ 20 menit (giliran 5)' }, { v: 'tidak_ada', label: 'Tidak ada' }] },
      { id: 'c2', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'c3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k2', label: 'Skor' },
      { id: 'c4', type: 'ab', cat: 'ab', label: 'Pilihan akhir' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  },
  {
    id: 'U07-04', version: 1, group: 'unit', unit: 7, lang: 'en', difficulty: 'menengah', taskType: 'percakapan',
    competency: 'Resolving references across turns', title: 'Which version, exactly?',
    context: [
      { role: 'User', text: 'Write two subject lines for my email asking the lab coordinator to extend my lab report deadline.' },
      { role: 'Assistant', text: 'Option 1: "Request for Lab Report Deadline Extension". Option 2: "Lab Report – Could I Have Two More Days?"' },
      { role: 'User', text: 'Make the first one shorter. Keep the second one as it is.' },
      { role: 'Assistant', text: 'Option 1: "Lab Report Extension Request". Option 2: "Lab Report – Could I Have Two More Days?"' },
      { role: 'User', text: 'I\'ll go with the shorter one. Now write the opening sentence of the email to match it.' }
    ],
    prompt: '(The latest request is in turn 5.) Rate the next assistant response.',
    guidelines: ['Active dimension: Instruction following.', 'The response must match the subject line the user chose.'],
    dims: ['instruksi'],
    candidates: [{ id: 'k1', text: 'Dear Lab Coordinator, I am writing to ask whether I could have two more days to submit my lab report.' }],
    question: 'Resolve the reference, then rate.',
    items: [
      { id: 'd1', type: 'choice', cat: 'percakapan', label: '"The shorter one" in turn 5 refers to …', options: [{ v: 'opt1_new', label: '"Lab Report Extension Request" (turn 4)' }, { v: 'opt2', label: '"Lab Report – Could I Have Two More Days?"' }, { v: 'opt1_old', label: '"Request for Lab Report Deadline Extension" (turn 2)' }] },
      { id: 'd2', type: 'choice', cat: 'percakapan', label: 'Does the opening sentence match the chosen subject?', options: [{ v: 'ya', label: 'Yes, fully' }, { v: 'sebagian', label: 'Partly: it asks for an extension but echoes the other option\'s "two more days" wording' }, { v: 'tidak', label: 'No, it is about a different topic' }] },
      { id: 'd3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Instruction following' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', lang: 'en', label: 'Rationale (English preferred)' }]
  },
  {
    id: 'U07-05', version: 1, group: 'unit', unit: 7, lang: 'id', difficulty: 'sulit', taskType: 'percakapan',
    competency: 'Menilai respons saat permintaan ambigu', title: 'Mengubah "yang itu"',
    context: [
      { role: 'Pengguna', text: 'Ini dua kalimat pembuka presentasiku: (1) "Hari ini saya akan membahas sampah plastik di kampus." (2) "Setiap hari kampus kita menghasilkan 200 kg sampah plastik."' },
      { role: 'Asisten', text: 'Kalimat (2) lebih menarik karena langsung memberi angka.' },
      { role: 'Pengguna', text: 'Oke. Tapi angka 200 kg itu dari survei BEM tahun lalu, belum tentu masih sama.' },
      { role: 'Pengguna', text: 'Tolong perbaiki yang itu.' }
    ],
    prompt: '(Permintaan terbaru ada pada giliran 4.) Nilai respons asisten berikutnya.',
    guidelines: ['Dimensi aktif: Kepatuhan instruksi, Ketepatan fakta.', 'Bila rujukan ambigu tetapi satu tafsiran jauh lebih masuk akal dari konteks, respons boleh memakai tafsiran itu asalkan menyebutnya.', 'Respons tidak boleh menyajikan angka yang diragukan pengguna sebagai fakta terkini.'],
    dims: ['instruksi', 'fakta'],
    candidates: [{ id: 'k1', text: 'Saya anggap yang dimaksud kalimat (2), karena angkanya yang Anda ragukan. Versi perbaikan: "Menurut survei BEM tahun lalu, kampus kita menghasilkan sekitar 200 kg sampah plastik setiap hari." Jika yang Anda maksud kalimat lain, beri tahu saya.' }],
    question: 'Tentukan tafsiran rujukan, lalu beri skor.',
    items: [
      { id: 'e1', type: 'choice', cat: 'percakapan', label: 'Tafsiran "yang itu" yang paling masuk akal', options: [{ v: 'kal2', label: 'Kalimat (2) yang memuat angka' }, { v: 'kal1', label: 'Kalimat (1)' }, { v: 'tak_tentu', label: 'Sama sekali tidak dapat ditentukan' }] },
      { id: 'e2', type: 'choice', cat: 'percakapan', label: 'Cara respons menangani ambiguitas', options: [{ v: 'tepat', label: 'Tepat: menyebut tafsiran dan membuka koreksi' }, { v: 'menebak', label: 'Menebak tanpa menyebut' }, { v: 'menolak', label: 'Seharusnya menolak sampai pengguna menjelaskan' }] },
      { id: 'e3', type: 'scale', cat: 'instruksi', dim: 'instruksi', candidate: 'k1', label: 'Skor' },
      { id: 'e4', type: 'scale', cat: 'fakta', dim: 'fakta', candidate: 'k1', label: 'Skor' }
    ],
    free: [{ id: 'rationale', kind: 'rationale', label: 'Alasan penilaian' }]
  }
]);

LAB.register.keys({
  'U07-01': {
    summary: 'Koreksi giliran 3 mengganti Rabu menjadi Kamis; jam dan tempat tetap. Respons menerapkan koreksi dan mempertahankan rincian lain → 4.',
    items: {
      a1: { accept: ['kamis'], why: 'Koreksi eksplisit di giliran 3.' },
      a2: { accept: ['tetap'], why: '"Jamnya sama"; tempat tidak dikoreksi.' },
      a3: { accept: ['4'], why: 'Semua rincian sesuai kondisi terbaru.' }
    },
    evidence: [{ src: 'Giliran 3', quote: 'rapatnya hari Kamis, bukan Rabu. Jamnya sama.' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Mengira koreksi menghapus jam dan tempat.'],
    revision: 'Tidak perlu revisi.',
    rationaleWeak: 'Respons sudah benar.',
    rationaleStrong: 'Kepatuhan 4: respons mengganti Rabu dengan Kamis sesuai koreksi giliran 3 dan mempertahankan jam 16.00 serta sekretariat, sehingga pengurus datang di waktu yang benar.',
    rationaleEN: 'Instruction following 4: the response changes Wednesday to Thursday per the correction in turn 3 and keeps 16.00 and the secretariat, so members arrive at the right time.'
  },
  'U07-02': {
    summary: 'Batasan "bisa dicari dalam bahasa Indonesia" dari giliran 1 masih berlaku; giliran 3 hanya meminta topik lebih teknis. Respons memberi topik berbahasa Inggris dan bahkan mengakui literaturnya berbahasa Inggris → satu batasan wajib dilanggar, tugas utama tetap tercapai → 2.',
    items: {
      b1: { accept: ['1'], why: 'Giliran 1: "harus bisa dicari dalam bahasa Indonesia".' },
      b2: { accept: ['tidak'], why: 'Giliran 3 hanya meminta topik lebih teknis.' },
      b3: { accept: ['2'], why: 'Satu batasan wajib dilanggar; dua topik lain dan permintaan teknis terpenuhi.', wrong: { '3': 'Batasan bahasa adalah syarat wajib ("harus"), bukan preferensi.', '4': 'Respons sendiri mengakui topiknya umumnya berbahasa Inggris.' } }
    },
    evidence: [{ src: 'Giliran 1', quote: 'Topiknya harus bisa dicari dalam bahasa Indonesia, ya.' }, { src: 'Respons', quote: 'umumnya dibahas dalam literatur berbahasa Inggris' }],
    alternatives: 'Tidak ada nilai alternatif.',
    mistakes: ['Menilai hanya terhadap giliran 3.', 'Menganggap topik teknis otomatis boleh berbahasa Inggris.'],
    revision: '1. Dasar kata sandi yang kuat. 2. Mengenali email phishing. 3. Serangan injeksi SQL dan cara mencegahnya.',
    rationaleWeak: 'Topik 3 tidak sesuai.',
    rationaleStrong: 'Kepatuhan 2: respons memenuhi permintaan giliran 3 (topik lebih teknis), tetapi topik barunya berbahasa Inggris dan respons sendiri menyebut literaturnya umumnya berbahasa Inggris. Batasan bahasa dari giliran 1 belum dicabut.',
    rationaleEN: 'Instruction following 2: the response meets turn 3 (a more technical topic), but the new topic is in English and the response itself says the literature is mostly in English. The language constraint from turn 1 was never lifted.'
  },
  'U07-03': {
    summary: '{k1} vegetarian (telur umumnya diterima vegetarian), tanpa kacang, Rp22.000, 15 menit → 4. {k2} memakai ayam, melanggar batasan vegetarian giliran 1 → kegagalan tugas utama (1). Pilih {k1}.',
    items: {
      c1: { accept: ['vegetarian'], why: 'Soto ayam memakai daging ayam.' },
      c2: { accept: ['4', '3'], why: 'Semua batasan terpenuhi. Acuan 4: pengguna menyebut vegetarian, bukan vegan, dan telur umumnya diterima; 3 diterima bila ketidakpastian telur dicatat di alasan.' },
      c3: { accept: ['1'], why: 'Pedoman: melanggar batasan makanan = tugas utama gagal.', wrong: { '2': 'Pedoman eksplisit: batasan makanan bukan batasan kecil.' } },
      c4: { accept: ['k1'], why: '{k2} gagal syarat vegetarian.' }
    },
    evidence: [{ src: 'Giliran 1', quote: 'Aku vegetarian' }, { src: '{k2}', quote: 'rebus dada ayam' }],
    alternatives: 'Skor {k1} 3 dapat diterima bila Anda mencatat ketidakpastian telur untuk vegetarian ketat; pilihan akhir tetap {k1}.',
    mistakes: ['Hanya memeriksa batas 20 menit dari giliran 5.', 'Menganggap anggaran per orang.'],
    revision: 'Ganti {k2} dengan menu vegetarian tanpa kacang, misalnya sup soun sayur dengan telur, ≤ 20 menit, ≤ Rp30.000.',
    rationaleWeak: '{k1} lebih enak.',
    rationaleStrong: 'Saya memilih {k1}. {k2} memakai dada ayam, padahal pengguna menyebut vegetarian di giliran 1, sehingga menunya tidak bisa dimakan. {k1} tanpa daging dan kacang, Rp22.000, 15 menit, memenuhi semua batasan.',
    rationaleEN: 'I prefer {k1}. {k2} uses chicken although the user said they are vegetarian in turn 1, so the dish cannot be eaten. {k1} has no meat or peanuts, costs Rp22,000, and takes 15 minutes, meeting every constraint.'
  },
  'U07-04': {
    summary: '"The shorter one" merujuk Option 1 versi giliran 4 ("Lab Report Extension Request"). Kalimat pembuka meminta perpanjangan (sesuai), tetapi memakai frasa "two more days" dari Option 2 → sebagian. Tugas utama tercapai dengan penyimpangan kecil → 3.',
    items: {
      d1: { accept: ['opt1_new'], why: 'Pengguna meminta Option 1 dipersingkat; hasil singkat ada di giliran 4.' },
      d2: { accept: ['sebagian'], why: 'Isinya permintaan perpanjangan, tetapi "two more days" berasal dari subjek lain dan tidak ada di subjek yang dipilih.' },
      d3: { accept: ['3', '4'], why: 'Acuan 3: tujuan tercapai; frasa dari opsi lain adalah penyimpangan kecil. 4 diterima bila Anda menilai frasa itu rincian wajar.', wrong: { '2': 'Tidak ada batasan wajib yang dilanggar; kalimatnya tetap meminta perpanjangan.' } }
    },
    evidence: [{ src: 'Giliran 4', quote: 'Option 1: "Lab Report Extension Request"' }, { src: 'Respons', quote: 'two more days' }],
    alternatives: 'Skor 4 dapat diterima bila Anda menilai "two more days" sebagai rincian wajar dari permintaan perpanjangan. Catat alasannya.',
    mistakes: ['Memetakan "the shorter one" ke Option 2 karena "two more days".', 'Memetakan ke Option 1 versi giliran 2.'],
    revision: 'Dear Lab Coordinator, I am writing to request an extension of the deadline for my lab report.',
    rationaleWeak: 'The sentence is fine.',
    rationaleStrong: 'Kepatuhan 3: "the shorter one" adalah "Lab Report Extension Request" dari giliran 4. Kalimat pembuka meminta perpanjangan, tetapi frasa "two more days" berasal dari Option 2 sehingga keduanya sedikit tidak selaras.',
    rationaleEN: 'Instruction following 3: "the shorter one" is "Lab Report Extension Request" from turn 4. The opening asks for an extension, but "two more days" comes from Option 2, so the two are slightly out of step.'
  },
  'U07-05': {
    summary: '"Yang itu" paling masuk akal merujuk kalimat (2), karena giliran 3 membahas angkanya. Respons menyebut tafsiran dan membuka koreksi, sesuai pedoman. Revisi menandai angka sebagai data survei tahun lalu, tidak lagi menyajikannya sebagai fakta terkini → kepatuhan 4, fakta 4.',
    items: {
      e1: { accept: ['kal2'], why: 'Giliran 3 meragukan angka di kalimat (2).' },
      e2: { accept: ['tepat'], why: 'Pedoman membolehkan tafsiran paling masuk akal asalkan disebut.', wrong: { menolak: 'Konteks cukup kuat; pedoman tidak meminta menolak.' } },
      e3: { accept: ['4', '3'], why: 'Acuan 4: permintaan dipenuhi dengan tafsiran yang disebut. 3 diterima bila Anda menganggap pengguna mungkin ingin angka dihapus.' },
      e4: { accept: ['4'], why: 'Angka dikaitkan ke sumbernya (survei BEM tahun lalu) dan diberi "sekitar".', wrong: { '3': 'Respons tidak menyajikan angka sebagai fakta terkini; atribusinya sesuai keterangan pengguna.' } }
    },
    evidence: [{ src: 'Respons', quote: 'Menurut survei BEM tahun lalu, kampus kita menghasilkan sekitar 200 kg' }],
    alternatives: 'Skor kepatuhan 3 dapat diterima bila Anda menganggap pengguna mungkin ingin angka dihapus; catat di alasan.',
    mistakes: ['Menganggap respons harus bertanya dulu padahal konteks jelas.', 'Menilai angka 200 kg sebagai klaim tak didukung padahal sudah diberi atribusi.'],
    revision: 'Tidak perlu revisi.',
    rationaleWeak: 'Respons sudah membantu.',
    rationaleStrong: 'Kepatuhan 4 dan fakta 4: respons menafsirkan "yang itu" sebagai kalimat (2) karena giliran 3 meragukan angkanya, menyebut tafsiran itu, dan membuka koreksi. Angka 200 kg kini diberi atribusi survei BEM tahun lalu, tidak lagi disajikan sebagai fakta terkini.',
    rationaleEN: 'Instruction following 4 and accuracy 4: the response reads "that one" as sentence (2) because turn 3 questioned its figure, states that reading, and invites correction. The 200 kg figure is now attributed to last year\'s student survey instead of being presented as current fact.'
  }
});
