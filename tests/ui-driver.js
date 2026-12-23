/* Skenario tes antarmuka. Dijalankan oleh tests/run-ui.sh lewat Chrome/Edge headless.
 * phase=1: mengisi sebagian, memulai pengulangan A/B terbalik, lalu berhenti (browser ditutup).
 * phase=2: browser baru dengan profil sama → memeriksa draf/urutan/progres, lalu melanjutkan semua alur.
 * phase=blocked: penyimpanan diblokir → peringatan harus tampil.
 */
(function () {
  'use strict';
  var results = [];
  var D = LAB.data;
  var A = window.LAB_APP;
  var phase = (location.search.match(/phase=(\w+)/) || [])[1] || '1';

  function ok(name, cond, detail) { results.push({ name: name, ok: !!cond, detail: cond ? '' : (detail || '') }); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function main() { return document.getElementById('main'); }
  function text() { return main().innerText; }
  function nav(hash) { history.replaceState(null, '', hash); A.route(); }
  function st() { return A.getState(); }
  function pick(itemId, value) {
    var el = main().querySelector('input[name="r-' + itemId + '"][value="' + value + '"]');
    if (!el) throw new Error('opsi tidak ditemukan: ' + itemId + '=' + value);
    el.click();
  }
  function type(id, value) {
    var el = document.getElementById(id);
    if (!el) throw new Error('isian tidak ditemukan: ' + id);
    el.value = value; el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function btn(label) {
    var b = Array.prototype.filter.call(main().querySelectorAll('button'), function (x) { return x.textContent.indexOf(label) >= 0; })[0];
    if (!b) throw new Error('tombol tidak ditemukan: ' + label);
    return b;
  }
  function fillCase(id, overrides) {
    var c = D.cases[id], key = D.keys[id];
    nav('#/kasus/' + id);
    c.items.forEach(function (it) {
      var v = overrides && overrides[it.id] !== undefined ? overrides[it.id] : key.items[it.id].accept[0];
      pick(it.id, v);
    });
    type('evidence', 'Kutipan uji untuk ' + id);
    (c.free || []).forEach(function (f) { if (f.required !== false) type('free-' + f.id, 'Alasan uji ' + id + ': keputusan, bukti, dampak, pedoman.'); });
    document.getElementById('conf-tinggi').click();
  }
  function keyTexts(id) {
    var k = D.keys[id];
    return [k.summary, k.rationaleStrong, k.rationaleEN].map(function (s) { return LAB.fillCandidateRefs(s, ['k1', 'k2']).slice(0, 50); });
  }
  function noLeak(label, ids) {
    var tx = text();
    var leaks = [];
    ids.forEach(function (id) { keyTexts(id).forEach(function (s) { if (tx.indexOf(s) >= 0) leaks.push(id); }); });
    ok(label, leaks.length === 0, 'teks kunci muncul untuk: ' + leaks.join(', '));
  }
  function labelsOk(where) {
    var bad = [];
    main().querySelectorAll('input[type=radio],input[type=checkbox],textarea,select,input[type=file]').forEach(function (el) {
      if (!el.id || !document.querySelector('label[for="' + el.id + '"]')) bad.push(el.name || el.id || el.tagName);
    });
    var idsSeen = {}, dup = [];
    document.querySelectorAll('[id]').forEach(function (el) { if (idsSeen[el.id]) dup.push(el.id); idsSeen[el.id] = 1; });
    ok('Label & ID unik: ' + where, !bad.length && !dup.length, 'tanpa label: ' + bad.join(',') + ' · ID ganda: ' + dup.join(','));
  }

  async function phase1() {
    nav('#/');
    ok('Beranda menampilkan aksi "Mulai diagnostik"', text().indexOf('Mulai diagnostik') >= 0);
    ok('Beranda tidak lagi menandai unit "belum tersedia"', text().indexOf('Belum tersedia') < 0);
    nav('#/belajar');
    var unitLinks = {};
    main().querySelectorAll('a[href^="#/unit/"]').forEach(function (a) { unitLinks[a.getAttribute('href').split('/')[2]] = 1; });
    ok('Halaman Belajar menautkan 12 unit', Object.keys(unitLinks).length === 12, Object.keys(unitLinks).join(','));
    for (var un = 1; un <= 12; un++) {
      nav('#/unit/' + un);
      var u = D.units[un];
      ok('Unit ' + un + ': judul, contoh terbimbing, dan 5 tautan kasus tampil', text().indexOf(u.title) >= 0 && text().indexOf(u.guided.title) >= 0 &&
        u.caseIds.every(function (id) { return main().querySelector('a[href="#/kasus/' + id + '"]'); }));
      noLeak('Unit ' + un + ': halaman unit tidak membocorkan kunci', u.caseIds);
      labelsOk('unit ' + un);
    }

    // Kebocoran kunci sebelum diagnostik dikirim
    var allIds = D.caseOrder.slice();
    allIds.forEach(function (id) {
      nav('#/kasus/' + id);
      noLeak('Halaman kasus ' + id + ' tidak membocorkan kunci', [id]);
      labelsOk('kasus ' + id);
    });
    nav('#/buku');
    noLeak('Buku pegangan tidak membocorkan kunci (sebelum dikirim)', allIds);
    labelsOk('buku pegangan (12 unit dalam satu halaman)');
    ok('Buku pegangan memuat 12 bab unit dan tanpa bab "belum tersedia"', document.querySelectorAll('[id^="b-unit"]').length === 12 && !document.getElementById('b-belum'));
    nav('#/cetak-pembahasan');
    ok('Cetak pembahasan kosong sebelum ada pembahasan terbuka', text().indexOf('Belum ada pembahasan yang terbuka') >= 0);
    nav('#/tinjau/DX-01'); await sleep(150);
    ok('Ulasan diagnostik tanpa percobaan dialihkan ke halaman kasus', location.hash === '#/kasus/DX-01' || text().indexOf('Lembar penilaian') >= 0);

    // Penolakan formulir kosong
    nav('#/kasus/DX-01');
    btn('Periksa kelengkapan').click();
    ok('Diagnostik: pemeriksaan kelengkapan menolak isian kosong', /isian wajib masih kosong/.test(text()));
    nav('#/kasus/U01-01');
    btn('Kirim dan lihat pembahasan').click();
    ok('Latihan: pengiriman kosong ditolak', !(st().attempts['U01-01'] || []).length && /isian wajib masih kosong/.test(text()));
    pick('a1', 'wajib');
    btn('Kirim dan lihat pembahasan').click();
    ok('Latihan: pengiriman sebagian tetap ditolak', !(st().attempts['U01-01'] || []).length);

    // Isi DX-01 (satu butir sengaja salah) dan DX-02 sebagian
    fillCase('DX-01', { i3: '4' });
    fillCase('DX-02');
    nav('#/kasus/DX-03');
    pick('s1', '4');
    nav('#/diagnostik');
    ok('Tombol kirim diagnostik nonaktif saat belum lengkap', document.getElementById('submit-held').disabled === true);

    // U01-02: percobaan pertama, lalu mulai pengulangan dengan posisi dibalik
    fillCase('U01-02');
    btn('Kirim dan lihat pembahasan').click(); await sleep(150);
    var a1 = st().attempts['U01-02'][0];
    ok('U01-02 percobaan pertama 100%', a1 && a1.result.score === 100, a1 && a1.result.score);
    btn('Ulangi dengan posisi A/B dibalik').click(); await sleep(150);
    ok('Pengulangan terbalik membuat draf dengan urutan [k2,k1]', JSON.stringify(st().drafts['U01-02'].order) === '["k2","k1"]');
    pick('b1', '3'); // salah sengaja
    await sleep(500);
    A.flushSave();
    ok('Fase 1 selesai tanpa galat', true);
  }

  async function phase2() {
    // Setelah browser ditutup dan dibuka lagi
    nav('#/kasus/DX-01');
    var chk = main().querySelector('input[name="r-i3"]:checked');
    ok('Muat ulang: pilihan draf DX-01 dipulihkan', chk && chk.value === '4', chk && chk.value);
    ok('Muat ulang: teks bukti dipulihkan', document.getElementById('evidence').value === 'Kutipan uji untuk DX-01');
    nav('#/kasus/U01-02');
    var heads = Array.prototype.map.call(main().querySelectorAll('.cand'), function (x) { return x.innerText; });
    ok('Muat ulang: posisi kandidat dipertahankan (Respons A = kandidat k2)', heads.length === 2 && heads[0].indexOf('08.00–09.30') >= 0 && heads[1].indexOf('08.00–10.00') >= 0);
    ok('Muat ulang: pilihan pengulangan dipertahankan', (main().querySelector('input[name="r-b1"]:checked') || {}).value === '3');
    ok('Muat ulang: percobaan pertama U01-02 tetap 100%', st().attempts['U01-02'][0].result.score === 100);

    // Selesaikan pengulangan terbalik: pilih "Respons A lebih baik" (posisi A = k2)
    var abA = main().querySelector('input[name="r-b3"][value="k2"]');
    var abLabel = document.querySelector('label[for="' + abA.id + '"]').textContent;
    ok('Opsi A/B posisi A dipetakan ke kandidat asli k2', abLabel.indexOf('Respons A') === 0, abLabel);
    abA.click();
    pick('b2', '4'); pick('b4', 'besar');
    type('evidence', '=HYPERLINK("http://contoh")');
    type('free-rationale', 'Koma, "kutip"\nbaris baru');
    document.getElementById('conf-sedang').click();
    btn('Kirim dan lihat pembahasan').click(); await sleep(150);
    var att = st().attempts['U01-02'];
    ok('Pengulangan tersimpan sebagai percobaan ke-2 (75%)', att.length === 2 && att[1].result.score === 75 && att[1].mode === 'retry-flipped', att.length + ' ' + (att[1] && att[1].result.score));
    ok('Pilihan A/B pada pengulangan cocok dengan kunci (isi, bukan posisi)', att[1].result.perItem.b3.match === 1);
    ok('Nilai percobaan pertama tidak berubah setelah pengulangan', att[0].result.score === 100);
    ok('Ulasan menampilkan pemetaan posisi ke kandidat asli', text().indexOf('Respons A (kandidat asli k2)') >= 0);
    var sum = LAB.summarize(st(), D.units[1].caseIds);
    ok('Nilai unit: pertama 100%, terbaru 75%', sum.firstAvg === 100 && sum.latestAvg === 75, sum.firstAvg + '/' + sum.latestAvg);

    // Penilaian mandiri & acuan meragukan
    ['keputusan', 'bukti', 'dampak'].forEach(function (k) { document.getElementById('sc-rationale-' + k).click(); });
    btn('Simpan penilaian mandiri').click();
    var sc = LAB.selfScore(st().attempts['U01-02'][1].selfCheck.rationale, D.rubric.rationaleChecklist);
    ok('Penilaian mandiri tersimpan 3/4 dan terpisah dari kecocokan', sc && sc.sum === 3 && st().attempts['U01-02'][1].result.score === 75);
    document.getElementById('doubt-flag').click();
    btn('Simpan catatan').click();
    ok('Tandai acuan tanpa alasan ditolak', !st().attempts['U01-02'][1].refDoubt);
    type('doubt-note', 'Uji: menurut saya dampak bisa ringan.');
    btn('Simpan catatan').click();
    ok('Tandai acuan dengan alasan tersimpan, nilai tidak berubah', st().attempts['U01-02'][1].refDoubt.flag === true && st().attempts['U01-02'][1].result.score === 75);

    // CSV
    var csv = LAB.toCSV(A.buildCsvRows(), ',');
    ok('CSV: teks berkoma/kutip/baris baru dibungkus dengan benar', csv.indexOf('"Koma, ""kutip""\nbaris baru"') >= 0);
    ok('CSV: teks berawalan "=" dinetralkan', csv.indexOf('"\'=HYPERLINK(""http://contoh"")"') >= 0);
    ok('CSV: memuat baris acuan meragukan dan penilaian mandiri', csv.indexOf('acuan_meragukan') >= 0 && csv.indexOf('mandiri:rationale') >= 0);

    // Selesaikan diagnostik dan kirim
    ['DX-03', 'DX-04', 'DX-05', 'DX-06'].forEach(function (id) { fillCase(id); });
    nav('#/kasus/DX-04');
    btn('Tandai untuk ditinjau ulang').click();
    nav('#/diagnostik');
    ok('Ringkasan diagnostik menampilkan kasus yang ditandai', /Masih ditandai untuk ditinjau: DX-04/.test(text()));
    ok('Sebelum dikirim, nilai diagnostik tidak tampil', text().indexOf('Hasil diagnostik') < 0);
    var sb = document.getElementById('submit-held');
    ok('Tombol kirim aktif saat keenam kasus lengkap', sb && !sb.disabled);
    sb.click();
    var ds = LAB.summarize(st(), ['DX-01', 'DX-02', 'DX-03', 'DX-04', 'DX-05', 'DX-06']);
    ok('Diagnostik terkirim; DX-01 = 75%, lainnya 100%', st().held.diagnostic.submittedAt && st().attempts['DX-01'][0].result.score === 75 && ds.done === 6);
    ok('Nilai diagnostik = (75 + 5×100) / 6 = 95,8%', Math.abs(ds.firstAvg - 575 / 6) < 1e-9 && text().indexOf('95,8%') >= 0, ds.firstAvg);

    nav('#/tinjau/DX-01');
    ok('Ulasan DX-01 menandai butir berbeda', text().indexOf('✗ Berbeda') >= 0);
    ok('Ulasan DX-01 memberi umpan balik khusus untuk pilihan "4"', text().indexOf('Ada larangan yang dilanggar') >= 0);
    ok('Ulasan memuat tiga skor terpisah', ['Kecocokan dengan acuan', 'Mutu respons AI menurut acuan', 'Nilai mandiri alasan'].every(function (s) { return text().indexOf(s) >= 0; }));
    ok('Ulasan memberi label acuan buatan AI', text().indexOf('Acuan latihan buatan AI') >= 0);
    labelsOk('ulasan DX-01');

    nav('#/kesalahan');
    ok('Daftar kesalahan memuat DX-01 dan U01-02', text().indexOf('DX-01') >= 0 && text().indexOf('U01-02') >= 0);
    nav('#/progres');
    ok('Progres menampilkan rekomendasi dan kalibrasi', text().indexOf('Rekomendasi') >= 0 && text().indexOf('Keyakinan dibandingkan ketepatan') >= 0);
    nav('#/buku');
    noLeak('Buku pegangan tetap tanpa kunci setelah pembahasan terbuka', D.caseOrder);
    nav('#/cetak-pembahasan');
    ok('Cetak pembahasan memuat kasus terbuka (DX-01) dan tidak memuat kasus belum dikerjakan (U01-01)',
      text().indexOf(keyTexts('DX-01')[0]) >= 0 && text().indexOf(keyTexts('U01-01')[0]) < 0);

    // Contoh terbimbing: putuskan sebelum melihat pembahasan
    nav('#/unit/1');
    var rb = Array.prototype.filter.call(main().querySelectorAll('button'), function (b) { return b.textContent === 'Buka pembahasan'; })[0];
    ok('Contoh terbimbing: tombol pembahasan nonaktif sebelum memilih', rb && rb.disabled);
    ok('Contoh terbimbing: langkah pembahasan belum tampil', text().indexOf('Langkah 2 · Pecah permintaan') < 0);
    document.getElementById('tf-G01-2').click();
    rb.click();
    ok('Contoh terbimbing: pembahasan tampil setelah memilih', text().indexOf('Langkah 2 · Pecah permintaan') >= 0);
    labelsOk('unit 1');
    nav('#/unit/2');
    var rb2 = Array.prototype.filter.call(main().querySelectorAll('button'), function (b) { return b.textContent === 'Buka pembahasan'; })[0];
    ok('Contoh terbimbing Unit 2 tidak mewarisi pilihan Unit 1', rb2 && rb2.disabled && !main().querySelector('input[name^="tf-"]:checked'));

    // Impor: berkas rusak, struktur salah, lalu berkas sah
    nav('#/data');
    labelsOk('data');
    var before = JSON.stringify(st());
    var pv = document.getElementById('import-preview');
    A.showImportPreview('{rusak', pv);
    ok('Impor: JSON rusak ditolak, data lama utuh', pv.innerText.indexOf('bukan JSON') >= 0 && JSON.stringify(st()) === before);
    A.showImportPreview(JSON.stringify({ schema: 'ai-evaluator-lab', schemaVersion: 1, state: { drafts: {}, attempts: { 'DX-01': 'x' }, held: {} } }), pv);
    ok('Impor: struktur salah ditolak, data lama utuh', pv.innerText.indexOf('Validasi gagal') >= 0 && JSON.stringify(st()) === before);
    var backup = LAB.makeBackup(JSON.parse(before));
    var modified = JSON.parse(JSON.stringify(backup));
    delete modified.state.attempts['U01-02'];
    A.showImportPreview(JSON.stringify(modified), pv);
    ok('Impor: pratinjau menampilkan perbandingan sebelum konfirmasi', pv.innerText.indexOf('Pratinjau perubahan') >= 0 && JSON.stringify(st()) === before);
    document.getElementById('confirm-import').click();
    ok('Impor: setelah konfirmasi, data diganti', !st().attempts['U01-02'] && st().attempts['DX-01'].length === 1);
    A.showImportPreview(JSON.stringify(backup), pv);
    document.getElementById('confirm-import').click();
    ok('Impor: pemulihan dari cadangan asli mengembalikan riwayat', st().attempts['U01-02'].length === 2 && st().attempts['U01-02'][0].result.score === 100);
    var stored = JSON.parse(localStorage.getItem(window.LAB_STORAGE_KEY));
    ok('Penyimpanan lokal berisi data hasil pemulihan', stored.attempts['U01-02'].length === 2);

    // Ujian akhir (mode tertahan)
    var exIds = D.caseOrder.filter(function (id) { return D.cases[id].group === 'exam'; });
    ok('Ujian: 12 kasus terdaftar', exIds.length === 12);
    nav('#/ujian');
    labelsOk('ujian');
    ok('Ujian: tombol kirim nonaktif sebelum lengkap', document.getElementById('submit-held').disabled === true);
    for (var ei = 0; ei < exIds.length; ei++) fillCase(exIds[ei], exIds[ei] === 'EX-04' ? { d3: 'k1' } : null);
    nav('#/kasus/EX-04');
    btn('Tandai untuk ditinjau ulang').click();
    noLeak('Ujian: halaman kasus EX-04 tanpa kunci sebelum dikirim', ['EX-04']);
    ok('Ujian: tidak ada tombol "lihat pembahasan" sebelum dikirim', text().indexOf('Kirim dan lihat pembahasan') < 0);
    nav('#/tinjau/EX-04'); await sleep(150);
    ok('Ujian: ulasan sebelum dikirim dialihkan ke lembar kasus', location.hash === '#/kasus/EX-04' || text().indexOf('Lembar penilaian') >= 0);
    nav('#/ujian');
    ok('Ujian: ringkasan menampilkan kasus yang ditandai', /Masih ditandai untuk ditinjau: EX-04/.test(text()));
    ok('Ujian: nilai belum tampil sebelum dikirim', text().indexOf('Hasil ujian') < 0);
    var esb = document.getElementById('submit-held');
    ok('Ujian: tombol kirim aktif setelah 12 kasus lengkap', esb && !esb.disabled);
    esb.click();
    var es = LAB.summarize(st(), exIds);
    ok('Ujian terkirim; EX-04 = 2/3, lainnya 100%', st().held.exam.submittedAt && Math.abs(st().attempts['EX-04'][0].result.score - 200 / 3) < 1e-9 && es.done === 12);
    ok('Nilai ujian = (11×100 + 66,7) / 12 = 97,2%', Math.abs(es.firstAvg - (1100 + 200 / 3) / 12) < 1e-9 && text().indexOf('97,2%') >= 0, es.firstAvg);
    nav('#/tinjau/EX-04');
    ok('Ulasan EX-04 terbuka setelah ujian dikirim dan menandai butir berbeda', text().indexOf('✗ Berbeda') >= 0 && text().indexOf('Kecocokan dengan acuan') >= 0);
    nav('#/buku');
    ok('Buku pegangan tidak memuat kasus ujian', exIds.every(function (id) { return text().indexOf(id + ' · ') < 0 && text().indexOf(D.cases[id].title) < 0; }), exIds.filter(function (id) { return text().indexOf(id + ' · ') >= 0 || text().indexOf(D.cases[id].title) >= 0; }).join(','));

    // Latihan unit lintas jenis untuk portofolio
    var pfIds = ['U02-04', 'U04-01', 'U03-01', 'U06-01', 'U09-01', 'U11-02'];
    for (var pi = 0; pi < pfIds.length; pi++) {
      fillCase(pfIds[pi]);
      btn('Kirim dan lihat pembahasan').click(); await sleep(150);
    }
    ok('Enam kasus unit lintas jenis terkirim', pfIds.every(function (id) { return (st().attempts[id] || []).length === 1; }));
    nav('#/portofolio');
    labelsOk('portofolio');
    function choose(slot, id) {
      var sel = document.getElementById('pf-' + slot);
      var opt = Array.prototype.filter.call(sel.options, function (o) { return o.value.indexOf(id + '#') === 0; })[0];
      if (!opt) throw new Error('opsi portofolio tidak ada: ' + slot + '/' + id);
      sel.value = opt.value; sel.dispatchEvent(new Event('change'));
    }
    choose('ab1', 'U02-04');
    choose('ab2', 'U02-04');
    ok('Portofolio: percobaan yang sama tidak bisa mengisi dua bagian', !st().portfolio.slots.ab2 && text().indexOf('sudah dipakai') >= 0);
    choose('ab2', 'U04-01'); choose('klaim', 'U03-01'); choose('revisi', 'U06-01'); choose('teknis', 'U09-01'); choose('selisih', 'U11-02');
    type('pf-en-ab1', 'I prefer A <script>x</script>');
    type('pf-note-ab1', 'Catatan perbaikan uji');
    var ph = A.portfolioHtml();
    ok('Portofolio: enam contoh terisi dari percobaan nyata', Object.keys(st().portfolio.slots).length === 6 && ph.indexOf('Belum dipilih') < 0);
    ok('Portofolio: label "Simulasi belajar mandiri" dan versi rubrik ada', ph.indexOf('Simulasi belajar mandiri') >= 0 && ph.indexOf(D.rubric.version) >= 0);
    ok('Portofolio: teks pengguna di-escape', ph.indexOf('&lt;script&gt;') >= 0 && ph.indexOf('<script>x') < 0);
    ok('Portofolio: laporan kelemahan memuat pola kesalahan', ph.indexOf('Kelemahan:') >= 0);
    ok('Portofolio: tombol ekspor tersedia', !!document.getElementById('pf-export'));
    A.flushSave();
    var st2 = JSON.parse(localStorage.getItem(window.LAB_STORAGE_KEY));
    ok('Portofolio tersimpan di penyimpanan lokal', st2.portfolio && st2.portfolio.slots.teknis && st2.portfolio.slots.teknis.id === 'U09-01');
  }

  async function phaseBlocked() {
    nav('#/');
    ok('Penyimpanan diblokir: peringatan sesi sementara tampil', document.getElementById('banner').innerText.indexOf('Perhatian') >= 0);
    fillCase('U01-01');
    btn('Kirim dan lihat pembahasan').click(); await sleep(150);
    ok('Penyimpanan diblokir: aplikasi tetap bisa dipakai di memori', (st().attempts['U01-01'] || []).length === 1);
  }

  function finish(err) {
    if (err) results.push({ name: 'GALAT TAK TERDUGA', ok: false, detail: err.message + '\n' + err.stack });
    var passN = results.filter(function (r) { return r.ok; }).length;
    var out = results.map(function (r) { return (r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.detail ? ' :: ' + r.detail : ''); }).join('\n');
    document.getElementById('ui-results').textContent = 'UI-RESULTS-BEGIN\n' + out + '\nSUMMARY ' + passN + '/' + results.length + '\nUI-RESULTS-END';
    document.title = 'UI TEST DONE';
  }

  setTimeout(function () {
    var p = phase === '1' ? phase1() : phase === '2' ? phase2() : phaseBlocked();
    p.then(function () { finish(); }, finish);
  }, 50);
})();
