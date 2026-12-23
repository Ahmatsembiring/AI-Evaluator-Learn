# Status pengerjaan — AI Evaluator Lab

**Semua tahap (1–5) selesai.** Versi aplikasi `2.0.0`, skema data 1 (cadangan JSON dari Tahap 1 tetap dapat diimpor).

## Kasus: 78 dari 78
| Kelompok | Jumlah | Target | ID |
|---|---:|---:|---|
| Diagnostik | 6 | 6 | DX-01 … DX-06 |
| Latihan unit | 60 | 60 | U01-01 … U12-05 (5 per unit: 2 dasar, 2 menengah, 1 sulit) |
| Ujian akhir | 12 | 12 | EX-01 … EX-12 (satu per kompetensi unit) |

Contoh terbimbing, variasi, kasus jebakan, dan tugas perbaikan (G01–G12, R01–R12) tidak dihitung.

**Bahasa:**
- Latihan unit: 42 Indonesia dan 18 Inggris (per unit 1,1,1,1,2,2,1,1,2,2,2,2).
- Diagnostik: 1 Inggris (DX-03).
- Ujian: 5 Inggris (EX-02, EX-05, EX-07, EX-10, EX-12).

**Jenis tugas (78 kasus):**

| Jenis | Kasus |
|---|---:|
| A/B | 18 |
| Klaim | 6 |
| Revisi | 6 |
| Percakapan | 6 |
| Kalibrasi | 6 |
| Instruksi | 5 |
| Satu respons | 5 |
| Alasan | 5 |
| Privasi | 5 |
| Kode/data | 5 |
| Rubrik | 5 |
| Audit | 5 |
| Uji konsistensi | 1 |

**A/B pada latihan unit: 16** (target minimal 15).
- Pemenang posisi A: 5 (U02-04, U04-01, U05-03, U07-03, U10-04).
- Pemenang posisi B: 7 (U01-02, U04-02, U05-01, U06-04, U08-02, U09-03, U12-02).
- Setara: 2 (U01-05, U04-03).
- Keduanya tidak layak: 2 (U03-05, U04-05).
- Di luar unit: DX-03 (A) dan EX-04 (B).

## Fitur
Semua fitur Tahap 1 tetap ada. Tambahan pada Tahap 2–5:
- Halaman **Belajar** (12 unit).
- **Ujian akhir** dengan mode tahan pembahasan yang sama dengan diagnostik: tandai, kembali, ringkasan isian kosong, konfirmasi, dan pembahasan baru dibuka setelah 12 kasus dikirim.
- **Portofolio simulasi** dengan 6 bagian dari percobaan nyata:
  - 2 A/B, 1 klaim, 1 revisi, 1 teknis, 1 perselisihan penilai;
  - percobaan yang sama tidak bisa dipakai dua kali;
  - alasan bahasa Inggris dan catatan perbaikan;
  - laporan kelemahan otomatis;
  - label "Simulasi belajar mandiri" dan versi rubrik;
  - diekspor sebagai HTML yang dapat dicetak ke PDF.
- Kasus yang dinilai tanpa respons kandidat (log, tabel audit) tidak menampilkan kotak respons kosong.
- Kode yang ditinjau ditampilkan dengan huruf monospace.
- Pilihan "coba dulu" pada contoh terbimbing disimpan per unit.
- Buku pegangan memuat 12 unit, 66 lembar kasus tanpa kunci (kasus ujian tidak dicetak), dan lembar penilaian kosong.

## Tes yang benar-benar dijalankan (23 Desember 2026)
| Tes | Hasil |
|---|---|
| `node tests/engine.test.js` | 17/17 lulus |
| `node tests/content.test.js` | 405/405 lulus — total 78, distribusi bahasa/kesulitan, aturan A/B, 12 kompetensi ujian unik, keunikan isi (Jaccard < 0,5 termasuk giliran percakapan), kunci cocok dengan opsi, tidak ada kebocoran kunci ke soal, istilah unit ada di glosarium, jenis tugas & kategori dikenal aplikasi, jumlah kata dan perhitungan (F1, IPK, kesepakatan, persentase) |
| `node tests/run-ui.js` (Chrome headless, 3 proses browser, profil sama untuk uji muat ulang) | fase 1 207/207, fase 2 65/65, penyimpanan diblokir 2/2 |
| Perilaku kode Python di U09-01, U09-03, U09-05, EX-09, G09 | dijalankan dengan Python 3; hasil sesuai kunci |
| Visual | tangkapan layar laptop (U07-03, U08-03, U09-03, ujian, belajar, portofolio) dan PDF A4 buku pegangan (209 halaman) diperiksa |

**Belum diuji:**
- Navigasi Tab manual dengan keyboard.
- Unduhan sungguhan dari tombol ekspor (portofolio HTML, JSON, CSV). Isinya diuji lewat fungsi yang sama.
- Membuka CSV di Excel.
- Firefox.
- Pembaca layar.
- Ponsel fisik. Lebar 390 px hanya diperiksa lewat `tests/frame-390.html`.

## Keterbatasan yang diketahui
- Kunci tersimpan di berkas data dan dapat dibaca bila kode dibuka (aplikasi lokal tanpa server).
- Buku pegangan cukup tebal (±209 halaman A4) karena setiap lembar kasus dan lembar penilaiannya tidak dipotong antarhalaman.
- Acuan dibuat oleh AI. Beberapa butir sengaja menerima dua nilai, yang dijelaskan di bagian "alternatif". Pengguna dapat menandai acuan sebagai meragukan.

## Bila ingin mengubah isi
Jangan mengubah ID kasus. Jika kunci diubah, naikkan `version` kasus itu. Jalankan ketiga tes setelah perubahan.
