/* AI Evaluator Lab — mesin logika murni (tanpa DOM).
 * Dipakai oleh app.js di browser dan oleh tes Node (tests/*.test.js).
 * Berkas data (data/*.js) mendaftarkan isi lewat LAB.register.*.
 */
(function (root) {
  'use strict';

  var LAB = root.LAB || {};
  root.LAB = LAB;

  LAB.SCHEMA = 'ai-evaluator-lab';
  LAB.SCHEMA_VERSION = 1;
  LAB.APP_VERSION = '2.0.0';
  LAB.ID_PATTERN = /^(DX|EX|U(0[1-9]|1[0-2]))-\d{2}$/;

  LAB.data = LAB.data || {
    program: null,
    rubric: null,
    glossary: [],
    units: {},
    cases: {},
    keys: {},
    caseOrder: [],
    errors: []
  };

  // ---------- Pendaftaran data ----------
  LAB.register = {
    program: function (p) { LAB.data.program = p; },
    rubric: function (r) { LAB.data.rubric = r; },
    glossary: function (list) { LAB.data.glossary = LAB.data.glossary.concat(list); },
    unit: function (u) {
      if (LAB.data.units[u.n]) LAB.data.errors.push('Unit ganda: ' + u.n);
      LAB.data.units[u.n] = u;
    },
    cases: function (list) {
      list.forEach(function (c) {
        if (!LAB.ID_PATTERN.test(c.id)) LAB.data.errors.push('Format ID tidak sah: ' + c.id);
        if (LAB.data.cases[c.id]) LAB.data.errors.push('ID kasus ganda: ' + c.id);
        LAB.data.cases[c.id] = c;
        LAB.data.caseOrder.push(c.id);
      });
    },
    keys: function (map) {
      Object.keys(map).forEach(function (id) {
        if (LAB.data.keys[id]) LAB.data.errors.push('Kunci ganda: ' + id);
        LAB.data.keys[id] = map[id];
      });
    }
  };

  // ---------- Utilitas ----------
  function isEmpty(v) {
    return v === undefined || v === null || (typeof v === 'string' && v.trim() === '');
  }
  LAB.isEmpty = isEmpty;

  /** Hitung kata dengan memisahkan berdasarkan spasi/whitespace (aturan pedoman latihan). */
  LAB.countWords = function (text) {
    var t = String(text || '').trim();
    return t ? t.split(/\s+/).length : 0;
  };

  LAB.mean = function (nums) {
    var a = nums.filter(function (n) { return typeof n === 'number' && isFinite(n); });
    if (!a.length) return null;
    return a.reduce(function (s, n) { return s + n; }, 0) / a.length;
  };

  /** Pembulatan hanya untuk tampilan. Nilai mentah tetap disimpan. */
  LAB.formatPct = function (x) {
    if (x === null || x === undefined || !isFinite(x)) return 'Belum dinilai';
    var r = Math.round(x * 10) / 10;
    return String(r).replace('.', ',') + '%';
  };

  // ---------- Kelengkapan isian ----------
  /** Kembalikan daftar isian wajib yang masih kosong. */
  LAB.missingFields = function (caseDef, draft) {
    var miss = [];
    var d = draft || {};
    var answers = d.answers || {};
    var free = d.free || {};
    caseDef.items.forEach(function (it) {
      if (it.required === false) return;
      if (isEmpty(answers[it.id])) miss.push({ id: 'item-' + it.id, label: it.label });
    });
    (caseDef.free || []).forEach(function (f) {
      if (f.required === false) return;
      if (isEmpty(free[f.id])) miss.push({ id: 'free-' + f.id, label: f.label });
    });
    if (caseDef.evidenceRequired !== false && isEmpty(d.evidence)) {
      miss.push({ id: 'evidence', label: 'Kutipan atau rujukan bukti' });
    }
    if (isEmpty(d.confidence)) miss.push({ id: 'confidence', label: 'Tingkat keyakinan' });
    return miss;
  };

  // ---------- Penilaian kecocokan terstruktur ----------
  /**
   * Nilai kasus = 100 × butir cocok ÷ butir yang dinilai.
   * Butir nonaktif (item.active === false atau key.active === false) keluar dari penyebut.
   * Hasil menyimpan salinan himpunan jawaban diterima agar riwayat lama tetap utuh
   * walaupun kunci diperbarui pada versi berikutnya.
   */
  LAB.scoreAnswers = function (caseDef, key, answers) {
    var perItem = {};
    var matched = 0, total = 0;
    caseDef.items.forEach(function (it) {
      var k = key && key.items ? key.items[it.id] : null;
      var v = answers ? answers[it.id] : undefined;
      var active = it.active !== false && !!k && k.active !== false;
      if (!active) {
        perItem[it.id] = { value: v === undefined ? null : v, scored: false };
        return;
      }
      var accept = k.accept.map(String);
      var match = accept.indexOf(String(v)) >= 0 ? 1 : 0;
      perItem[it.id] = { value: v === undefined ? null : v, scored: true, match: match, accept: accept.slice() };
      matched += match;
      total += 1;
    });
    return { matched: matched, total: total, score: total ? (100 * matched / total) : null, perItem: perItem };
  };

  // ---------- Status & agregasi ----------
  LAB.newState = function () {
    return {
      schema: LAB.SCHEMA,
      schemaVersion: LAB.SCHEMA_VERSION,
      createdAt: new Date().toISOString(),
      drafts: {},
      attempts: {},
      held: { diagnostic: { submittedAt: null }, exam: { submittedAt: null } },
      unitNotes: {},
      unitChecks: {},
      guidedChoices: {},
      portfolio: { slots: {}, notes: {} }
    };
  };

  /** Pastikan struktur status lengkap (untuk status lama atau hasil impor). */
  LAB.normalizeState = function (s) {
    var base = LAB.newState();
    var out = s && typeof s === 'object' ? s : {};
    Object.keys(base).forEach(function (k) {
      if (out[k] === undefined || out[k] === null) out[k] = base[k];
    });
    if (!out.held.diagnostic) out.held.diagnostic = { submittedAt: null };
    if (!out.held.exam) out.held.exam = { submittedAt: null };
    return out;
  };

  LAB.groupOf = function (caseDef) { return caseDef.group; };

  /** Kelompok yang pembahasannya ditahan sampai seluruh set dikirim. */
  LAB.isHeldGroup = function (group) { return group === 'diagnostic' || group === 'exam'; };

  /** Apakah pembahasan kasus boleh ditampilkan. */
  LAB.isReleased = function (state, caseDef) {
    if (!LAB.isHeldGroup(caseDef.group)) return true;
    return !!(state.held[caseDef.group] && state.held[caseDef.group].submittedAt);
  };

  LAB.firstAttempt = function (state, id) {
    var a = state.attempts[id];
    return a && a.length ? a[0] : null;
  };
  LAB.latestAttempt = function (state, id) {
    var a = state.attempts[id];
    return a && a.length ? a[a.length - 1] : null;
  };

  /**
   * Ringkasan nilai untuk sekumpulan ID kasus.
   * Bobot setiap kasus sama. Percobaan pertama dan terbaru dipisah.
   */
  LAB.summarize = function (state, ids) {
    var first = [], latest = [], done = 0;
    ids.forEach(function (id) {
      var f = LAB.firstAttempt(state, id), l = LAB.latestAttempt(state, id);
      if (f) { done += 1; first.push(f.result.score); }
      if (l) latest.push(l.result.score);
    });
    return { total: ids.length, done: done, firstAvg: LAB.mean(first), latestAvg: LAB.mean(latest) };
  };

  /** Skor penilaian mandiri: jumlah unsur yang dicentang (0/1 per unsur). */
  LAB.selfScore = function (checks, list) {
    if (!checks) return null;
    var keys = list.map(function (x) { return x.id; });
    var any = keys.some(function (k) { return checks[k] === 0 || checks[k] === 1; });
    if (!any) return null;
    var sum = keys.reduce(function (s, k) { return s + (checks[k] === 1 ? 1 : 0); }, 0);
    return { sum: sum, max: keys.length };
  };

  // ---------- Urutan kandidat A/B ----------
  /** Label posisi tampilan untuk ID kandidat asli pada urutan tertentu. */
  LAB.positionLabel = function (order, candId) {
    var i = (order || []).indexOf(candId);
    return i < 0 ? candId : 'Respons ' + String.fromCharCode(65 + i);
  };
  LAB.reverseOrder = function (order) { return (order || []).slice().reverse(); };

  /** Ganti penanda {k1}, {k2} pada teks acuan dengan label posisi sesuai urutan percobaan. */
  LAB.fillCandidateRefs = function (text, order) {
    return String(text || '').replace(/\{(k\d)\}/g, function (m, id) {
      return LAB.positionLabel(order, id);
    });
  };

  // ---------- CSV ----------
  /**
   * Sel CSV aman: teks yang diawali = + - @ tab atau CR diberi tanda kutip tunggal
   * agar spreadsheet tidak membacanya sebagai rumus; koma/pemisah, kutip, dan baris
   * baru dibungkus tanda kutip ganda dengan kutip di dalamnya digandakan.
   */
  LAB.csvCell = function (v, sep) {
    sep = sep || ',';
    if (v === null || v === undefined) return '';
    if (typeof v === 'number') return isFinite(v) ? String(v) : '';
    var s = String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (s.indexOf(sep) >= 0 || /["\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  };
  LAB.toCSV = function (rows, sep) {
    sep = sep || ',';
    return rows.map(function (r) {
      return r.map(function (c) { return LAB.csvCell(c, sep); }).join(sep);
    }).join('\r\n') + '\r\n';
  };

  // ---------- Validasi cadangan ----------
  LAB.makeBackup = function (state) {
    return {
      schema: LAB.SCHEMA,
      schemaVersion: LAB.SCHEMA_VERSION,
      appVersion: LAB.APP_VERSION,
      exportedAt: new Date().toISOString(),
      state: state
    };
  };

  /**
   * Periksa berkas cadangan sebelum dipakai. Tidak mengubah apa pun.
   * Mengembalikan { ok, errors[], warnings[], summary }.
   */
  LAB.validateBackup = function (obj, knownIds) {
    var errors = [], warnings = [];
    var known = {};
    (knownIds || []).forEach(function (id) { known[id] = true; });
    function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }

    if (!isObj(obj)) return { ok: false, errors: ['Berkas bukan objek JSON.'], warnings: [], summary: null };
    if (obj.schema !== LAB.SCHEMA) errors.push('Penanda skema tidak dikenali (harus "' + LAB.SCHEMA + '").');
    if (typeof obj.schemaVersion !== 'number') errors.push('Versi skema tidak ada.');
    else if (obj.schemaVersion > LAB.SCHEMA_VERSION) errors.push('Versi skema ' + obj.schemaVersion + ' lebih baru dari aplikasi ini (' + LAB.SCHEMA_VERSION + ').');
    var st = obj.state;
    if (!isObj(st)) { errors.push('Bagian "state" tidak ada.'); return { ok: false, errors: errors, warnings: warnings, summary: null }; }
    ['drafts', 'attempts', 'held'].forEach(function (k) {
      if (!isObj(st[k])) errors.push('Bagian "state.' + k + '" tidak ada atau bukan objek.');
    });
    var nAttempts = 0, nCases = 0, nDrafts = 0, unknown = [];
    if (isObj(st.attempts)) {
      Object.keys(st.attempts).forEach(function (id) {
        if (!LAB.ID_PATTERN.test(id)) { errors.push('ID kasus tidak sah pada riwayat: ' + id); return; }
        if (!known[id]) unknown.push(id);
        var list = st.attempts[id];
        if (!Array.isArray(list)) { errors.push('Riwayat ' + id + ' bukan daftar.'); return; }
        nCases += list.length ? 1 : 0;
        list.forEach(function (a, i) {
          var where = id + ' percobaan ' + (i + 1);
          if (!isObj(a)) { errors.push(where + ' rusak.'); return; }
          if (typeof a.n !== 'number') errors.push(where + ': nomor percobaan tidak ada.');
          if (!isObj(a.answers)) errors.push(where + ': jawaban tidak ada.');
          if (typeof a.submittedAt !== 'string') errors.push(where + ': waktu kirim tidak ada.');
          if (!isObj(a.result) || typeof a.result.matched !== 'number' || typeof a.result.total !== 'number') {
            errors.push(where + ': hasil nilai tidak lengkap.');
          }
          if (a.order !== undefined && !Array.isArray(a.order)) errors.push(where + ': urutan kandidat rusak.');
          nAttempts += 1;
        });
      });
    }
    if (isObj(st.drafts)) {
      Object.keys(st.drafts).forEach(function (id) {
        if (!LAB.ID_PATTERN.test(id)) { errors.push('ID kasus tidak sah pada draf: ' + id); return; }
        if (!known[id] && unknown.indexOf(id) < 0) unknown.push(id);
        if (!isObj(st.drafts[id])) errors.push('Draf ' + id + ' rusak.');
        nDrafts += 1;
      });
    }
    if (unknown.length) {
      warnings.push('Ada ' + unknown.length + ' ID kasus yang belum tersedia di versi ini (' + unknown.join(', ') +
        '). Datanya tetap disimpan dan akan muncul setelah unit tersebut ditambahkan.');
    }
    return {
      ok: errors.length === 0,
      errors: errors,
      warnings: warnings,
      summary: { attempts: nAttempts, cases: nCases, drafts: nDrafts, exportedAt: obj.exportedAt || null }
    };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = LAB;
})(typeof window !== 'undefined' ? window : globalThis);
