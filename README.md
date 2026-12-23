# AI Evaluator Lab — petunjuk penggunaan

Modul belajar mandiri untuk berlatih menilai respons model bahasa. Berjalan lokal di browser, tanpa internet, akun, server, atau instalasi.
**Simulasi belajar mandiri** — semua kasus memakai data sintetis; skala dan pedoman adalah pilihan desain pembelajaran, bukan standar perusahaan.

## Membuka
1. Simpan folder `ai-evaluator-lab` di lokasi tetap (misalnya `Documents\ai-evaluator-lab`).
2. Klik dua kali `index.html`. Terbuka di Edge atau Chrome (Firefox juga bisa).
3. Mulai dari **Diagnostik** (6 kasus), lalu buka **Belajar** dan kerjakan Unit 1–12 berurutan. Akhiri dengan **Ujian** (12 kasus) dan **Portofolio**.

## Alur belajar
Diagnostik → kirim sekaligus → baca pembahasan dan isi penilaian mandiri → Unit 1–12, dua sesi per unit (konsep, contoh terbimbing, variasi, kasus jebakan, 5 latihan dengan pembahasan setelah tiap kirim) → **Kesalahan** (latih ulang; kasus A/B dapat dibalik posisinya) → **Progres** (rekomendasi, kalibrasi keyakinan) → **Ujian akhir** (12 kasus, pembahasan setelah semua dikirim) → **Portofolio** (6 contoh dari percobaan Anda sendiri, diekspor sebagai HTML lalu dicetak ke PDF).

## Mencadangkan dan memulihkan
- Progres tersimpan otomatis di penyimpanan lokal browser. Memindahkan folder, mengganti browser, mode penyamaran, atau menghapus data situs dapat membuat progres tidak terlihat.
- **Data & cadangan → Ekspor cadangan JSON** secara berkala.
- Memulihkan: **Data & cadangan → Impor cadangan** → pilih berkas → periksa pratinjau → konfirmasi. Berkas rusak ditolak tanpa mengubah data lama.
- **Ekspor ringkasan CSV**: pilih pemisah titik koma bila membuka di Excel berbahasa Indonesia.

## Mencetak buku pegangan
**Buku pegangan → Cetak / simpan sebagai PDF**, pilih ukuran A4. Buku tidak memuat kunci. Pembahasan yang sudah terbuka dicetak terpisah lewat **Cetak pembahasan**.

## Memperbarui folder
ID kasus bersifat tetap, jadi progres tetap terbaca setelah pembaruan. Ekspor cadangan JSON sebelum mengganti folder; impor kembali bila progres tidak muncul.

## Struktur
```
index.html            halaman utama (memuat mesin → data → aplikasi)
css/app.css           tampilan layar (responsif)
css/print.css         gaya cetak A4
js/engine.js          logika murni: nilai, validasi, CSV, cadangan
js/app.js             antarmuka
data/program.js       peta 12 unit, rubrik, glosarium
data/diagnostic.js    DX-01 … DX-06 + kunci
data/unit01.js …      Unit 1–12: materi, contoh G01–G12, U01-01 … U12-05 + kunci
  unit12.js
data/exam.js          EX-01 … EX-12 + kunci (dibuka setelah ujian dikirim)
tests/                tes otomatis (butuh Node.js; opsional)
```

## Tes (opsional, untuk pengembang)
```
node tests/engine.test.js     # perhitungan nilai, CSV, validasi cadangan
node tests/content.test.js    # jumlah, keunikan, kunci vs opsi, angka & jumlah kata
node tests/run-ui.js          # alur UI di Chrome/Edge headless (3 proses browser)
```
`tests/frame-390.html#/kasus/U01-05` menampilkan pratinjau lebar ponsel 390 px.

## Catatan kejujuran
Kunci tersimpan di berkas data dan dapat dilihat jika kode dibuka. Acuan dibuat oleh AI sebagai acuan latihan, dapat ditinjau, dan dapat ditandai "meragukan" dari halaman pembahasan. Nilai alasan tertulis berasal dari penilaian mandiri Anda, bukan dari pengukuran otomatis.
