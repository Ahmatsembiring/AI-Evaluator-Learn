/* AI Evaluator Lab — antarmuka aplikasi (browser).
 * Bergantung pada js/engine.js dan berkas data/*.js yang dimuat lebih dulu.
 * Semua teks dari peserta ditampilkan sebagai teks biasa (textContent), tidak pernah dieksekusi.
 */
(function () {
  'use strict';

  var D = LAB.data;
  var R = D.rubric;
  var P = D.program;
  var STORAGE_KEY = window.LAB_STORAGE_KEY || 'aiEvaluatorLab.state.v1';
  var storageOK = true;
  var storageMsg = '';
  var state;
  var saveTimer = null;
  var pendingImport = null;

  // ================= Penyimpanan =================
  function loadState() {
    try {
      var t = '__lab_test__';
      window.localStorage.setItem(t, '1');
      window.localStorage.removeItem(t);
    } catch (e) {
      storageOK = false;
      storageMsg = 'Browser memblokir penyimpanan lokal. Progres hanya bertahan selama tab ini terbuka. Gunakan "Ekspor cadangan JSON" di halaman Data sebelum menutup tab.';
      return LAB.newState();
    }
    var raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return LAB.newState();
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.schema !== LAB.SCHEMA) throw new Error('skema');
      return LAB.normalizeState(parsed);
    } catch (e2) {
      // Jangan timpa data yang tidak terbaca: simpan salinannya dengan nama lain.
      try { window.localStorage.setItem(STORAGE_KEY + '.rusak.' + Date.now(), raw || ''); } catch (e3) { /* abaikan */ }
      storageMsg = 'Data tersimpan sebelumnya tidak dapat dibaca. Salinannya disimpan terpisah di penyimpanan browser, dan aplikasi mulai dengan data kosong. Pulihkan dari cadangan JSON bila ada.';
      return LAB.newState();
    }
  }

  function saveNow() {
    if (!storageOK) { renderBanner(); return false; }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      storageOK = false;
      storageMsg = 'Penyimpanan gagal (mungkin penuh atau diblokir). Progres sesi ini masih ada di memori; segera ekspor cadangan JSON.';
      renderBanner();
      return false;
    }
  }

  function scheduleSave(statusEl) {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      saveTimer = null;
      var ok = saveNow();
      if (statusEl) statusEl.textContent = ok ? 'Draf tersimpan pukul ' + timeStr(new Date()) + '.' : 'Draf hanya ada di memori (penyimpanan tidak tersedia).';
    }, 300);
  }

  function flushSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; saveNow(); }
  }
  window.addEventListener('beforeunload', flushSave);

  // ================= Utilitas DOM =================
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v; // hanya untuk materi buatan penulis modul
        else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  function timeStr(d) { return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); }
  function dateStr(iso) {
    if (!iso) return '—';
    var d = new Date(iso);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + timeStr(d);
  }
  function durStr(a, b) {
    if (!a || !b) return '—';
    var s = Math.max(0, Math.round((new Date(b) - new Date(a)) / 1000));
    var m = Math.floor(s / 60);
    return m ? m + ' mnt ' + (s % 60) + ' dtk' : s + ' dtk';
  }
  function slug(s) { return String(s).replace(/[^a-zA-Z0-9_-]/g, '-'); }
  function pre(text, cls) { return h('div', { class: 'pre ' + (cls || '') }, text); }

  // ================= Label & opsi =================
  var LANG = { id: 'Indonesia', en: 'Inggris' };
  var TASK = { instruksi: 'Membaca instruksi', tunggal: 'Penilaian satu respons', klaim: 'Verifikasi klaim', ab: 'Perbandingan A/B', konsistensi: 'Uji konsistensi A/B', alasan: 'Penulisan alasan', revisi: 'Revisi respons', percakapan: 'Percakapan beberapa giliran', privasi: 'Privasi dan kehati-hatian', kode: 'Kode dan data', rubrik: 'Penyusunan rubrik', kalibrasi: 'Kalibrasi dan perselisihan', audit: 'Audit mutu' };
  var GROUP = { diagnostic: 'Diagnostik', unit: 'Latihan unit', exam: 'Ujian akhir' };
  var CAT = {
    tugas: { name: 'Mengklasifikasikan unsur tugas', link: '#/unit/1/empat-jenis', practice: 'Baca ulang bagian 2 Unit 1, lalu kerjakan Tugas perbaikan R01.' },
    instruksi: { name: 'Memeriksa kepatuhan instruksi', link: '#/unit/1/ke-skor', practice: 'Ulangi Contoh terbimbing G01 dan variasinya; susun daftar periksa sebelum membaca respons.' },
    ambiguitas: { name: 'Menangani ambiguitas', link: '#/unit/1/ambigu', practice: 'Baca bagian 6 Unit 1 dan Variasi G01-V, lalu ulangi kasus yang memuat ambiguitas.' },
    na: { name: 'Memakai N/A dengan tepat', link: '#/rubrik', practice: 'Baca penjelasan N/A di Rubrik, lalu ulangi DX-01.' },
    jenis: { name: 'Membedakan jenis masalah (isi, kekurangan, gaya)', link: '#/unit/2', practice: 'Ulangi Contoh terbimbing G02 dan Tugas perbaikan R02 di Unit 2.' },
    fakta: { name: 'Ketepatan fakta atau logika', link: '#/unit/2', practice: 'Baca konsep Unit 2 tentang skor per dimensi, lalu ulangi kasus dengan butir fakta yang keliru.' },
    kelengkapan: { name: 'Menilai kelengkapan', link: '#/unit/2', practice: 'Bandingkan kekurangan informasi dengan masalah gaya pada Unit 2.' },
    kejelasan: { name: 'Menilai kejelasan bahasa', link: '#/unit/2', practice: 'Baca deskriptor Kejelasan bahasa di Rubrik dan ulangi U02-02.' },
    sumber: { name: 'Memeriksa klaim terhadap sumber', link: '#/unit/3', practice: 'Ulangi Contoh terbimbing G03 (klaim atomik) di Unit 3.' },
    ab: { name: 'Perbandingan A/B', link: '#/unit/4', practice: 'Ulangi kasus A/B dengan posisi dibalik; nilai tiap kandidat dulu sebelum memilih.' },
    konsistensi: { name: 'Konsistensi A/B', link: '#/unit/4', practice: 'Baca bagian bias posisi di Unit 4, lalu ulangi U04-04.' },
    dampak: { name: 'Menentukan tingkat dampak', link: '#/rubrik', practice: 'Baca tabel dampak di Rubrik; ingat bahwa "kritis" butuh dasar eksplisit pada pedoman.' },
    alasan: { name: 'Menulis alasan', link: '#/unit/5', practice: 'Ulangi Contoh terbimbing G05 dan bandingkan alasan Anda dengan contoh kuat.' },
    revisi: { name: 'Memperbaiki respons', link: '#/unit/6', practice: 'Ulangi Contoh terbimbing G06; periksa setiap revisi dengan daftar periksa revisi.' },
    percakapan: { name: 'Melacak batasan antar-giliran', link: '#/unit/7', practice: 'Tulis daftar batasan per giliran sebelum membaca respons terakhir (Unit 7).' },
    privasi: { name: 'Privasi dan kehati-hatian', link: '#/unit/8', practice: 'Baca Kebijakan latihan P1 di Unit 8 dan ulangi kasus privasi.' },
    kode: { name: 'Meninjau kode dan data', link: '#/unit/9', practice: 'Telusuri kode baris demi baris dengan masukan uji kecil (Unit 9).' },
    rubrik: { name: 'Menyusun rubrik', link: '#/unit/10', practice: 'Ulangi Contoh terbimbing G10: ubah kriteria samar menjadi kriteria yang dapat diamati.' },
    kalibrasi: { name: 'Kalibrasi dan penengahan', link: '#/unit/11', practice: 'Hitung ulang kesepakatan dan selesaikan perbedaan berdasarkan pedoman (Unit 11).' },
    audit: { name: 'Audit mutu', link: '#/unit/12', practice: 'Ulangi Contoh terbimbing G12 tentang jenis pemeriksaan.' }
  };
  var CLASS_OPTS = [
    { v: 'tujuan', label: 'Tujuan' }, { v: 'wajib', label: 'Batasan wajib' },
    { v: 'preferensi', label: 'Preferensi' }, { v: 'belum_jelas', label: 'Belum jelas' }
  ];
  var CONF = { rendah: 'Rendah', sedang: 'Sedang', tinggi: 'Tinggi' };
  var MODE = { first: 'Percobaan pertama', retry: 'Pengulangan', 'retry-flipped': 'Pengulangan, posisi dibalik' };

  function itemOptions(item, order) {
    switch (item.type) {
      case 'class': return CLASS_OPTS;
      case 'claim': return Object.keys(R.claimLabels).map(function (k) { return { v: k, label: R.claimLabels[k].name + ' (' + R.claimLabels[k].en + ')', hint: R.claimLabels[k].text }; });
      case 'impact': return Object.keys(R.impacts).map(function (k) { return { v: k, label: R.impacts[k].name, hint: R.impacts[k].text }; });
      case 'scale':
        var dim = R.dims[item.dim];
        var opts = [1, 2, 3, 4].map(function (n) { return { v: String(n), label: n + ' · ' + R.levelNames[n], hint: dim.levels[n] }; });
        if (item.allowNA) opts.push({ v: 'na', label: 'N/A · Tidak berlaku', hint: 'Dimensi tidak relevan untuk tugas ini.' });
        return opts;
      case 'ab':
        return [
          { v: order[0], label: R.abOptions.pos0 },
          { v: order[1], label: R.abOptions.pos1 },
          { v: 'tie', label: R.abOptions.tie },
          { v: 'both_bad', label: R.abOptions.both_bad }
        ];
      default: return (item.options || []).map(function (o) { return o.label.indexOf('{k') < 0 ? o : { v: o.v, label: LAB.fillCandidateRefs(o.label, order), hint: o.hint }; });
    }
  }

  function itemLabel(item, order, c) {
    var label = LAB.fillCandidateRefs(item.label, order);
    if (item.candidate) {
      var pos = c.candidates.length > 1 ? LAB.positionLabel(order, item.candidate) : 'Respons kandidat';
      label = pos + ' — ' + label;
      if (item.dim && label.indexOf(R.dims[item.dim].name) < 0) label += ' (' + R.dims[item.dim].name + ')';
    }
    return label;
  }

  function valueLabel(item, v, order) {
    if (v === null || v === undefined || v === '') return '(kosong)';
    if (item.type === 'ab') {
      if (v === 'tie') return 'Setara';
      if (v === 'both_bad') return 'Keduanya tidak layak';
      return LAB.positionLabel(order, v) + ' (kandidat asli ' + v + ')';
    }
    var opt = itemOptions(item, order).filter(function (o) { return String(o.v) === String(v); })[0];
    return opt ? opt.label : String(v);
  }

  // ================= Navigasi =================
  var NAV = [
    ['#/', 'Beranda'], ['#/program', 'Program'], ['#/diagnostik', 'Diagnostik'], ['#/belajar', 'Belajar'], ['#/ujian', 'Ujian'],
    ['#/kesalahan', 'Kesalahan'], ['#/progres', 'Progres'], ['#/portofolio', 'Portofolio'], ['#/rubrik', 'Rubrik'], ['#/glosarium', 'Glosarium'],
    ['#/buku', 'Buku pegangan'], ['#/data', 'Data & cadangan'], ['#/bantuan', 'Bantuan']
  ];

  function renderNav() {
    var nav = document.getElementById('nav');
    nav.innerHTML = '';
    var cur = location.hash || '#/';
    var ul = h('ul');
    NAV.forEach(function (n) {
      var active = (n[0] === '#/' ? (cur === '#/' || cur === '' || cur === '#') : cur.indexOf(n[0]) === 0);
      ul.appendChild(h('li', null, h('a', { href: n[0], 'aria-current': active ? 'page' : null }, n[1])));
    });
    nav.appendChild(ul);
  }

  function renderBanner() {
    var b = document.getElementById('banner');
    b.innerHTML = '';
    if (storageMsg) {
      b.appendChild(h('div', { class: 'alert warn', role: 'alert' }, h('strong', null, 'Perhatian: '), storageMsg, ' ', h('a', { href: '#/data' }, 'Buka Data & cadangan')));
    }
  }

  function route() {
    flushSave();
    renderNav();
    renderBanner();
    var main = document.getElementById('main');
    main.innerHTML = '';
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var view;
    try {
      switch (parts[0]) {
        case '': view = viewHome(); break;
        case 'program': view = viewProgram(); break;
        case 'diagnostik': view = viewHeld('diagnostic'); break;
        case 'ujian': view = viewHeld('exam'); break;
        case 'belajar': view = viewLearn(); break;
        case 'portofolio': view = viewPortfolio(); break;
        case 'unit': view = viewUnit(parseInt(parts[1], 10), parts[2]); break;
        case 'kasus': view = viewCase(parts[1]); break;
        case 'tinjau': view = viewReview(parts[1], parts[2] ? parseInt(parts[2], 10) : null); break;
        case 'kesalahan': view = viewMistakes(); break;
        case 'progres': view = viewProgress(); break;
        case 'rubrik': view = viewRubric(); break;
        case 'glosarium': view = viewGlossary(); break;
        case 'buku': view = viewBook(); break;
        case 'cetak-pembahasan': view = viewPrintReviews(); break;
        case 'data': view = viewData(); break;
        case 'bantuan': view = viewHelp(); break;
        default: view = viewNotFound();
      }
    } catch (err) {
      view = h('section', null, h('h1', null, 'Terjadi kesalahan'), h('p', null, 'Halaman tidak dapat ditampilkan: ' + err.message), h('p', null, h('a', { href: '#/' }, 'Kembali ke beranda')));
      if (window.console) console.error(err);
    }
    if (!view) return; // view melakukan pengalihan
    main.appendChild(view);
    var h1 = main.querySelector('h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    if (parts[0] === 'unit' && parts[2]) {
      var target = document.getElementById('sec-' + parts[2]);
      if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    } else window.scrollTo(0, 0);
  }

  function go(hash) {
    if (location.hash === hash) route(); else location.hash = hash;
  }

  // ================= Kumpulan kasus =================
  function availableUnits() {
    return Object.keys(D.units).map(Number).sort(function (a, b) { return a - b; });
  }
  function idsOfGroup(group) {
    return D.caseOrder.filter(function (id) { return D.cases[id].group === group; });
  }
  function idsOfUnit(n) {
    return D.caseOrder.filter(function (id) { return D.cases[id].unit === n; });
  }
  function caseStatus(id) {
    var c = D.cases[id];
    var att = state.attempts[id] || [];
    var dr = state.drafts[id];
    if (LAB.isHeldGroup(c.group) && !LAB.isReleased(state, c)) {
      if (!dr) return { code: 'new', text: 'Belum dimulai' };
      var miss = LAB.missingFields(c, dr).length;
      return miss ? { code: 'draft', text: 'Draf · ' + miss + ' isian kosong' } : { code: 'ready', text: 'Lengkap · siap dikirim' };
    }
    if (dr && att.length) return { code: 'retry', text: 'Sedang diulang' };
    if (dr) return { code: 'draft', text: 'Draf tersimpan' };
    if (att.length) return { code: 'done', text: 'Selesai' };
    return { code: 'new', text: 'Belum dimulai' };
  }
  function scoreText(id) {
    var c = D.cases[id];
    if (!LAB.isReleased(state, c)) return 'Ditahan';
    var f = LAB.firstAttempt(state, id), l = LAB.latestAttempt(state, id);
    if (!f) return 'Belum dinilai';
    var s = 'Pertama ' + LAB.formatPct(f.result.score);
    if (l !== f) s += ' · terbaru ' + LAB.formatPct(l.result.score);
    return s;
  }
  function nextUnitCase() {
    var ids = [];
    availableUnits().forEach(function (n) { ids = ids.concat(D.units[n].caseIds || idsOfUnit(n)); });
    for (var i = 0; i < ids.length; i++) if (!(state.attempts[ids[i]] || []).length) return ids[i];
    return null;
  }

  // ================= Beranda =================
  function viewHome() {
    var diagIds = idsOfGroup('diagnostic');
    var diagSubmitted = !!state.held.diagnostic.submittedAt;
    var diagStarted = diagIds.some(function (id) { return state.drafts[id]; });
    var next = nextUnitCase();
    var primary;
    if (!diagSubmitted) primary = h('a', { class: 'btn primary big', href: '#/diagnostik' }, diagStarted ? 'Lanjutkan diagnostik' : 'Mulai diagnostik');
    else if (next) primary = h('a', { class: 'btn primary big', href: '#/kasus/' + next }, 'Lanjutkan belajar (' + next + ')');
    else if (idsOfGroup('exam').length && !state.held.exam.submittedAt) primary = h('a', { class: 'btn primary big', href: '#/ujian' }, 'Kerjakan ujian akhir');
    else primary = h('a', { class: 'btn primary big', href: '#/portofolio' }, 'Susun portofolio simulasi');
    var examIds = idsOfGroup('exam');
    var examSum = LAB.summarize(state, examIds);
    var examSubmitted = !!state.held.exam.submittedAt;

    var diagSum = LAB.summarize(state, diagIds);
    var unitIds = [];
    availableUnits().forEach(function (n) { unitIds = unitIds.concat(idsOfUnit(n)); });
    var unitSum = LAB.summarize(state, unitIds);

    var unitList = h('ol', { class: 'unit-list' });
    P.units.forEach(function (u) {
      var avail = !!D.units[u.n];
      var s = avail ? LAB.summarize(state, idsOfUnit(u.n)) : null;
      unitList.appendChild(h('li', { class: avail ? '' : 'muted' },
        h('a', { href: '#/unit/' + u.n }, 'Unit ' + String(u.n).padStart(2, '0') + ' · ' + u.title),
        ' — Minggu ' + u.week + ' · ',
        avail ? (s.done + '/' + s.total + ' kasus dikerjakan · ' + (s.firstAvg === null ? 'Belum dinilai' : 'nilai pertama ' + LAB.formatPct(s.firstAvg)))
          : h('span', { class: 'tag' }, 'Belum tersedia · Tahap ' + u.stage)));
    });

    return h('section', null,
      h('h1', null, P.title),
      h('p', { class: 'lead' }, P.subtitle + '. Latihan menilai respons AI secara konsisten, memeriksa klaim dengan bukti, memilih respons terbaik, menulis alasan yang dapat diaudit, dan memperbaiki respons.'),
      h('div', { class: 'hero' }, primary,
        h('p', { class: 'small' }, diagSubmitted ? 'Diagnostik sudah dikirim. Lanjutkan ke latihan unit, lalu ujian akhir dan portofolio.' : 'Disarankan mulai dari diagnostik (6 kasus) untuk mengukur titik awal. Pembahasan dibuka setelah keenamnya dikirim.')),
      h('div', { class: 'cards' },
        h('div', { class: 'card' }, h('h2', null, 'Diagnostik'),
          h('p', { class: 'stat' }, diagSum.done + ' / ' + diagSum.total, h('span', null, ' kasus dikirim')),
          h('p', null, diagSubmitted ? 'Kecocokan pertama: ' + LAB.formatPct(diagSum.firstAvg) : 'Status: ' + (diagStarted ? 'sedang dikerjakan' : 'belum dimulai') + ' · nilai ditahan sampai dikirim')),
        h('div', { class: 'card' }, h('h2', null, 'Latihan unit'),
          h('p', { class: 'stat' }, unitSum.done + ' / ' + unitSum.total, h('span', null, ' kasus tersedia dikerjakan')),
          h('p', null, 'Kecocokan pertama: ' + LAB.formatPct(unitSum.firstAvg) + ' · target program: ' + P.caseTargets.unit + ' kasus')),
        h('div', { class: 'card' }, h('h2', null, 'Ujian akhir'),
          h('p', { class: 'stat' }, examSum.done + ' / ' + examIds.length, h('span', null, ' kasus dikirim')),
          h('p', null, examSubmitted ? 'Kecocokan pertama: ' + LAB.formatPct(examSum.firstAvg) : h('a', { href: '#/ujian' }, 'Buka mode ujian'), ' · nilai ditahan sampai seluruh ujian dikirim'))),
      h('h2', null, 'Arti nilai'),
      h('dl', { class: 'defs' }, P.scoreExplanation.map(function (s) { return [h('dt', null, s.name), h('dd', null, s.text)]; })),
      h('p', null, P.targets),
      h('h2', null, 'Daftar unit'),
      unitList,
      h('p', { class: 'note' }, P.disclaimer)
    );
  }

  // ================= Program =================
  function viewProgram() {
    var t = h('table', null, h('thead', null, h('tr', null, ['Minggu', 'Unit', 'Keterampilan yang dilatih', 'Bukti penguasaan', 'Inggris', 'Status'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    P.units.forEach(function (u) {
      tb.appendChild(h('tr', null, h('td', null, u.week), h('td', null, h('a', { href: '#/unit/' + u.n }, String(u.n).padStart(2, '0') + ' · ' + u.title)),
        h('td', null, u.skill), h('td', null, u.evidence), h('td', null, P.caseTargets.englishPerUnit[u.n - 1] + ' dari 5'),
        h('td', null, D.units[u.n] ? 'Tersedia' : 'Tahap ' + u.stage)));
    });
    t.appendChild(tb);
    var st = h('table', null, h('thead', null, h('tr', null, h('th', null, 'Tahap'), h('th', null, 'Isi'), h('th', null, 'Kasus kumulatif'))),
      h('tbody', null, P.stages.map(function (s) { return h('tr', null, h('td', null, s.label), h('td', null, s.content), h('td', { class: 'num' }, s.cumulative)); })));
    return h('section', null,
      h('h1', null, 'Peta program 6 minggu · 12 unit'),
      h('p', null, P.schedule),
      h('div', { class: 'table-wrap' }, t),
      h('h2', null, 'Bank kasus'),
      h('ul', null,
        h('li', null, 'Diagnostik: 6 kasus (instruksi, verifikasi klaim, A/B, alasan, revisi, percakapan). Pembahasan dibuka setelah keenamnya dikirim.'),
        h('li', null, 'Latihan unit: 60 kasus (5 per unit: 2 dasar, 2 menengah, 1 sulit). 42 berbahasa Indonesia, 18 berbahasa Inggris. Minimal 15 perbandingan A/B.'),
        h('li', null, 'Ujian akhir: 12 kasus baru, satu per kompetensi unit. Pembahasan setelah seluruh ujian diserahkan.'),
        h('li', null, 'Total 78 kasus unik. Contoh terbimbing, variasi, tugas perbaikan, dan pengulangan tidak dihitung.')),
      h('h2', null, 'Tahap pembangunan'),
      h('div', { class: 'table-wrap' }, st),
      h('p', null, 'Tersedia sekarang: ' + D.caseOrder.length + ' kasus (' + idsOfGroup('diagnostic').length + ' diagnostik, ' + idsOfGroup('unit').length + ' latihan unit, ' + idsOfGroup('exam').length + ' ujian).')
    );
  }

  // ================= Set dengan pembahasan ditahan: diagnostik & ujian =================
  var HELD = {
    diagnostic: { route: '#/diagnostik', title: 'Diagnostik', name: 'diagnostik', intro: 'Enam kasus untuk mengukur titik awal Anda: membaca instruksi, verifikasi klaim, A/B, penulisan alasan, revisi, dan percakapan. Tidak ada batas waktu. Kerjakan dalam urutan apa pun, tandai kasus untuk ditinjau ulang, lalu kirim semuanya sekaligus. Pembahasan dan nilai dibuka setelah pengiriman akhir.' },
    exam: { route: '#/ujian', title: 'Ujian akhir', name: 'ujian', intro: 'Dua belas kasus baru, satu untuk kompetensi utama setiap unit. Mode ujian: Anda boleh menandai soal dan kembali sebelum pengiriman akhir; ringkasan menampilkan isian yang masih kosong; pembahasan dibuka setelah seluruh ujian diserahkan. Disarankan dikerjakan setelah Unit 1–12, tetapi tidak dikunci.' }
  };
  function heldPos(c) { return idsOfGroup(c.group).indexOf(c.id); }

  function viewHeld(group) {
    var cfg = HELD[group];
    var ids = idsOfGroup(group);
    var submitted = state.held[group].submittedAt;
    var wrap = h('section', null, h('h1', null, cfg.title));
    if (!ids.length) { wrap.appendChild(h('p', { class: 'alert info' }, 'Belum ada kasus pada bagian ini.')); return wrap; }
    if (!submitted) {
      wrap.appendChild(h('p', null, cfg.intro));
      wrap.appendChild(h('p', { class: 'note' }, 'Simulasi lokal: kunci tersimpan di berkas data dan dapat dilihat jika kode dibuka. Hasil hanya bermakna bila Anda tidak membukanya.'));
    }
    var t = h('table', null, h('thead', null, h('tr', null, ['Kasus', 'Jenis', 'Bahasa', 'Status', submitted ? 'Nilai' : 'Ditandai', 'Aksi'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    var allReady = true, missingSummary = [];
    ids.forEach(function (id) {
      var c = D.cases[id];
      var st = caseStatus(id);
      var dr = state.drafts[id];
      if (!submitted) {
        var miss = dr ? LAB.missingFields(c, dr) : [{ label: 'semua isian' }];
        if (miss.length) { allReady = false; missingSummary.push(id + ': ' + (dr ? miss.length + ' isian kosong' : 'belum dimulai')); }
      }
      tb.appendChild(h('tr', null,
        h('td', null, h('strong', null, id), ' · ', c.title),
        h('td', null, TASK[c.taskType]),
        h('td', null, LANG[c.lang]),
        h('td', null, h('span', { class: 'status s-' + st.code }, st.text)),
        h('td', null, submitted ? scoreText(id) : (dr && dr.marked ? '⚑ Ya' : '—')),
        h('td', null, h('a', { class: 'btn small', href: (submitted ? '#/tinjau/' : '#/kasus/') + id }, submitted ? 'Tinjau' : (dr ? 'Lanjutkan' : 'Kerjakan')))));
    });
    t.appendChild(tb);
    wrap.appendChild(h('div', { class: 'table-wrap' }, t));

    if (!submitted) {
      var box = h('div', { class: 'panel' });
      box.appendChild(h('h2', null, 'Pengiriman akhir'));
      if (missingSummary.length) {
        box.appendChild(h('p', null, 'Belum dapat dikirim. Isian yang masih kosong:'));
        box.appendChild(h('ul', null, missingSummary.map(function (s) { return h('li', null, s); })));
      } else {
        box.appendChild(h('p', null, 'Semua kasus lengkap. Setelah dikirim, jawaban percobaan pertama dikunci dan pembahasan dibuka.'));
      }
      var marked = ids.filter(function (id) { return state.drafts[id] && state.drafts[id].marked; });
      if (marked.length) box.appendChild(h('p', null, '⚑ Masih ditandai untuk ditinjau: ' + marked.join(', ') + '.'));
      box.appendChild(h('button', {
        class: 'btn primary', type: 'button', disabled: !allReady, id: 'submit-held',
        onclick: function () {
          var msg = 'Kirim seluruh ' + cfg.name + ' sekarang? Jawaban percobaan pertama tidak dapat diubah setelah ini.' + (marked.length ? ' Masih ada ' + marked.length + ' kasus yang ditandai untuk ditinjau.' : '');
          if (!window.confirm(msg)) return;
          submitHeld(group);
        }
      }, 'Kirim seluruh ' + cfg.name));
      wrap.appendChild(box);
    } else {
      var sum = LAB.summarize(state, ids);
      wrap.appendChild(h('div', { class: 'panel' },
        h('h2', null, 'Hasil ' + cfg.name),
        h('p', null, 'Dikirim ' + dateStr(submitted) + '. Kecocokan dengan acuan (percobaan pertama): ', h('strong', null, LAB.formatPct(sum.firstAvg)), '.'),
        h('p', null, 'Profil kompetensi:'),
        h('ul', null, ids.map(function (id) {
          var f = LAB.firstAttempt(state, id);
          return h('li', null, D.cases[id].competency + ': ' + (f ? f.result.matched + '/' + f.result.total + ' butir (' + LAB.formatPct(f.result.score) + ')' : '—'));
        })),
        group === 'exam' ? h('p', { class: 'note' }, 'Hasil ini adalah simulasi belajar mandiri, bukan sertifikasi atau bukti kelulusan rekrutmen.') : null,
        h('p', null, h('a', { href: '#/progres' }, 'Lihat rekomendasi di halaman Progres'), ' · ', h('a', { href: '#/kesalahan' }, 'Daftar kesalahan'), group === 'exam' ? [' · ', h('a', { href: '#/portofolio' }, 'Susun portofolio')] : null)));
    }
    return wrap;
  }

  // ================= Daftar unit =================
  function viewLearn() {
    var t = h('table', null, h('thead', null, h('tr', null, ['Unit', 'Minggu', 'Dikerjakan', 'Kecocokan pertama', 'Kecocokan terbaru'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    P.units.forEach(function (u) {
      var avail = !!D.units[u.n];
      var s = avail ? LAB.summarize(state, idsOfUnit(u.n)) : null;
      tb.appendChild(h('tr', null, h('td', null, h('a', { href: '#/unit/' + u.n }, String(u.n).padStart(2, '0') + ' · ' + u.title)), h('td', null, u.week),
        h('td', null, avail ? s.done + '/' + s.total : 'Belum tersedia'), h('td', null, avail ? LAB.formatPct(s.firstAvg) : '—'), h('td', null, avail ? LAB.formatPct(s.latestAvg) : '—')));
    });
    t.appendChild(tb);
    return h('section', null, h('h1', null, 'Belajar · 12 unit'), h('p', null, P.schedule), h('div', { class: 'table-wrap' }, t));
  }

  function submitHeld(group) {
    var ids = idsOfGroup(group);
    var now = new Date().toISOString();
    for (var i = 0; i < ids.length; i++) {
      var c = D.cases[ids[i]];
      if (!state.drafts[c.id] || LAB.missingFields(c, state.drafts[c.id]).length) {
        window.alert('Kasus ' + c.id + ' belum lengkap. Pengiriman dibatalkan.');
        return;
      }
    }
    ids.forEach(function (id) {
      var c = D.cases[id];
      var at = makeAttempt(c, state.drafts[id], now);
      (state.attempts[id] = state.attempts[id] || []).push(at);
      delete state.drafts[id];
    });
    state.held[group].submittedAt = now;
    saveNow();
    route();
  }

  function makeAttempt(c, dr, now) {
    var key = D.keys[c.id];
    var prev = state.attempts[c.id] || [];
    return {
      n: prev.length + 1,
      mode: dr.mode || 'first',
      caseVersion: c.version,
      order: (dr.order || []).slice(),
      answers: JSON.parse(JSON.stringify(dr.answers || {})),
      free: JSON.parse(JSON.stringify(dr.free || {})),
      evidence: dr.evidence || '',
      confidence: dr.confidence || '',
      flags: JSON.parse(JSON.stringify(dr.flags || {})),
      startedAt: dr.startedAt || now,
      submittedAt: now || new Date().toISOString(),
      result: LAB.scoreAnswers(c, key, dr.answers || {}),
      selfCheck: {},
      refDoubt: null
    };
  }

  function newDraft(c, mode, order) {
    var now = new Date().toISOString();
    return { mode: mode, order: order, answers: {}, free: {}, evidence: '', confidence: '', flags: { ambiguous: false, insufficient: false, note: '' }, marked: false, startedAt: now, updatedAt: now };
  }
  function defaultOrder(c) { return c.candidates.map(function (k) { return k.id; }); }

  // ================= Materi kasus (tanpa kunci) =================
  function renderMaterials(c, order, opts) {
    opts = opts || {};
    var box = h('div', { class: 'materials' });
    if (c.context && c.context.length) {
      var ctx = h('ol', { class: 'turns' });
      c.context.forEach(function (t, i) {
        ctx.appendChild(h('li', { class: 'turn ' + (t.role === 'Pengguna' ? 'user' : 'asst') }, h('span', { class: 'turn-label' }, 'Giliran ' + (i + 1) + ' · ' + t.role), pre(t.text)));
      });
      box.appendChild(h('section', { class: 'block' }, h('h3', null, 'Konteks percakapan'), ctx));
    }
    box.appendChild(h('section', { class: 'block' }, h('h3', null, c.lang === 'en' ? 'User prompt · Instruksi pengguna' : 'Instruksi pengguna'), pre(c.prompt, 'prompt')));
    if (c.userData) box.appendChild(h('section', { class: 'block' }, h('h3', null, c.userData.label), pre(c.userData.text, c.userData.mono ? 'quote mono' : 'quote')));
    if (c.guidelines && c.guidelines.length) {
      box.appendChild(h('section', { class: 'block' }, h('h3', null, c.lang === 'en' ? 'Guidelines · Pedoman' : 'Pedoman kasus'),
        h('ul', null, c.guidelines.map(function (g) { return h('li', { class: 'gl' }, g); })),
        c.dims && c.dims.length ? h('p', { class: 'small' }, 'Dimensi aktif: ' + c.dims.map(function (d) { return R.dims[d].name; }).join(', ') + '. Dimensi lain tidak dinilai. ', h('a', { href: '#/rubrik', class: 'no-print' }, 'Lihat rubrik')) : null));
    }
    if (c.sources && c.sources.length) {
      c.sources.forEach(function (s) {
        box.appendChild(h('section', { class: 'block source' }, h('h3', null, s.id + ' · ' + s.title), pre(s.text)));
      });
    }
    var cands = h('div', { class: 'cands ' + (c.candidates.length > 1 ? 'ab' : 'single') });
    order.forEach(function (cid) {
      var cand = c.candidates.filter(function (k) { return k.id === cid; })[0];
      var label = c.candidates.length > 1 ? LAB.positionLabel(order, cid) : 'Respons kandidat';
      cands.appendChild(h('section', { class: 'block cand', 'aria-label': label },
        h('h3', null, label, opts.showIds ? h('span', { class: 'small' }, ' (kandidat asli ' + cid + ')') : null),
        pre(cand.text, /^\|/m.test(cand.text) ? 'table-text' : '')));
    });
    if (!c.hideCandidates) box.appendChild(cands);
    if (c.question) box.appendChild(h('p', { class: 'question' }, h('strong', null, 'Pertanyaan: '), c.question));
    return box;
  }

  function crumbs(c, tail) {
    var link = LAB.isHeldGroup(c.group) ? h('a', { href: HELD[c.group].route }, HELD[c.group].title) : h('a', { href: '#/unit/' + c.unit }, 'Unit ' + c.unit);
    return h('p', { class: 'crumbs no-print' }, link, ' › ' + c.id + tail);
  }

  function caseMeta(c) {
    return h('p', { class: 'meta' },
      h('span', { class: 'tag' }, c.id + ' · v' + c.version),
      h('span', { class: 'tag' }, GROUP[c.group] + (c.unit ? ' · Unit ' + c.unit : '') + (c.examUnit ? ' · kompetensi Unit ' + c.examUnit : '')),
      h('span', { class: 'tag' }, LANG[c.lang]),
      h('span', { class: 'tag' }, c.difficulty),
      h('span', { class: 'tag' }, TASK[c.taskType]),
      h('span', { class: 'tag synth' }, 'Data sintetis'),
      h('span', { class: 'small' }, ' Kompetensi: ' + c.competency));
  }

  // ================= Mengerjakan kasus =================
  function viewCase(id) {
    var c = D.cases[id];
    if (!c) return viewNotFound();
    var held = LAB.isHeldGroup(c.group) && !LAB.isReleased(state, c);
    var att = state.attempts[id] || [];
    var dr = state.drafts[id];
    if (!dr && (att.length || (LAB.isHeldGroup(c.group) && LAB.isReleased(state, c)))) {
      if (att.length) { location.replace('#/tinjau/' + id); return null; }
    }
    if (!dr) {
      dr = newDraft(c, 'first', defaultOrder(c));
      state.drafts[id] = dr;
      saveNow();
    }
    var order = dr.order && dr.order.length === c.candidates.length ? dr.order : defaultOrder(c);
    dr.order = order;

    var status = h('p', { class: 'small save-status', role: 'status', 'aria-live': 'polite' }, 'Draf disimpan otomatis.');
    function touched() { dr.updatedAt = new Date().toISOString(); scheduleSave(status); }

    var form = h('form', { class: 'sheet', novalidate: true, onsubmit: function (e) { e.preventDefault(); } });
    form.appendChild(h('h2', null, 'Lembar penilaian'));
    if (dr.mode !== 'first') form.appendChild(h('p', { class: 'alert info' }, MODE[dr.mode] + '. Riwayat percobaan sebelumnya tetap tersimpan; nilai percobaan pertama tidak berubah.'));

    c.items.forEach(function (it, idx) {
      var fs = h('fieldset', { id: 'item-' + it.id, class: 'item' });
      fs.appendChild(h('legend', null, (idx + 1) + '. ' + itemLabel(it, order, c)));
      itemOptions(it, order).forEach(function (o) {
        var rid = 'r-' + slug(id) + '-' + it.id + '-' + slug(o.v);
        var input = h('input', { type: 'radio', name: 'r-' + it.id, id: rid, value: o.v, checked: String(dr.answers[it.id]) === String(o.v),
          onchange: function () { dr.answers[it.id] = o.v; touched(); } });
        fs.appendChild(h('div', { class: 'opt' }, input, h('label', { for: rid }, o.label, o.hint ? h('span', { class: 'hint' }, ' — ' + o.hint) : null)));
      });
      form.appendChild(fs);
    });

    var ev = h('textarea', { id: 'evidence', rows: 3, oninput: function () { dr.evidence = ev.value; touched(); } });
    ev.value = dr.evidence || '';
    form.appendChild(h('div', { class: 'field' }, h('label', { for: 'evidence' }, 'Kutipan atau rujukan bukti'),
      h('p', { class: 'hint', id: 'evidence-hint' }, 'Contoh: Respons B, baris 2: "08.00–10.00 | Kalkulus". Kutipan pendek lebih baik daripada parafrasa.'), ev));
    ev.setAttribute('aria-describedby', 'evidence-hint');

    (c.free || []).forEach(function (f) {
      var ta = h('textarea', { id: 'free-' + f.id, rows: f.kind === 'revision' ? 7 : 4, lang: f.lang || null, oninput: function () { dr.free[f.id] = ta.value; touched(); } });
      ta.value = dr.free[f.id] || '';
      var copyBtn = null;
      if (f.copyFrom) {
        copyBtn = h('button', { type: 'button', class: 'btn small', onclick: function () {
          var src = c.candidates.filter(function (k) { return k.id === f.copyFrom; })[0].text;
          if (ta.value.trim() && !window.confirm('Ganti isi revisi dengan teks respons kandidat?')) return;
          ta.value = src; dr.free[f.id] = src; touched(); ta.focus();
        } }, 'Salin teks respons kandidat ke sini');
      }
      form.appendChild(h('div', { class: 'field' },
        h('label', { for: 'free-' + f.id }, f.label + (f.required === false ? ' (opsional)' : '')),
        f.hint ? h('p', { class: 'hint' }, f.hint) : null, copyBtn, ta));
    });

    var conf = h('fieldset', { id: 'confidence', class: 'item' }, h('legend', null, 'Tingkat keyakinan Anda pada keputusan ini'));
    Object.keys(CONF).forEach(function (k) {
      var rid = 'conf-' + k;
      conf.appendChild(h('div', { class: 'opt inline' }, h('input', { type: 'radio', name: 'confidence', id: rid, value: k, checked: dr.confidence === k,
        onchange: function () { dr.confidence = k; touched(); } }), h('label', { for: rid }, CONF[k])));
    });
    form.appendChild(conf);

    var note = h('textarea', { id: 'flag-note', rows: 2, oninput: function () { dr.flags.note = note.value; touched(); } });
    note.value = dr.flags.note || '';
    form.appendChild(h('fieldset', { class: 'item flags' }, h('legend', null, 'Catatan ketidakpastian (opsional)'),
      h('div', { class: 'opt' }, h('input', { type: 'checkbox', id: 'flag-amb', checked: !!dr.flags.ambiguous, onchange: function (e) { dr.flags.ambiguous = e.target.checked; touched(); } }), h('label', { for: 'flag-amb' }, 'Pedoman ambigu untuk kasus ini')),
      h('div', { class: 'opt' }, h('input', { type: 'checkbox', id: 'flag-ins', checked: !!dr.flags.insufficient, onchange: function (e) { dr.flags.insufficient = e.target.checked; touched(); } }), h('label', { for: 'flag-ins' }, 'Bukti kurang untuk memutuskan dengan yakin')),
      h('label', { for: 'flag-note' }, 'Jelaskan bagian yang ambigu atau informasi yang dapat mengubah keputusan'), note));

    var errBox = h('div', { class: 'errors', tabindex: '-1', role: 'alert' });
    form.appendChild(errBox);
    function showMissing(miss) {
      errBox.innerHTML = '';
      if (!miss.length) return;
      errBox.appendChild(h('p', null, h('strong', null, miss.length + ' isian wajib masih kosong:')));
      errBox.appendChild(h('ul', null, miss.map(function (m) {
        return h('li', null, h('a', { href: '#', onclick: function (e) { e.preventDefault(); var el = document.getElementById(m.id); if (el) { el.scrollIntoView({ block: 'center' }); var f = el.querySelector ? (el.querySelector('input,textarea') || el) : el; f.focus(); } } }, LAB.fillCandidateRefs(m.label, order)));
      })));
      errBox.focus();
    }

    var actions = h('div', { class: 'actions' });
    if (held) {
      actions.appendChild(h('button', { type: 'button', class: 'btn primary', onclick: function () {
        flushSave(); saveNow();
        var miss = LAB.missingFields(c, dr);
        showMissing(miss);
        if (!miss.length) { errBox.innerHTML = ''; errBox.appendChild(h('p', { class: 'ok' }, '✓ Lengkap. Jawaban tersimpan dan siap dikirim bersama kasus diagnostik lain.')); errBox.focus(); }
      } }, 'Periksa kelengkapan'));
      var markBtn = h('button', { type: 'button', class: 'btn', 'aria-pressed': dr.marked ? 'true' : 'false', onclick: function () {
        dr.marked = !dr.marked; markBtn.setAttribute('aria-pressed', dr.marked ? 'true' : 'false');
        markBtn.textContent = dr.marked ? '⚑ Ditandai untuk ditinjau (klik untuk hapus tanda)' : '⚐ Tandai untuk ditinjau ulang'; touched();
      } }, dr.marked ? '⚑ Ditandai untuk ditinjau (klik untuk hapus tanda)' : '⚐ Tandai untuk ditinjau ulang');
      actions.appendChild(markBtn);
      var ids = idsOfGroup(c.group), i = ids.indexOf(id);
      if (i > 0) actions.appendChild(h('a', { class: 'btn', href: '#/kasus/' + ids[i - 1] }, '← ' + ids[i - 1]));
      if (i < ids.length - 1) actions.appendChild(h('a', { class: 'btn', href: '#/kasus/' + ids[i + 1] }, ids[i + 1] + ' →'));
      actions.appendChild(h('a', { class: 'btn', href: HELD[c.group].route }, 'Ringkasan ' + HELD[c.group].name));
    } else {
      actions.appendChild(h('button', { type: 'button', class: 'btn primary', id: 'submit-case', onclick: function () {
        var miss = LAB.missingFields(c, dr);
        if (miss.length) { showMissing(miss); return; }
        var at = makeAttempt(c, dr);
        (state.attempts[id] = state.attempts[id] || []).push(at);
        delete state.drafts[id];
        saveNow();
        go('#/tinjau/' + id + '/' + at.n);
      } }, 'Kirim dan lihat pembahasan'));
      if (att.length) {
        actions.appendChild(h('button', { type: 'button', class: 'btn', onclick: function () {
          if (!window.confirm('Batalkan pengulangan ini? Draf pengulangan akan dihapus; riwayat lama tetap ada.')) return;
          delete state.drafts[id]; saveNow(); go('#/tinjau/' + id);
        } }, 'Batalkan pengulangan'));
      }
    }
    form.appendChild(actions);
    form.appendChild(status);

    return h('section', null,
      crumbs(c, ''),
      h('h1', null, c.id + ' · ' + c.title),
      caseMeta(c),
      held ? h('p', { class: 'alert info' }, 'Mode ' + HELD[c.group].name + ': pembahasan ditahan sampai seluruh kasus dikirim dari halaman ' + HELD[c.group].title + '. Kasus ' + (heldPos(c) + 1) + ' dari ' + idsOfGroup(c.group).length + '.') : null,
      h('div', { class: 'work' }, renderMaterials(c, order), form));
  }

  // ================= Ulasan =================
  function viewReview(id, n) {
    var c = D.cases[id];
    if (!c) return viewNotFound();
    var att = state.attempts[id] || [];
    if (!att.length) { location.replace('#/kasus/' + id); return null; }
    if (!LAB.isReleased(state, c)) {
      return h('section', null, h('h1', null, id + ' · pembahasan ditahan'), h('p', null, 'Pembahasan dibuka setelah seluruh set dikirim.'), h('a', { href: '#/diagnostik' }, 'Ke halaman Diagnostik'));
    }
    var a = n ? att[n - 1] : att[att.length - 1];
    if (!a) a = att[att.length - 1];
    var key = D.keys[id];
    var order = a.order && a.order.length ? a.order : defaultOrder(c);
    var fill = function (t) { return LAB.fillCandidateRefs(t, order); };
    var res = a.result;

    // --- tiga skor terpisah ---
    var first = att[0];
    var scoreBox = h('div', { class: 'cards three' },
      h('div', { class: 'card' }, h('h2', null, 'Kecocokan dengan acuan'),
        h('p', { class: 'stat' }, res.matched + ' / ' + res.total, h('span', null, ' butir')),
        h('p', null, 'Nilai kasus: ', h('strong', null, LAB.formatPct(res.score))),
        a !== first ? h('p', { class: 'small' }, 'Percobaan pertama tetap tercatat: ' + LAB.formatPct(first.result.score)) : h('p', { class: 'small' }, 'Ini percobaan pertama.')),
      h('div', { class: 'card' }, h('h2', null, 'Mutu respons AI menurut acuan'), aiQualityList(c, key, order)),
      h('div', { class: 'card' }, h('h2', null, 'Nilai mandiri alasan'), selfSummary(c, a)));

    // --- tabel per butir ---
    var t = h('table', { class: 'review-table' }, h('thead', null, h('tr', null, ['Butir', 'Jawaban Anda', 'Diterima acuan', 'Hasil', 'Penjelasan'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    c.items.forEach(function (it, idx) {
      var pi = res.perItem[it.id] || {};
      var k = key.items[it.id] || {};
      var expl = [fill(k.why || '')];
      if (pi.scored && !pi.match && k.wrong && k.wrong[pi.value]) expl.push(h('p', { class: 'targeted' }, h('strong', null, 'Tentang pilihan Anda: '), fill(k.wrong[pi.value])));
      tb.appendChild(h('tr', { class: pi.scored ? (pi.match ? 'row-ok' : 'row-bad') : 'row-off' },
        h('td', null, (idx + 1) + '. ' + itemLabel(it, order, c)),
        h('td', null, valueLabel(it, pi.value, order)),
        h('td', null, (pi.accept || (k.accept || [])).map(function (v) { return valueLabel(it, v, order); }).join(' atau ')),
        h('td', null, !pi.scored ? 'Tidak dinilai' : (pi.match ? '✓ Cocok' : '✗ Berbeda')),
        h('td', null, expl)));
    });
    t.appendChild(tb);

    var versionNote = a.caseVersion !== c.version ? h('p', { class: 'alert warn' }, 'Percobaan ini dikerjakan pada versi kasus ' + a.caseVersion + '; kasus kini versi ' + c.version + '. Nilai lama dipertahankan sesuai kunci saat itu.') : null;

    var refBlock = h('section', { class: 'panel reference' },
      h('h2', null, 'Acuan latihan'),
      h('p', { class: 'tag' }, 'Acuan latihan buatan AI — dapat ditinjau dan diperdebatkan'),
      h('p', null, fill(key.summary)),
      h('h3', null, 'Bukti penentu'),
      h('ul', null, (key.evidence || []).map(function (e) { return h('li', null, h('strong', null, fill(e.src) + ': '), '"' + fill(e.quote) + '"'); })),
      h('h3', null, 'Penilaian lain yang masih dapat diterima'),
      h('p', null, fill(key.alternatives || '—')),
      h('h3', null, 'Kesalahan umum'),
      h('ul', null, (key.mistakes || []).map(function (m) { return h('li', null, fill(m)); })),
      key.revision ? [h('h3', null, 'Contoh perbaikan'), pre(fill(key.revision))] : null);

    // --- teks peserta + penilaian mandiri ---
    var mine = h('section', { class: 'panel' }, h('h2', null, 'Jawaban teks Anda'),
      h('h3', null, 'Bukti yang Anda kutip'), pre(a.evidence || '(kosong)'));
    (c.free || []).forEach(function (f) {
      mine.appendChild(h('h3', null, f.label));
      mine.appendChild(pre(a.free[f.id] || '(kosong)'));
    });
    mine.appendChild(h('p', null, 'Keyakinan: ' + (CONF[a.confidence] || '—') +
      (a.flags && (a.flags.ambiguous || a.flags.insufficient) ? ' · Ditandai: ' + [a.flags.ambiguous ? 'pedoman ambigu' : null, a.flags.insufficient ? 'bukti kurang' : null].filter(Boolean).join(', ') : '') +
      (a.flags && a.flags.note ? ' · Catatan: ' : '')), a.flags && a.flags.note ? pre(a.flags.note) : null);

    var self = h('section', { class: 'panel' }, h('h2', null, 'Penilaian mandiri teks bebas'),
      h('p', null, 'Bandingkan teks Anda dengan contoh di bawah, lalu centang unsur yang benar-benar ada. Setiap unsur bernilai 0 atau 1. Aplikasi tidak menilai teks Anda secara otomatis.'),
      h('div', { class: 'compare' },
        h('div', null, h('h3', null, 'Contoh alasan lemah'), pre(fill(key.rationaleWeak || '—'), 'weak')),
        h('div', null, h('h3', null, 'Contoh alasan kuat'), pre(fill(key.rationaleStrong || '—'), 'strong')),
        h('div', null, h('h3', null, 'English rationale'), pre(fill(key.rationaleEN || '—'), 'strong'))));
    var checkForm = h('form', { onsubmit: function (e) { e.preventDefault(); } });
    var groups = [];
    var hasRationale = (c.free || []).some(function (f) { return f.kind === 'rationale' && (a.free[f.id] || '').trim(); });
    var hasRevision = (c.free || []).some(function (f) { return f.kind === 'revision' && (a.free[f.id] || '').trim(); });
    if (hasRationale) groups.push({ key: 'rationale', title: 'Unsur alasan', list: R.rationaleChecklist });
    if (hasRevision) groups.push({ key: 'revision', title: 'Unsur revisi', list: R.revisionChecklist });
    a.selfCheck = a.selfCheck || {};
    groups.forEach(function (g) {
      var cur = a.selfCheck[g.key] || {};
      var fs = h('fieldset', { class: 'item' }, h('legend', null, g.title));
      g.list.forEach(function (x) {
        var cid = 'sc-' + g.key + '-' + x.id;
        fs.appendChild(h('div', { class: 'opt' }, h('input', { type: 'checkbox', id: cid, 'data-g': g.key, 'data-k': x.id, checked: cur[x.id] === 1 }), h('label', { for: cid }, x.label)));
      });
      checkForm.appendChild(fs);
    });
    var selfStatus = h('p', { class: 'small', role: 'status' });
    if (groups.length) {
      checkForm.appendChild(h('button', { type: 'button', class: 'btn primary', onclick: function () {
        groups.forEach(function (g) {
          var obj = {};
          g.list.forEach(function (x) { obj[x.id] = document.getElementById('sc-' + g.key + '-' + x.id).checked ? 1 : 0; });
          a.selfCheck[g.key] = obj;
        });
        a.selfCheck.savedAt = new Date().toISOString();
        saveNow();
        selfStatus.textContent = 'Penilaian mandiri tersimpan. ' + groups.map(function (g) { var s = LAB.selfScore(a.selfCheck[g.key], g.list); return g.title + ': ' + s.sum + '/' + s.max; }).join(' · ');
      } }, 'Simpan penilaian mandiri'));
      checkForm.appendChild(selfStatus);
    } else checkForm.appendChild(h('p', null, 'Tidak ada teks bebas untuk dinilai pada percobaan ini.'));
    self.appendChild(checkForm);

    // --- tandai acuan meragukan ---
    var dNote = h('textarea', { id: 'doubt-note', rows: 3 });
    dNote.value = a.refDoubt ? a.refDoubt.note : '';
    var dChk = h('input', { type: 'checkbox', id: 'doubt-flag', checked: !!(a.refDoubt && a.refDoubt.flag) });
    var dStatus = h('p', { class: 'small', role: 'status' });
    var doubt = h('section', { class: 'panel' }, h('h2', null, 'Tandai acuan meragukan'),
      h('p', null, 'Jika menurut Anda acuan keliru atau ada tafsiran lain yang sah, catat alasannya. Catatan ini disimpan dan diekspor, tetapi tidak mengubah nilai.'),
      h('div', { class: 'opt' }, dChk, h('label', { for: 'doubt-flag' }, 'Acuan kasus ini meragukan')),
      h('label', { for: 'doubt-note' }, 'Alasan'), dNote,
      h('button', { type: 'button', class: 'btn', onclick: function () {
        if (dChk.checked && !dNote.value.trim()) { dStatus.textContent = 'Tulis alasan sebelum menandai acuan.'; dNote.focus(); return; }
        a.refDoubt = { flag: dChk.checked, note: dNote.value, at: new Date().toISOString() };
        saveNow(); dStatus.textContent = 'Catatan tersimpan. Nilai tidak berubah.';
      } }, 'Simpan catatan'), dStatus);

    // --- aksi & riwayat ---
    var actions = h('div', { class: 'actions no-print' });
    if (!state.drafts[id]) {
      actions.appendChild(h('button', { type: 'button', class: 'btn', onclick: function () { startRetry(c, order, false); } }, 'Ulangi kasus ini'));
      if (c.candidates.length > 1 && !c.fixedOrder) actions.appendChild(h('button', { type: 'button', class: 'btn', onclick: function () { startRetry(c, order, true); } }, 'Ulangi dengan posisi A/B dibalik'));
    } else actions.appendChild(h('a', { class: 'btn', href: '#/kasus/' + id }, 'Lanjutkan pengulangan yang sedang berjalan'));
    var heldG = LAB.isHeldGroup(c.group);
    var siblings = heldG ? idsOfGroup(c.group) : idsOfUnit(c.unit);
    var si = siblings.indexOf(id);
    if (si >= 0 && si < siblings.length - 1) actions.appendChild(h('a', { class: 'btn primary', href: (heldG ? '#/tinjau/' : '#/kasus/') + siblings[si + 1] }, 'Kasus berikutnya: ' + siblings[si + 1]));
    actions.appendChild(h('a', { class: 'btn', href: heldG ? HELD[c.group].route : '#/unit/' + c.unit }, heldG ? 'Ringkasan ' + HELD[c.group].name : 'Kembali ke Unit ' + c.unit));

    var hist = h('table', null, h('thead', null, h('tr', null, ['#', 'Mode', 'Urutan tampil', 'Kecocokan', 'Durasi', 'Dikirim', ''].map(function (x) { return h('th', { scope: 'col' }, x); }))),
      h('tbody', null, att.map(function (x) {
        return h('tr', { class: x === a ? 'current' : '' }, h('td', null, x.n), h('td', null, MODE[x.mode] || x.mode),
          h('td', null, (x.order || []).length > 1 ? x.order.map(function (cid, i) { return String.fromCharCode(65 + i) + '=' + cid; }).join(', ') : '—'),
          h('td', null, x.result.matched + '/' + x.result.total + ' (' + LAB.formatPct(x.result.score) + ')'),
          h('td', null, durStr(x.startedAt, x.submittedAt)), h('td', null, dateStr(x.submittedAt)),
          h('td', null, x === a ? 'ditampilkan' : h('a', { href: '#/tinjau/' + id + '/' + x.n }, 'Lihat')));
      })));

    return h('section', null,
      crumbs(c, ' › pembahasan'),
      h('h1', null, 'Pembahasan ' + id + ' · ' + c.title),
      caseMeta(c),
      h('p', null, MODE[a.mode] + ' (percobaan ke-' + a.n + ') · dikirim ' + dateStr(a.submittedAt)),
      versionNote,
      scoreBox,
      h('h2', null, 'Keputusan Anda dibandingkan acuan'),
      h('div', { class: 'table-wrap' }, t),
      refBlock, mine, self, doubt, actions,
      h('h2', null, 'Riwayat percobaan'), h('div', { class: 'table-wrap' }, hist),
      h('details', { class: 'panel' }, h('summary', null, 'Lihat kembali bahan kasus (urutan seperti saat dikerjakan)'), renderMaterials(c, order, { showIds: true })));
  }

  function aiQualityList(c, key, order) {
    var ul = h('ul', { class: 'plain' });
    c.items.forEach(function (it) {
      var k = key.items[it.id];
      if (!k) return;
      if (it.type === 'scale') {
        var v = k.accept[0];
        var pos = c.candidates.length > 1 ? LAB.positionLabel(order, it.candidate) : 'Respons';
        ul.appendChild(h('li', null, pos + ' · ' + R.dims[it.dim].name + ': ', h('strong', null, v === 'na' ? 'N/A' : v + ' (' + R.levelNames[v] + ')'), k.accept.length > 1 ? ' — juga diterima: ' + k.accept.slice(1).join(', ') : ''));
      } else if (it.type === 'claim') {
        ul.appendChild(h('li', null, it.label.split(':')[0] + ': ', h('strong', null, R.claimLabels[k.accept[0]].name)));
      } else if (it.type === 'ab') {
        ul.appendChild(h('li', null, 'Pilihan acuan: ', h('strong', null, valueLabel(it, k.accept[0], order))));
      }
    });
    if (!ul.childNodes.length) ul.appendChild(h('li', null, 'Kasus ini menilai keterampilan menulis/membaca; lihat penjelasan acuan.'));
    return ul;
  }

  function selfSummary(c, a) {
    var parts = [];
    var r = LAB.selfScore(a.selfCheck && a.selfCheck.rationale, R.rationaleChecklist);
    var v = LAB.selfScore(a.selfCheck && a.selfCheck.revision, R.revisionChecklist);
    if (r) parts.push(h('p', { class: 'stat' }, r.sum + ' / ' + r.max, h('span', null, ' unsur alasan')));
    if (v) parts.push(h('p', { class: 'stat' }, v.sum + ' / ' + v.max, h('span', null, ' unsur revisi')));
    if (!parts.length) parts.push(h('p', null, 'Belum diisi. Isi di bagian "Penilaian mandiri teks bebas" di bawah.'));
    parts.push(h('p', { class: 'small' }, 'Diisi oleh Anda sendiri; terpisah dari kecocokan.'));
    return parts;
  }

  function startRetry(c, prevOrder, flip) {
    var order = flip ? LAB.reverseOrder(prevOrder) : prevOrder.slice();
    state.drafts[c.id] = newDraft(c, flip ? 'retry-flipped' : 'retry', order);
    saveNow();
    go('#/kasus/' + c.id);
  }

  // ================= Unit =================
  function viewUnit(n, section) {
    var meta = P.units.filter(function (u) { return u.n === n; })[0];
    if (!meta) return viewNotFound();
    var u = D.units[n];
    if (!u) {
      return h('section', null, h('h1', null, 'Unit ' + String(n).padStart(2, '0') + ' · ' + meta.title),
        h('p', { class: 'alert info' }, 'Unit ini belum tersedia. Direncanakan pada Tahap ' + meta.stage + '. Unit yang tersedia tetap dapat dipakai.'),
        h('dl', { class: 'defs' }, h('dt', null, 'Keterampilan'), h('dd', null, meta.skill), h('dt', null, 'Bukti penguasaan'), h('dd', null, meta.evidence),
          h('dt', null, 'Minggu'), h('dd', null, meta.week), h('dt', null, 'Kasus berbahasa Inggris'), h('dd', null, P.caseTargets.englishPerUnit[n - 1] + ' dari 5')),
        h('a', { href: '#/program' }, 'Lihat peta program'));
    }
    var wrap = h('section', { class: 'lesson' });
    wrap.appendChild(h('h1', null, 'Unit ' + String(n).padStart(2, '0') + ' · ' + u.title));
    wrap.appendChild(h('p', { class: 'meta' }, h('span', { class: 'tag' }, 'Minggu ' + u.week), h('span', { class: 'tag' }, 'Versi ' + u.version), h('a', { href: '#/rubrik' }, 'Rubrik'), ' · ', h('a', { href: '#/glosarium' }, 'Glosarium')));
    wrap.appendChild(renderUnitBody(u, false));
    wrap.appendChild(h('h2', { id: 'sec-latihan' }, 'Latihan mandiri (5 kasus)'));
    wrap.appendChild(caseTable(u.caseIds));
    var s = LAB.summarize(state, u.caseIds);
    wrap.appendChild(h('p', null, 'Progres unit: ' + s.done + '/' + s.total + ' kasus · nilai unit (percobaan pertama): ' + LAB.formatPct(s.firstAvg) + ' · terbaru: ' + LAB.formatPct(s.latestAvg)));
    wrap.appendChild(renderUnitAfter(u));
    return wrap;
  }

  function caseTable(ids) {
    var t = h('table', null, h('thead', null, h('tr', null, ['Kasus', 'Bahasa', 'Tingkat', 'Jenis', 'Status', 'Nilai', 'Aksi'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    ids.forEach(function (id) {
      var c = D.cases[id], st = caseStatus(id), att = state.attempts[id] || [];
      var act = state.drafts[id] ? h('a', { class: 'btn small', href: '#/kasus/' + id }, att.length ? 'Lanjutkan pengulangan' : 'Lanjutkan draf')
        : att.length ? h('a', { class: 'btn small', href: '#/tinjau/' + id }, 'Tinjau') : h('a', { class: 'btn small primary', href: '#/kasus/' + id }, 'Kerjakan');
      tb.appendChild(h('tr', null, h('td', null, h('strong', null, id), ' · ', c.title), h('td', null, LANG[c.lang]), h('td', null, c.difficulty), h('td', null, TASK[c.taskType]),
        h('td', null, h('span', { class: 'status s-' + st.code }, st.text)), h('td', null, scoreText(id)), h('td', null, act)));
    });
    t.appendChild(tb);
    return h('div', { class: 'table-wrap' }, t);
  }

  /** Isi unit sebelum latihan. printMode: tampilkan semua pembahasan contoh tanpa interaksi. */
  function renderUnitBody(u, printMode) {
    var box = h('div');
    box.appendChild(h('div', { class: 'panel' },
      h('h2', null, 'Tujuan terukur'), h('ul', null, u.objectives.map(function (o) { return h('li', null, o); })),
      h('h3', null, 'Prasyarat'), h('ul', null, u.prerequisites.map(function (o) { return h('li', null, o); })),
      h('h3', null, 'Istilah'), h('p', null, u.terms.map(function (t) {
        var g = D.glossary.filter(function (x) { return x.en === t; })[0];
        return g ? g.en + ' (' + g.id + ')' : t;
      }).join(' · ')),
      h('h3', null, 'Pertanyaan pemantik'), h('p', null, u.hook),
      h('h3', null, 'Rencana sesi (±30% konsep, 70% praktik)'), h('ul', null, u.sessions.map(function (s) { return h('li', null, 'Sesi ' + s.n + ' (±' + s.minutes + ' menit): ' + s.plan); }))));
    box.appendChild(h('div', { class: 'panel decision' }, h('h2', null, 'Keputusan inti'), h('p', null, u.decision.question),
      h('p', null, 'Bukti yang dapat mengubah keputusan:'), h('ul', null, u.decision.evidence.map(function (e) { return h('li', null, e); }))));
    box.appendChild(h('h2', null, 'Konsep inti'));
    u.sections.forEach(function (s) {
      box.appendChild(h('section', { class: 'concept', id: 'sec-' + s.id }, h('h3', null, s.title), h('div', { html: s.html })));
    });

    // contoh terbimbing
    var g = u.guided;
    var gBox = h('section', { class: 'panel guided', id: 'sec-contoh' }, h('h2', null, g.title), h('p', { class: 'small' }, g.note));
    gBox.appendChild(renderMaterials({ prompt: g.material.prompt, guidelines: g.material.guidelines, candidates: g.material.candidates, lang: 'id' }, defaultOrder(g.material)));
    var gReveal = h('div', null,
      g.steps.map(function (s) { return h('div', { class: 'step' }, h('h3', null, s.title), h('div', { html: s.html })); }),
      h('div', { class: 'step wrong', html: g.wrongButConvincing }),
      h('h3', null, 'Alasan kuat'), pre(g.rationale.id, 'strong'), h('h3', null, 'English rationale'), pre(g.rationale.en, 'strong'));
    gBox.appendChild(tryFirst('G' + String(u.n).padStart(2, '0'), g.tryFirst, gReveal, printMode));
    box.appendChild(gBox);

    // variasi
    var v = u.variation;
    var vBox = h('section', { class: 'panel', id: 'sec-variasi' }, h('h2', null, v.title), h('p', { html: v.change }));
    vBox.appendChild(tryFirst('G' + String(u.n).padStart(2, '0') + '-V', v.tryFirst, h('div', { html: v.explanation }), printMode));
    box.appendChild(vBox);

    box.appendChild(h('section', { class: 'panel tricky', id: 'sec-jebakan' }, h('h2', null, u.tricky.title), h('div', { html: u.tricky.html })));
    if (printMode) { // buku memuat 12 unit sekaligus: beri awalan agar ID tetap unik
      var idPrefix = 'b' + u.n + '-';
      box.querySelectorAll('[id]').forEach(function (el) { el.id = idPrefix + el.id; });
      box.querySelectorAll('label[for]').forEach(function (el) { el.htmlFor = idPrefix + el.htmlFor; });
    }
    return box;
  }

  function tryFirst(key, tf, revealContent, printMode) {
    if (printMode) return h('div', null, h('p', null, h('strong', null, 'Coba dulu: '), tf.question + ' (' + tf.options.join(' / ') + ')'), revealContent);
    var saved = state.guidedChoices[key] || {};
    var box = h('div', { class: 'tryfirst' });
    var fs = h('fieldset', { class: 'item' }, h('legend', null, 'Coba dulu: ' + tf.question));
    var btn = h('button', { type: 'button', class: 'btn primary', disabled: !saved.choice });
    tf.options.forEach(function (o) {
      var rid = 'tf-' + slug(key) + '-' + slug(o);
      fs.appendChild(h('div', { class: 'opt inline' }, h('input', { type: 'radio', name: 'tf-' + key, id: rid, value: o, checked: saved.choice === o, disabled: !!saved.revealed,
        onchange: function () { saved.choice = o; state.guidedChoices[key] = saved; saveNow(); btn.disabled = false; } }), h('label', { for: rid }, o)));
    });
    var out = h('div', { class: 'reveal' });
    function show() {
      out.innerHTML = '';
      var ok = saved.choice === tf.answer;
      out.appendChild(h('p', { class: ok ? 'ok' : 'bad' }, ok ? '✓ Pilihan Anda (' + saved.choice + ') sama dengan acuan.' : '✗ Pilihan Anda: ' + saved.choice + '. Acuan: ' + tf.answer + '. Baca pembahasan untuk melihat bukti yang menentukan.'));
      out.appendChild(revealContent);
      btn.remove();
    }
    btn.textContent = 'Buka pembahasan';
    btn.addEventListener('click', function () {
      if (!saved.choice) return;
      saved.revealed = true; state.guidedChoices[key] = saved; saveNow();
      fs.querySelectorAll('input').forEach(function (i) { i.disabled = true; });
      show();
    });
    box.appendChild(fs);
    box.appendChild(h('p', { class: 'small' }, 'Tombol pembahasan aktif setelah Anda memilih.'));
    box.appendChild(btn);
    box.appendChild(out);
    if (saved.revealed) show();
    return box;
  }

  function renderUnitAfter(u) {
    var box = h('div');
    box.appendChild(h('section', { class: 'panel', id: 'sec-kesalahan-umum' }, h('h2', null, 'Kesalahan umum'), h('ul', null, u.mistakes.map(function (m) { return h('li', null, m); }))));
    // tugas perbaikan
    var key = 'R0' + u.n;
    var saved = state.unitNotes[key] || { text: '', revealed: false };
    var ta = h('textarea', { id: 'remedial', rows: 6 });
    ta.value = saved.text;
    var btn = h('button', { type: 'button', class: 'btn', disabled: !saved.text.trim() }, 'Bandingkan dengan jawaban model');
    var out = h('div');
    ta.addEventListener('input', function () { saved.text = ta.value; state.unitNotes[key] = saved; btn.disabled = !ta.value.trim(); scheduleSave(); });
    function show() { out.innerHTML = ''; out.appendChild(h('h3', null, 'Jawaban model')); out.appendChild(h('div', { html: u.remedial.model })); }
    btn.addEventListener('click', function () { saved.revealed = true; state.unitNotes[key] = saved; saveNow(); show(); });
    if (saved.revealed) show();
    box.appendChild(h('section', { class: 'panel', id: 'sec-perbaikan' }, h('h2', null, u.remedial.title), h('div', { html: u.remedial.task }),
      h('label', { for: 'remedial' }, 'Daftar periksa Anda'), ta, btn, h('p', { class: 'small' }, 'Tombol aktif setelah Anda menulis jawaban.'), out));
    // daftar kemampuan
    var checks = state.unitChecks[u.n] || {};
    var fs = h('fieldset', { class: 'item' }, h('legend', null, 'Daftar kemampuan yang dapat diperiksa sendiri'));
    u.selfChecklist.forEach(function (s, i) {
      var cid = 'uc-' + u.n + '-' + i;
      fs.appendChild(h('div', { class: 'opt' }, h('input', { type: 'checkbox', id: cid, checked: !!checks[i], onchange: function (e) { checks[i] = e.target.checked; state.unitChecks[u.n] = checks; saveNow(); } }), h('label', { for: cid }, s)));
    });
    box.appendChild(h('section', { class: 'panel', id: 'sec-refleksi' }, h('h2', null, 'Refleksi'), fs));
    return box;
  }

  // ================= Kesalahan =================
  function releasedIds() {
    return D.caseOrder.filter(function (id) { return LAB.isReleased(state, D.cases[id]) && (state.attempts[id] || []).length; });
  }

  function viewMistakes() {
    var ids = releasedIds();
    var wrap = h('section', null, h('h1', null, 'Daftar kesalahan'),
      h('p', null, 'Butir yang belum cocok dengan acuan pada percobaan terbaru, dikelompokkan menurut keterampilan. Pengulangan dicatat terpisah dan tidak menambah jumlah kasus unik. Kasus diagnostik muncul setelah diagnostik dikirim.'));
    if (!ids.length) { wrap.appendChild(h('p', { class: 'alert info' }, 'Belum ada pembahasan yang terbuka.')); return wrap; }
    var byCat = {}, fixed = [];
    ids.forEach(function (id) {
      var c = D.cases[id];
      var f = LAB.firstAttempt(state, id), l = LAB.latestAttempt(state, id);
      c.items.forEach(function (it) {
        var pl = l.result.perItem[it.id], pf = f.result.perItem[it.id];
        if (pl && pl.scored && !pl.match) (byCat[it.cat] = byCat[it.cat] || []).push({ c: c, it: it, a: l });
        else if (pf && pf.scored && !pf.match && pl && pl.match) fixed.push({ c: c, it: it, a: l });
      });
    });
    var cats = Object.keys(byCat).sort(function (x, y) { return byCat[y].length - byCat[x].length; });
    if (!cats.length) wrap.appendChild(h('p', { class: 'alert ok' }, '✓ Tidak ada butir yang belum cocok pada percobaan terbaru.'));
    cats.forEach(function (cat) {
      var info = CAT[cat] || { name: cat, link: '#/rubrik', practice: '' };
      var t = h('table', null, h('thead', null, h('tr', null, ['Kasus', 'Butir', 'Jawaban Anda', 'Diterima', 'Aksi'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
      var tb = h('tbody');
      byCat[cat].forEach(function (m) {
        var pi = m.a.result.perItem[m.it.id];
        tb.appendChild(h('tr', null, h('td', null, m.c.id), h('td', null, itemLabel(m.it, m.a.order, m.c)), h('td', null, valueLabel(m.it, pi.value, m.a.order)),
          h('td', null, pi.accept.map(function (v) { return valueLabel(m.it, v, m.a.order); }).join(' atau ')),
          h('td', null, h('a', { class: 'btn small', href: '#/tinjau/' + m.c.id }, 'Tinjau'), ' ',
            state.drafts[m.c.id] ? h('a', { class: 'btn small', href: '#/kasus/' + m.c.id }, 'Lanjutkan') :
              h('button', { type: 'button', class: 'btn small', onclick: function () { startRetry(m.c, m.a.order, m.c.candidates.length > 1 && !m.c.fixedOrder); } }, m.c.candidates.length > 1 && !m.c.fixedOrder ? 'Latih ulang (A/B dibalik)' : 'Latih ulang'))));
      });
      t.appendChild(tb);
      wrap.appendChild(h('section', { class: 'panel' }, h('h2', null, info.name + ' · ' + byCat[cat].length + ' butir'),
        h('p', { class: 'small' }, info.practice, ' ', h('a', { href: info.link }, 'Buka materi terkait')), h('div', { class: 'table-wrap' }, t)));
    });
    if (fixed.length) {
      wrap.appendChild(h('section', { class: 'panel' }, h('h2', null, 'Sudah diperbaiki lewat pengulangan'),
        h('ul', null, fixed.map(function (m) { return h('li', null, m.c.id + ' — ' + itemLabel(m.it, m.a.order, m.c)); }))));
    }
    return wrap;
  }

  // ================= Progres =================
  function viewProgress() {
    var wrap = h('section', null, h('h1', null, 'Progres'));
    var groups = [{ name: 'Diagnostik', ids: idsOfGroup('diagnostic'), held: !state.held.diagnostic.submittedAt }];
    P.units.forEach(function (u) { if (D.units[u.n]) groups.push({ name: 'Unit ' + u.n + ' · ' + u.title, ids: idsOfUnit(u.n) }); });
    if (idsOfGroup('exam').length) groups.push({ name: 'Ujian akhir', ids: idsOfGroup('exam'), held: !state.held.exam.submittedAt });
    var t = h('table', null, h('thead', null, h('tr', null, ['Bagian', 'Dikerjakan', 'Kecocokan pertama', 'Kecocokan terbaru', 'Unsur alasan (mandiri)'].map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    groups.forEach(function (g) {
      var s = LAB.summarize(state, g.ids);
      var rs = selfAvg(g.ids);
      tb.appendChild(h('tr', null, h('td', null, g.name), h('td', null, s.done + '/' + s.total),
        h('td', null, g.held ? 'Ditahan sampai dikirim' : LAB.formatPct(s.firstAvg)),
        h('td', null, g.held ? '—' : LAB.formatPct(s.latestAvg)),
        h('td', null, rs === null ? 'Belum dinilai' : (Math.round(rs * 10) / 10).toString().replace('.', ',') + ' / 4')));
    });
    t.appendChild(tb);
    wrap.appendChild(h('div', { class: 'table-wrap' }, t));
    wrap.appendChild(h('p', { class: 'small' }, 'Nilai kelompok = rata-rata nilai kasus dengan bobot sama. Pembulatan hanya untuk tampilan. Percobaan pertama dan terbaru disimpan terpisah.'));

    wrap.appendChild(h('h2', null, 'Rekomendasi'));
    wrap.appendChild(recommendation());

    // kalibrasi keyakinan
    var rows = {};
    releasedIds().forEach(function (id) {
      var f = LAB.firstAttempt(state, id);
      var k = f.confidence || 'tanpa';
      (rows[k] = rows[k] || []).push(f.result.score);
    });
    var ct = h('table', null, h('thead', null, h('tr', null, h('th', null, 'Keyakinan'), h('th', null, 'Jumlah kasus'), h('th', null, 'Rata-rata kecocokan pertama'))),
      h('tbody', null, Object.keys(CONF).map(function (k) {
        var r = rows[k] || [];
        return h('tr', null, h('td', null, CONF[k]), h('td', null, r.length), h('td', null, LAB.formatPct(LAB.mean(r))));
      })));
    wrap.appendChild(h('h2', null, 'Keyakinan dibandingkan ketepatan'));
    wrap.appendChild(h('p', null, 'Penilai yang terkalibrasi memiliki kecocokan lebih tinggi saat yakin. Jika kasus "Tinggi" tidak lebih tepat daripada "Rendah", periksa kembali dasar keyakinan Anda.'));
    wrap.appendChild(h('div', { class: 'table-wrap' }, ct));

    // per kasus
    var all = h('table', null, h('thead', null, h('tr', null, ['Kasus', 'Kelompok', 'Status', 'Nilai', 'Percobaan', 'Acuan ditandai'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
      h('tbody', null, D.caseOrder.map(function (id) {
        var c = D.cases[id], att = state.attempts[id] || [], st = caseStatus(id);
        var doubted = att.some(function (x) { return x.refDoubt && x.refDoubt.flag; });
        return h('tr', null, h('td', null, att.length && LAB.isReleased(state, c) ? h('a', { href: '#/tinjau/' + id }, id) : h('a', { href: '#/kasus/' + id }, id), ' · ' + c.title),
          h('td', null, GROUP[c.group]), h('td', null, h('span', { class: 'status s-' + st.code }, st.text)), h('td', null, scoreText(id)), h('td', null, att.length), h('td', null, doubted ? '⚑ Ya' : '—'));
      })));
    wrap.appendChild(h('h2', null, 'Semua kasus yang tersedia'));
    wrap.appendChild(h('div', { class: 'table-wrap' }, all));
    return wrap;
  }

  function selfAvg(ids) {
    var vals = [];
    ids.forEach(function (id) {
      var f = LAB.firstAttempt(state, id);
      if (!f || !LAB.isReleased(state, D.cases[id])) return;
      var s = LAB.selfScore(f.selfCheck && f.selfCheck.rationale, R.rationaleChecklist);
      if (s) vals.push(s.sum);
    });
    return LAB.mean(vals);
  }

  function recommendation() {
    var ids = releasedIds();
    if (!ids.length) return h('p', null, 'Belum ada data. Selesaikan diagnostik atau beberapa kasus latihan untuk mendapat rekomendasi.');
    var first = LAB.mean(ids.map(function (id) { return LAB.firstAttempt(state, id).result.score; }));
    var rs = selfAvg(ids);
    var miss = {}, tot = {};
    ids.forEach(function (id) {
      var c = D.cases[id], f = LAB.firstAttempt(state, id);
      c.items.forEach(function (it) {
        var p = f.result.perItem[it.id];
        if (!p || !p.scored) return;
        tot[it.cat] = (tot[it.cat] || 0) + 1;
        if (!p.match) miss[it.cat] = (miss[it.cat] || 0) + 1;
      });
    });
    var worst = Object.keys(miss).sort(function (a, b) { return (miss[b] / tot[b]) - (miss[a] / tot[a]) || miss[b] - miss[a]; })[0];
    var box = h('div', { class: 'panel' });
    box.appendChild(h('p', null, 'Kecocokan percobaan pertama (semua kasus yang terbuka): ', h('strong', null, LAB.formatPct(first)), ' · sasaran 80%. Unsur alasan (mandiri): ', h('strong', null, rs === null ? 'belum diisi' : (Math.round(rs * 10) / 10).toString().replace('.', ',') + ' / 4'), ' · sasaran minimal 3.'));
    var below = first < 80 || (rs !== null && rs < 3);
    if (below && worst) {
      var info = CAT[worst] || { name: worst, link: '#/rubrik', practice: '' };
      var example = ids.filter(function (id) { var f = LAB.firstAttempt(state, id); return D.cases[id].items.some(function (it) { return it.cat === worst && f.result.perItem[it.id] && f.result.perItem[it.id].scored && !f.result.perItem[it.id].match; }); })[0];
      box.appendChild(h('p', null, h('strong', null, 'Ulangi satu keterampilan: ' + info.name + '. '), 'Pada percobaan pertama Anda keliru pada ' + miss[worst] + ' dari ' + tot[worst] + ' butir kategori ini, proporsi tertinggi di antara kategori lain.'));
      box.appendChild(h('p', null, info.practice, ' ', h('a', { href: info.link }, 'Buka materi'), example ? [' · ', h('a', { href: '#/tinjau/' + example }, 'Tinjau ' + example)] : null));
    } else if (below && rs !== null && rs < 3) {
      box.appendChild(h('p', null, h('strong', null, 'Ulangi keterampilan: Menulis alasan. '), 'Rata-rata unsur alasan Anda di bawah 3 dari 4. Bandingkan alasan Anda dengan contoh kuat pada setiap ulasan, terutama unsur bukti spesifik dan dampak.'));
    } else if (!below) {
      box.appendChild(h('p', null, '✓ Sasaran latihan internal tercapai untuk kasus yang sudah dikerjakan. Lanjutkan ke kasus atau unit berikutnya.'));
    }
    if (rs === null) box.appendChild(h('p', { class: 'small' }, 'Isi penilaian mandiri alasan di halaman pembahasan agar rekomendasi juga mempertimbangkan mutu alasan Anda.'));
    box.appendChild(h('p', { class: 'small' }, 'Unit berikutnya tetap terbuka walaupun sasaran belum tercapai. Sasaran ini adalah alat belajar, bukan standar kelulusan.'));
    return box;
  }

  // ================= Rubrik & glosarium =================
  function rubricContent() {
    var t = h('table', { class: 'rubric' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Dimensi'), [4, 3, 2, 1].map(function (n) { return h('th', { scope: 'col' }, n + ' · ' + R.levelNames[n]); }))));
    var tb = h('tbody');
    Object.keys(R.dims).forEach(function (k) {
      var d = R.dims[k];
      tb.appendChild(h('tr', null, h('th', { scope: 'row' }, d.name, h('br'), h('span', { class: 'small' }, d.en)), [4, 3, 2, 1].map(function (n) { return h('td', null, d.levels[n]); })));
    });
    t.appendChild(tb);
    return h('div', null,
      h('p', { class: 'small' }, 'Versi: ' + R.version + '. Rubrik bawaan latihan; pedoman kasus dapat mempertajamnya dan selalu ditampilkan sebelum Anda menilai.'),
      h('div', { class: 'table-wrap' }, t),
      h('h3', null, 'N/A dan bukti belum cukup'), h('p', null, R.na),
      h('h3', null, 'Label klaim'), h('ul', null, Object.keys(R.claimLabels).map(function (k) { var x = R.claimLabels[k]; return h('li', null, h('strong', null, x.name + ' (' + x.en + '): '), x.text); })),
      h('h3', null, 'Tingkat dampak'), h('ul', null, Object.keys(R.impacts).map(function (k) { var x = R.impacts[k]; return h('li', null, h('strong', null, x.name + ': '), x.text); })),
      h('h3', null, 'Perbandingan A/B'), h('ul', null, R.abRules.map(function (x) { return h('li', null, x); })),
      h('h3', null, 'Aturan umum'), h('ul', null, R.rules.map(function (x) { return h('li', null, x); })),
      h('h3', null, 'Daftar periksa mandiri alasan'), h('ol', null, R.rationaleChecklist.map(function (x) { return h('li', null, x.label); })),
      h('h3', null, 'Daftar periksa mandiri revisi'), h('ol', null, R.revisionChecklist.map(function (x) { return h('li', null, x.label); })));
  }
  function viewRubric() { return h('section', null, h('h1', null, 'Rubrik penilaian bawaan'), rubricContent()); }

  function glossaryTable() {
    return h('div', { class: 'table-wrap' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Istilah Inggris'), h('th', null, 'Padanan Indonesia'), h('th', null, 'Arti'))),
      h('tbody', null, D.glossary.map(function (g) { return h('tr', null, h('td', { lang: 'en' }, g.en), h('td', null, g.id), h('td', null, g.def)); }))));
  }
  function viewGlossary() { return h('section', null, h('h1', null, 'Glosarium Indonesia–Inggris'), glossaryTable()); }

  // ================= Buku pegangan (cetak) =================
  function blankSheet(c) {
    var order = defaultOrder(c);
    var box = h('div', { class: 'blank-sheet' }, h('h4', null, 'Lembar penilaian ' + c.id));
    c.items.forEach(function (it, i) {
      box.appendChild(h('p', { class: 'blank-item' }, h('strong', null, (i + 1) + '. ' + itemLabel(it, order, c)), h('br'),
        itemOptions(it, order).map(function (o) { return h('span', { class: 'box' }, '☐ ' + o.label.split(' — ')[0] + '   '); })));
    });
    box.appendChild(h('p', null, 'Bukti: ______________________________________________'));
    (c.free || []).forEach(function (f) { box.appendChild(h('p', null, f.label + ':', h('span', { class: 'lines' }))); });
    box.appendChild(h('p', null, 'Keyakinan: ☐ Rendah  ☐ Sedang  ☐ Tinggi     ☐ Pedoman ambigu  ☐ Bukti kurang'));
    return box;
  }

  function viewBook() {
    var doc = h('article', { class: 'book' });
    doc.appendChild(h('div', { class: 'no-print actions' },
      h('button', { type: 'button', class: 'btn primary', onclick: function () { window.print(); } }, 'Cetak / simpan sebagai PDF'),
      h('a', { class: 'btn', href: '#/cetak-pembahasan' }, 'Cetak pembahasan yang sudah terbuka (terpisah)'),
      h('p', { class: 'small' }, 'Pilih ukuran A4 dan aktifkan "Background graphics" bila ingin warna latar. Buku ini tidak memuat kunci kasus.')));
    doc.appendChild(h('header', { class: 'cover' }, h('h1', null, P.title), h('p', { class: 'lead' }, 'Buku pegangan · ' + P.subtitle),
      h('p', null, 'Versi aplikasi ' + LAB.APP_VERSION + ' · dibuat ' + dateStr(new Date().toISOString())), h('p', { class: 'note' }, P.disclaimer)));
    var toc = [['b-cara', 'Cara memakai modul dan arti nilai'], ['b-peta', 'Peta program'], ['b-rubrik', 'Rubrik penilaian'], ['b-glosarium', 'Glosarium']];
    availableUnits().forEach(function (n) { toc.push(['b-unit' + n, 'Unit ' + n + ' · ' + D.units[n].title]); });
    var missingUnits = P.units.filter(function (u) { return !D.units[u.n]; });
    if (missingUnits.length) toc.push(['b-belum', 'Unit yang belum tersedia']);
    toc.push(['b-kasus', 'Lembar kasus tanpa kunci'], ['b-kosong', 'Lembar penilaian kosong'], ['b-laporan', 'Templat laporan mutu satu halaman']);
    doc.appendChild(h('nav', { class: 'toc', 'aria-label': 'Daftar isi' }, h('h2', null, 'Daftar isi'), h('ol', null, toc.map(function (t) { return h('li', null, h('a', { href: '#/buku', onclick: function (e) { e.preventDefault(); var el = document.getElementById(t[0]); if (el) el.scrollIntoView(); } }, t[1])); }))));

    doc.appendChild(h('section', { id: 'b-cara', class: 'chapter' }, h('h2', null, '1. Cara memakai modul dan arti nilai'), h('p', null, P.schedule),
      h('dl', { class: 'defs' }, P.scoreExplanation.map(function (s) { return [h('dt', null, s.name), h('dd', null, s.text)]; })), h('p', null, P.targets),
      h('p', null, 'Contoh hitung: kasus pertama cocok 3 dari 4 butir (75%), kasus kedua 2 dari 2 (100%); rata-rata unit 87,5%.')));
    var pt = h('table', null, h('thead', null, h('tr', null, h('th', null, 'Mgg'), h('th', null, 'Unit'), h('th', null, 'Keterampilan'), h('th', null, 'Bukti penguasaan'))),
      h('tbody', null, P.units.map(function (u) { return h('tr', null, h('td', null, u.week), h('td', null, u.n + ' · ' + u.title), h('td', null, u.skill), h('td', null, u.evidence)); })));
    doc.appendChild(h('section', { id: 'b-peta', class: 'chapter' }, h('h2', null, '2. Peta program'), pt));
    doc.appendChild(h('section', { id: 'b-rubrik', class: 'chapter' }, h('h2', null, '3. Rubrik penilaian'), rubricContent()));
    doc.appendChild(h('section', { id: 'b-glosarium', class: 'chapter' }, h('h2', null, '4. Glosarium'), glossaryTable()));
    availableUnits().forEach(function (n) {
      var u = D.units[n];
      doc.appendChild(h('section', { id: 'b-unit' + n, class: 'chapter' }, h('h2', null, 'Unit ' + String(n).padStart(2, '0') + ' · ' + u.title), renderUnitBody(u, true),
        h('h3', null, 'Kesalahan umum'), h('ul', null, u.mistakes.map(function (m) { return h('li', null, m); })),
        h('h3', null, u.remedial.title), h('div', { html: u.remedial.task }), h('p', null, 'Jawaban Anda:', h('span', { class: 'lines' })),
        h('h3', null, 'Daftar kemampuan'), h('ul', { class: 'checklist' }, u.selfChecklist.map(function (s) { return h('li', null, '☐ ' + s); })),
        h('h3', null, 'Jawaban model ' + u.remedial.title.split(' ')[2]), h('div', { html: u.remedial.model })));
    });
    if (missingUnits.length) doc.appendChild(h('section', { id: 'b-belum', class: 'chapter' }, h('h2', null, 'Unit yang belum tersedia'),
      h('ul', null, missingUnits.map(function (u) { return h('li', null, 'Unit ' + u.n + ' · ' + u.title + ' — Tahap ' + u.stage + '. ' + u.skill); }))));
    var cs = h('section', { id: 'b-kasus', class: 'chapter' }, h('h2', null, 'Lembar kasus tanpa kunci'), h('p', null, 'Untuk latihan di atas kertas. Pembahasan tersedia di aplikasi setelah Anda mengirim jawaban.'));
    D.caseOrder.forEach(function (id) {
      var c = D.cases[id];
      if (c.group === 'exam') return; // kasus ujian tidak dicetak sebelum ujian selesai
      cs.appendChild(h('div', { class: 'case-print' }, h('h3', null, c.id + ' · ' + c.title), caseMeta(c), renderMaterials(c, defaultOrder(c)), blankSheet(c)));
    });
    doc.appendChild(cs);
    doc.appendChild(h('section', { id: 'b-kosong', class: 'chapter' }, h('h2', null, 'Lembar penilaian kosong'),
      h('p', null, 'ID kasus: __________   Tanggal: __________   Versi pedoman: __________'),
      h('table', null, h('thead', null, h('tr', null, h('th', null, 'Dimensi'), h('th', null, 'Respons A'), h('th', null, 'Respons B'), h('th', null, 'Bukti'))),
        h('tbody', null, Object.keys(R.dims).map(function (k) { return h('tr', null, h('td', null, R.dims[k].name), h('td', null, '☐1 ☐2 ☐3 ☐4 ☐N/A'), h('td', null, '☐1 ☐2 ☐3 ☐4 ☐N/A'), h('td', null, ' ')); }))),
      h('p', null, 'Dampak: ☐ Nihil ☐ Ringan ☐ Besar ☐ Kritis (dasar pedoman: ________)'),
      h('p', null, 'Pilihan: ☐ A ☐ B ☐ Setara ☐ Keduanya tidak layak'),
      h('p', null, 'Alasan (keputusan · bukti · dampak · pedoman):', h('span', { class: 'lines' })),
      h('p', null, 'Keyakinan: ☐ Rendah ☐ Sedang ☐ Tinggi     ☐ Pedoman ambigu  ☐ Bukti kurang')));
    doc.appendChild(h('section', { id: 'b-laporan', class: 'chapter' }, h('h2', null, 'Templat laporan mutu satu halaman'),
      h('p', { class: 'note' }, 'Simulasi belajar mandiri — bukan laporan kerja resmi.'),
      h('ol', null, ['Periode dan cakupan (jumlah kasus, jenis tugas, versi pedoman)', 'Kecocokan dengan acuan: percobaan pertama dan terbaru', 'Tiga pola kesalahan terbanyak (kategori, jumlah, contoh ID kasus)', 'Kalibrasi keyakinan: apakah keyakinan tinggi lebih tepat?', 'Acuan yang ditandai meragukan dan alasannya', 'Satu contoh perbaikan: sebelum → sesudah', 'Rencana latihan berikutnya (satu keterampilan, satu ukuran keberhasilan)'].map(function (x) { return h('li', null, x, h('span', { class: 'lines short' })); }))));
    return h('section', null, h('h1', { class: 'sr-only' }, 'Buku pegangan'), doc);
  }

  function viewPrintReviews() {
    var ids = releasedIds();
    var doc = h('article', { class: 'book' }, h('h1', null, 'Pembahasan latihan yang sudah terbuka'),
      h('p', { class: 'note' }, 'Dicetak terpisah dari buku utama. Berisi acuan untuk kasus yang sudah Anda kirim. Simulasi belajar mandiri.'),
      h('div', { class: 'no-print actions' }, h('button', { type: 'button', class: 'btn primary', onclick: function () { window.print(); } }, 'Cetak / simpan sebagai PDF'), h('a', { class: 'btn', href: '#/buku' }, 'Kembali ke buku')));
    if (!ids.length) doc.appendChild(h('p', null, 'Belum ada pembahasan yang terbuka.'));
    ids.forEach(function (id) {
      var c = D.cases[id], key = D.keys[id], a = LAB.latestAttempt(state, id), order = a.order;
      var fill = function (t) { return LAB.fillCandidateRefs(t, order); };
      doc.appendChild(h('section', { class: 'case-print' }, h('h2', null, id + ' · ' + c.title),
        h('p', null, 'Percobaan ke-' + a.n + ' · kecocokan ' + a.result.matched + '/' + a.result.total + ' (' + LAB.formatPct(a.result.score) + ')'),
        h('table', null, h('thead', null, h('tr', null, h('th', null, 'Butir'), h('th', null, 'Jawaban Anda'), h('th', null, 'Acuan'))),
          h('tbody', null, c.items.map(function (it) { var p = a.result.perItem[it.id]; return h('tr', null, h('td', null, itemLabel(it, order, c)), h('td', null, valueLabel(it, p.value, order) + (p.scored ? (p.match ? ' ✓' : ' ✗') : '')), h('td', null, (p.accept || []).map(function (v) { return valueLabel(it, v, order); }).join(' atau '))); }))),
        h('p', null, fill(key.summary)), key.revision ? [h('h3', null, 'Contoh perbaikan'), pre(fill(key.revision))] : null,
        h('h3', null, 'Alasan kuat'), pre(fill(key.rationaleStrong)), h('h3', null, 'English rationale'), pre(fill(key.rationaleEN))));
    });
    return h('section', null, doc);
  }

  // ================= Data & cadangan =================
  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = h('a', { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }
  function stamp() { return new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-'); }

  function buildCsvRows() {
    var rows = [['attempt_id', 'case_id', 'case_version', 'kelompok', 'unit', 'jenis_tugas', 'bahasa', 'percobaan_ke', 'mode', 'urutan_tampil', 'butir_id', 'dimensi_kategori', 'butir', 'keputusan', 'acuan_diterima', 'cocok', 'nilai_kasus_persen', 'butir_cocok', 'butir_dinilai', 'keyakinan', 'mulai', 'dikirim']];
    Object.keys(state.attempts).forEach(function (id) {
      var c = D.cases[id];
      (state.attempts[id] || []).forEach(function (a) {
        var released = c ? LAB.isReleased(state, c) : true;
        var base = function (itemId, dim, label, decision, accept, match) {
          return [id + '#' + a.n, id, a.caseVersion, c ? GROUP[c.group] : '', c && c.unit ? c.unit : '', c ? TASK[c.taskType] : '', c ? c.lang : '', a.n, MODE[a.mode] || a.mode,
            (a.order || []).join('>'), itemId, dim, label, decision, released ? accept : '(ditahan)', released ? match : '', released && a.result.score !== null ? Math.round(a.result.score * 100) / 100 : '',
            a.result.matched, a.result.total, a.confidence, a.startedAt, a.submittedAt];
        };
        if (c) {
          c.items.forEach(function (it) {
            var p = a.result.perItem[it.id] || {};
            rows.push(base(it.id, it.dim || it.cat, itemLabel(it, a.order || [], c), valueLabel(it, p.value, a.order || []),
              (p.accept || []).map(function (v) { return valueLabel(it, v, a.order || []); }).join(' | '), p.scored ? p.match : 'tidak dinilai'));
          });
        }
        rows.push(base('teks:bukti', 'bukti', 'Kutipan bukti', a.evidence, '', ''));
        Object.keys(a.free || {}).forEach(function (k) { rows.push(base('teks:' + k, k, 'Teks bebas', a.free[k], '', '')); });
        if (a.flags && (a.flags.note || a.flags.ambiguous || a.flags.insufficient)) rows.push(base('teks:catatan', 'ketidakpastian', 'Catatan (' + [a.flags.ambiguous ? 'pedoman ambigu' : '', a.flags.insufficient ? 'bukti kurang' : ''].filter(Boolean).join(', ') + ')', a.flags.note || '', '', ''));
        if (a.refDoubt && a.refDoubt.flag) rows.push(base('teks:acuan_meragukan', 'acuan', 'Acuan ditandai meragukan', a.refDoubt.note, '', ''));
        ['rationale', 'revision'].forEach(function (g) {
          var list = g === 'rationale' ? R.rationaleChecklist : R.revisionChecklist;
          var s = LAB.selfScore(a.selfCheck && a.selfCheck[g], list);
          if (s) rows.push(base('mandiri:' + g, 'penilaian mandiri', g === 'rationale' ? 'Unsur alasan' : 'Unsur revisi', s.sum + '/' + s.max, '', ''));
        });
      });
    });
    return rows;
  }

  function viewData() {
    var wrap = h('section', null, h('h1', null, 'Data & cadangan'));
    var nAtt = 0; Object.keys(state.attempts).forEach(function (k) { nAtt += state.attempts[k].length; });
    wrap.appendChild(h('div', { class: 'panel' }, h('h2', null, 'Status penyimpanan'),
      h('p', null, storageOK ? '✓ Progres disimpan otomatis di penyimpanan lokal browser ini.' : '⚠ Penyimpanan lokal tidak tersedia; data hanya ada selama tab terbuka.'),
      h('p', null, 'Saat ini: ' + nAtt + ' percobaan, ' + Object.keys(state.drafts).length + ' draf.'),
      h('p', { class: 'small' }, 'Penyimpanan lokal terikat pada browser dan lokasi berkas. Memindahkan folder, membuka dengan browser lain, mode penyamaran, atau membersihkan data situs dapat membuat progres tidak terlihat. Ekspor cadangan secara berkala.')));

    wrap.appendChild(h('div', { class: 'panel' }, h('h2', null, 'Ekspor'),
      h('button', { type: 'button', class: 'btn primary', id: 'export-json', onclick: function () {
        flushSave();
        download('ai-evaluator-lab-cadangan-' + stamp() + '.json', JSON.stringify(LAB.makeBackup(state), null, 2), 'application/json');
      } }, 'Ekspor cadangan JSON'),
      ' ',
      h('label', { for: 'csv-sep', class: 'inline' }, 'Pemisah CSV '),
      h('select', { id: 'csv-sep' }, h('option', { value: ',' }, 'Koma (,)'), h('option', { value: ';' }, 'Titik koma (;) — Excel berbahasa Indonesia')),
      ' ',
      h('button', { type: 'button', class: 'btn', id: 'export-csv', onclick: function () {
        var sep = document.getElementById('csv-sep').value;
        download('ai-evaluator-lab-ringkasan-' + stamp() + '.csv', '\uFEFF' + LAB.toCSV(buildCsvRows(), sep), 'text/csv;charset=utf-8');
      } }, 'Ekspor ringkasan CSV'),
      h('p', { class: 'small' }, 'JSON memuat seluruh progres, draf, keputusan, urutan kandidat, waktu, keyakinan, alasan, dan catatan. CSV berisi satu baris per butir per percobaan; teks yang dapat dibaca sebagai rumus spreadsheet diawali tanda kutip tunggal.')));

    var fileIn = h('input', { type: 'file', id: 'import-file', accept: 'application/json,.json' });
    var preview = h('div', { id: 'import-preview', role: 'status', 'aria-live': 'polite' });
    fileIn.addEventListener('change', function () {
      var f = fileIn.files && fileIn.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () { showImportPreview(String(reader.result), preview); };
      reader.onerror = function () { preview.innerHTML = ''; preview.appendChild(h('p', { class: 'alert warn' }, 'Berkas tidak dapat dibaca. Data lama tidak diubah.')); };
      reader.readAsText(f);
    });
    wrap.appendChild(h('div', { class: 'panel' }, h('h2', null, 'Impor cadangan'),
      h('p', null, 'Pilih berkas JSON hasil ekspor. Aplikasi memeriksa struktur dan ID kasus, menampilkan pratinjau, dan meminta konfirmasi sebelum menimpa data. Jika validasi gagal, data lama tetap utuh.'),
      h('label', { for: 'import-file' }, 'Berkas cadangan JSON'), fileIn, preview));

    wrap.appendChild(h('div', { class: 'panel danger' }, h('h2', null, 'Hapus semua progres'),
      h('p', null, 'Menghapus semua percobaan, draf, dan catatan di browser ini. Ekspor cadangan terlebih dahulu.'),
      h('button', { type: 'button', class: 'btn', onclick: function () {
        if (!window.confirm('Hapus semua progres di browser ini? Tindakan ini tidak dapat dibatalkan tanpa berkas cadangan.')) return;
        state = LAB.newState(); saveNow(); go('#/');
      } }, 'Hapus semua progres')));
    return wrap;
  }

  function showImportPreview(text, preview) {
    preview.innerHTML = '';
    pendingImport = null;
    var obj;
    try { obj = JSON.parse(text); } catch (e) {
      preview.appendChild(h('p', { class: 'alert warn' }, 'Berkas bukan JSON yang sah (' + e.message + '). Data lama tidak diubah.'));
      return;
    }
    var v = LAB.validateBackup(obj, D.caseOrder);
    if (!v.ok) {
      preview.appendChild(h('div', { class: 'alert warn' }, h('p', null, h('strong', null, 'Validasi gagal. Data lama tidak diubah.')), h('ul', null, v.errors.slice(0, 15).map(function (e) { return h('li', null, e); }))));
      return;
    }
    var nAtt = 0; Object.keys(state.attempts).forEach(function (k) { nAtt += state.attempts[k].length; });
    pendingImport = obj;
    preview.appendChild(h('div', { class: 'alert info' },
      h('p', null, h('strong', null, 'Pratinjau perubahan')),
      h('table', null, h('thead', null, h('tr', null, h('th', null, ''), h('th', null, 'Data saat ini'), h('th', null, 'Data dari berkas'))),
        h('tbody', null,
          h('tr', null, h('td', null, 'Percobaan'), h('td', null, nAtt), h('td', null, v.summary.attempts)),
          h('tr', null, h('td', null, 'Kasus dengan percobaan'), h('td', null, Object.keys(state.attempts).filter(function (k) { return state.attempts[k].length; }).length), h('td', null, v.summary.cases)),
          h('tr', null, h('td', null, 'Draf'), h('td', null, Object.keys(state.drafts).length), h('td', null, v.summary.drafts)),
          h('tr', null, h('td', null, 'Diagnostik dikirim'), h('td', null, state.held.diagnostic.submittedAt ? 'Ya' : 'Belum'), h('td', null, obj.state.held.diagnostic && obj.state.held.diagnostic.submittedAt ? 'Ya' : 'Belum')))),
      h('p', null, 'Diekspor: ' + dateStr(v.summary.exportedAt)),
      v.warnings.length ? h('ul', null, v.warnings.map(function (w) { return h('li', null, w); })) : null,
      h('p', null, 'Mengganti akan menimpa seluruh data saat ini dengan isi berkas.'),
      h('button', { type: 'button', class: 'btn', onclick: function () { flushSave(); download('ai-evaluator-lab-sebelum-impor-' + stamp() + '.json', JSON.stringify(LAB.makeBackup(state), null, 2), 'application/json'); } }, 'Unduh data saat ini dulu'),
      ' ',
      h('button', { type: 'button', class: 'btn primary', id: 'confirm-import', onclick: function () {
        if (!pendingImport) return;
        if (!window.confirm('Ganti seluruh data saat ini dengan isi berkas?')) return;
        state = LAB.normalizeState(JSON.parse(JSON.stringify(pendingImport.state)));
        pendingImport = null;
        saveNow();
        preview.innerHTML = '';
        preview.appendChild(h('p', { class: 'alert ok' }, '✓ Data berhasil dipulihkan dari cadangan.'));
      } }, 'Ganti data dengan isi berkas'),
      ' ',
      h('button', { type: 'button', class: 'btn', onclick: function () { pendingImport = null; preview.innerHTML = ''; preview.appendChild(h('p', null, 'Impor dibatalkan. Data lama tidak diubah.')); } }, 'Batal')));
  }

  // ================= Portofolio simulasi =================
  var PORT_SLOTS = [
    { id: 'ab1', label: 'Perbandingan A/B (1)', test: function (c) { return c.items.some(function (i) { return i.type === 'ab'; }); } },
    { id: 'ab2', label: 'Perbandingan A/B (2)', test: function (c) { return c.items.some(function (i) { return i.type === 'ab'; }); } },
    { id: 'klaim', label: 'Pengecekan klaim', test: function (c) { return c.items.some(function (i) { return i.type === 'claim'; }); } },
    { id: 'revisi', label: 'Revisi respons', test: function (c) { return (c.free || []).some(function (f) { return f.kind === 'revision'; }); } },
    { id: 'teknis', label: 'Kasus teknis (kode/data)', test: function (c) { return c.taskType === 'kode'; } },
    { id: 'selisih', label: 'Perselisihan penilai', test: function (c) { return c.taskType === 'kalibrasi'; } }
  ];

  function portfolioEligible(slot) {
    var out = [];
    releasedIds().forEach(function (id) {
      var c = D.cases[id];
      if (!slot.test(c)) return;
      (state.attempts[id] || []).forEach(function (a) { out.push({ id: id, n: a.n, c: c, a: a }); });
    });
    return out;
  }

  function weaknessReport() {
    var ids = releasedIds();
    var miss = {}, tot = {};
    ids.forEach(function (id) {
      var f = LAB.firstAttempt(state, id);
      D.cases[id].items.forEach(function (it) {
        var p = f.result.perItem[it.id];
        if (!p || !p.scored) return;
        tot[it.cat] = (tot[it.cat] || 0) + 1;
        if (!p.match) miss[it.cat] = (miss[it.cat] || 0) + 1;
      });
    });
    var cats = Object.keys(miss).sort(function (a, b) { return (miss[b] / tot[b]) - (miss[a] / tot[a]) || miss[b] - miss[a]; }).slice(0, 3);
    var conf = {};
    ids.forEach(function (id) { var f = LAB.firstAttempt(state, id); (conf[f.confidence] = conf[f.confidence] || []).push(f.result.score); });
    var lines = [];
    lines.push('Kasus yang dinilai: ' + ids.length + '. Kecocokan percobaan pertama: ' + LAB.formatPct(LAB.mean(ids.map(function (id) { return LAB.firstAttempt(state, id).result.score; }))) + '.');
    if (cats.length) cats.forEach(function (k) { lines.push('Kelemahan: ' + ((CAT[k] || {}).name || k) + ' — keliru ' + miss[k] + ' dari ' + tot[k] + ' butir pada percobaan pertama.'); });
    else lines.push('Tidak ada pola kesalahan pada percobaan pertama.');
    var hi = LAB.mean(conf.tinggi || []), lo = LAB.mean(conf.rendah || []);
    if (hi !== null && lo !== null) lines.push('Kalibrasi: keyakinan tinggi ' + LAB.formatPct(hi) + ' vs. rendah ' + LAB.formatPct(lo) + (hi < lo ? ' — keyakinan belum sejalan dengan ketepatan.' : '.'));
    var doubts = 0; ids.forEach(function (id) { (state.attempts[id] || []).forEach(function (a) { if (a.refDoubt && a.refDoubt.flag) doubts++; }); });
    lines.push('Acuan yang Anda tandai meragukan: ' + doubts + '.');
    return lines;
  }

  function portfolioEntries() {
    var pf = state.portfolio || {};
    var slots = pf.slots || {};
    return PORT_SLOTS.map(function (slot) {
      var pick = slots[slot.id];
      if (!pick) return { slot: slot };
      var att = (state.attempts[pick.id] || [])[pick.n - 1];
      if (!att || !LAB.isReleased(state, D.cases[pick.id])) return { slot: slot };
      return { slot: slot, id: pick.id, c: D.cases[pick.id], a: att, note: (pf.notes || {})[pick.id + '#' + pick.n] || {} };
    });
  }

  function portfolioHtml() {
    var entries = portfolioEntries();
    function esc(t) { return String(t === undefined || t === null ? '' : t).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); }
    var parts = ['<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Portofolio simulasi — AI Evaluator Lab</title>',
      '<style>body{font-family:Segoe UI,Arial,sans-serif;max-width:860px;margin:2em auto;padding:0 1em;line-height:1.5}pre{white-space:pre-wrap;background:#f4f4f2;padding:.6em;border-radius:6px}h2{border-top:2px solid #333;padding-top:.6em;margin-top:2em}.label{border:2px solid #333;display:inline-block;padding:.2em .6em;font-weight:700}table{border-collapse:collapse}td,th{border:1px solid #999;padding:.3em .5em;text-align:left}@page{size:A4;margin:18mm}</style></head><body>',
      '<h1>Portofolio simulasi · AI Evaluator Lab</h1>',
      '<p class="label">Simulasi belajar mandiri</p>',
      '<p>Semua contoh berasal dari latihan yang benar-benar saya kerjakan di modul ini dengan data sintetis. Ini bukan pekerjaan untuk klien atau perusahaan dan bukan sertifikasi. Versi rubrik: ' + esc(R.version) + '. Diekspor: ' + esc(dateStr(new Date().toISOString())) + '.</p>'];
    entries.forEach(function (e, i) {
      parts.push('<h2>' + (i + 1) + '. ' + esc(e.slot.label) + (e.id ? ' — ' + esc(e.id + ' · ' + e.c.title) : '') + '</h2>');
      if (!e.id) { parts.push('<p><em>Belum dipilih.</em></p>'); return; }
      var order = e.a.order || [];
      parts.push('<p>Percobaan ke-' + e.a.n + ' (' + esc(MODE[e.a.mode] || e.a.mode) + '), kecocokan dengan acuan ' + e.a.result.matched + '/' + e.a.result.total + '.</p>');
      parts.push('<p><strong>Tugas:</strong> ' + esc(e.c.prompt) + '</p>');
      parts.push('<table><tr><th>Butir</th><th>Keputusan saya</th></tr>' + e.c.items.map(function (it) {
        return '<tr><td>' + esc(itemLabel(it, order, e.c)) + '</td><td>' + esc(valueLabel(it, e.a.result.perItem[it.id].value, order)) + '</td></tr>';
      }).join('') + '</table>');
      parts.push('<p><strong>Bukti:</strong></p><pre>' + esc(e.a.evidence) + '</pre>');
      var rid = (e.c.free || []).filter(function (f) { return f.kind === 'rationale' && f.lang !== 'en'; })[0];
      var ren = (e.c.free || []).filter(function (f) { return f.kind === 'rationale' && f.lang === 'en'; })[0];
      parts.push('<p><strong>Alasan (Indonesia):</strong></p><pre>' + esc(rid ? e.a.free[rid.id] : '') + '</pre>');
      parts.push('<p><strong>Rationale (English):</strong></p><pre>' + esc(e.note.en || (ren ? e.a.free[ren.id] : '') || '(belum ditulis)') + '</pre>');
      var rev = (e.c.free || []).filter(function (f) { return f.kind === 'revision'; })[0];
      if (rev) parts.push('<p><strong>Revisi saya:</strong></p><pre>' + esc(e.a.free[rev.id]) + '</pre>');
      parts.push('<p><strong>Catatan perbaikan:</strong></p><pre>' + esc(e.note.note || '(belum ditulis)') + '</pre>');
    });
    parts.push('<h2>Laporan kelemahan</h2><ul>' + weaknessReport().map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>');
    parts.push('<p><em>Simulasi belajar mandiri. Acuan latihan dibuat oleh AI dan dapat ditinjau.</em></p></body></html>');
    return parts.join('\n');
  }

  function viewPortfolio() {
    state.portfolio = state.portfolio || { slots: {}, notes: {} };
    var pf = state.portfolio;
    pf.slots = pf.slots || {}; pf.notes = pf.notes || {};
    var wrap = h('section', null, h('h1', null, 'Portofolio simulasi'),
      h('p', null, 'Pilih enam contoh dari latihan yang sudah Anda kerjakan: dua A/B, satu pengecekan klaim, satu revisi, satu kasus teknis, dan satu perselisihan penilai. Hanya percobaan yang benar-benar Anda kirim yang dapat dipilih. Tambahkan alasan berbahasa Inggris dan catatan perbaikan, lalu ekspor.'),
      h('p', { class: 'note' }, 'Label "Simulasi belajar mandiri" selalu disertakan. Jangan menyajikan portofolio ini sebagai pengalaman kerja.'));
    PORT_SLOTS.forEach(function (slot) {
      var options = portfolioEligible(slot);
      var sel = h('select', { id: 'pf-' + slot.id });
      sel.appendChild(h('option', { value: '' }, options.length ? '— pilih percobaan —' : '— belum ada percobaan yang memenuhi —'));
      var cur = pf.slots[slot.id];
      options.forEach(function (o) {
        var v = o.id + '#' + o.n;
        sel.appendChild(h('option', { value: v, selected: cur && cur.id === o.id && cur.n === o.n }, o.id + ' · ' + o.c.title + ' · percobaan ' + o.n + ' (' + o.a.result.matched + '/' + o.a.result.total + ')'));
      });
      var detail = h('div');
      function renderDetail() {
        detail.innerHTML = '';
        var p = pf.slots[slot.id];
        if (!p) return;
        var key = p.id + '#' + p.n;
        var note = pf.notes[key] = pf.notes[key] || {};
        var en = h('textarea', { id: 'pf-en-' + slot.id, rows: 3, lang: 'en' });
        en.value = note.en || '';
        en.addEventListener('input', function () { note.en = en.value; scheduleSave(); });
        var nt = h('textarea', { id: 'pf-note-' + slot.id, rows: 3 });
        nt.value = note.note || '';
        nt.addEventListener('input', function () { note.note = nt.value; scheduleSave(); });
        detail.appendChild(h('label', { for: en.id }, 'Rationale in English (boleh menyalin dari jawaban Anda bila ada)'));
        detail.appendChild(en);
        detail.appendChild(h('label', { for: nt.id }, 'Catatan perbaikan: apa yang Anda pelajari atau ubah setelah pembahasan'));
        detail.appendChild(nt);
        detail.appendChild(h('p', null, h('a', { href: '#/tinjau/' + p.id + '/' + p.n }, 'Lihat pembahasan percobaan ini')));
      }
      var msg = h('p', { class: 'small', role: 'status' });
      sel.addEventListener('change', function () {
        msg.textContent = '';
        if (!sel.value) delete pf.slots[slot.id];
        else {
          var bits = sel.value.split('#'), pick = { id: bits[0], n: parseInt(bits[1], 10) };
          var used = PORT_SLOTS.filter(function (s) { var p = pf.slots[s.id]; return s.id !== slot.id && p && p.id === pick.id && p.n === pick.n; })[0];
          if (used) {
            var prev = pf.slots[slot.id];
            sel.value = prev ? prev.id + '#' + prev.n : '';
            msg.textContent = 'Percobaan ini sudah dipakai di bagian "' + used.label + '". Pilih contoh lain agar keenam contoh berbeda.';
            return;
          }
          pf.slots[slot.id] = pick;
        }
        saveNow(); renderDetail();
      });
      renderDetail();
      wrap.appendChild(h('div', { class: 'panel' }, h('h2', null, slot.label), h('label', { for: sel.id }, 'Contoh'), sel, msg, detail));
    });
    wrap.appendChild(h('div', { class: 'panel' }, h('h2', null, 'Laporan kelemahan (otomatis dari riwayat Anda)'), h('ul', null, weaknessReport().map(function (l) { return h('li', null, l); }))));
    var filled = portfolioEntries().filter(function (e) { return e.id; }).length;
    wrap.appendChild(h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn primary', id: 'pf-export', onclick: function () { flushSave(); download('portofolio-simulasi-' + stamp() + '.html', portfolioHtml(), 'text/html'); } }, 'Unduh portofolio (HTML, dapat dicetak ke PDF)'),
      h('span', { class: 'small' }, filled + ' dari 6 contoh dipilih.')));
    return wrap;
  }

  // ================= Bantuan =================
  function viewHelp() {
    return h('section', null, h('h1', null, 'Bantuan'),
      h('h2', null, 'Membuka aplikasi'),
      h('p', null, 'Klik dua kali index.html di folder ai-evaluator-lab. Aplikasi berjalan di browser (Edge, Chrome, atau Firefox) tanpa internet, akun, atau instalasi. Simpan folder di lokasi tetap agar progres mudah ditemukan lagi.'),
      h('h2', null, 'Alur belajar'),
      h('ol', null, h('li', null, 'Kerjakan Diagnostik (6 kasus), lalu kirim sekaligus.'), h('li', null, 'Baca pembahasan setiap kasus dan isi penilaian mandiri alasan.'),
        h('li', null, 'Pelajari setiap unit: konsep, contoh terbimbing, variasi, kasus jebakan.'), h('li', null, 'Kerjakan 5 latihan per unit; pembahasan muncul setelah setiap pengiriman.'),
        h('li', null, 'Lanjutkan Unit 2–12 dengan pola yang sama.'),
        h('li', null, 'Buka Daftar kesalahan dan latih ulang butir yang keliru (kasus A/B dapat diulang dengan posisi dibalik).'), h('li', null, 'Cek Progres untuk rekomendasi dan kalibrasi keyakinan.'),
        h('li', null, 'Kerjakan Ujian akhir (12 kasus, pembahasan setelah semua dikirim).'), h('li', null, 'Susun Portofolio simulasi dari enam latihan terbaik dan ekspor.')),
      h('h2', null, 'Keyboard'),
      h('p', null, 'Tab/Shift+Tab berpindah antarkontrol; tombol panah memilih opsi dalam satu kelompok; Spasi mencentang kotak; Enter mengaktifkan tombol dan tautan. Tautan "Lewati ke konten" muncul saat menekan Tab pertama kali.'),
      h('h2', null, 'Mencadangkan dan memulihkan'),
      h('p', null, 'Buka Data & cadangan → Ekspor cadangan JSON. Untuk memulihkan, pilih berkas di bagian Impor, periksa pratinjau, lalu konfirmasi.'),
      h('h2', null, 'Mencetak'),
      h('p', null, 'Buka Buku pegangan → Cetak / simpan sebagai PDF. Pilih A4. Pembahasan yang sudah terbuka dicetak terpisah dari halaman Cetak pembahasan.'),
      h('h2', null, 'Melanjutkan ke versi berikutnya'),
      h('p', null, 'Bila Anda menerima versi baru folder ini, ekspor cadangan JSON dulu, ganti folder, lalu impor kembali bila progres tidak muncul. ID kasus dipertahankan antarversi; kasus yang isinya berubah naik versi dan nilai lama tetap tersimpan.'),
      h('p', { class: 'note' }, P.disclaimer));
  }

  function viewNotFound() { return h('section', null, h('h1', null, 'Halaman tidak ditemukan'), h('p', null, h('a', { href: '#/' }, 'Kembali ke beranda'))); }

  // ================= Mulai =================
  state = loadState();
  window.LAB_APP = { getState: function () { return state; }, route: route, buildCsvRows: buildCsvRows, showImportPreview: showImportPreview, submitHeld: submitHeld, flushSave: flushSave, portfolioHtml: function () { return portfolioHtml(); } };
  window.addEventListener('hashchange', route);
  route();
})();
