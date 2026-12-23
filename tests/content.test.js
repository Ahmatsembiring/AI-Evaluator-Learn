/* Audit isi: jumlah, keunikan, kelengkapan struktur, kecocokan kunci dengan opsi, angka & jumlah kata.
 * Jalankan: node tests/content.test.js
 */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const LAB = require('../js/engine.js');

// Muat berkas data persis seperti index.html memuatnya.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(s => s.startsWith('data/'));
scripts.forEach(s => require(path.join(__dirname, '..', s)));
const D = LAB.data;

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('  ✓ ' + name); }
  catch (e) { fail++; console.log('  ✗ ' + name + '\n    ' + e.message.split('\n').join('\n    ')); }
}
const ids = D.caseOrder;
const cases = ids.map(id => D.cases[id]);

console.log('Berkas data dari index.html: ' + scripts.join(', '));
t('semua berkas data yang dirujuk index.html ada', () => {
  [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].forEach(m => assert.ok(fs.existsSync(path.join(__dirname, '..', m[1])), 'hilang: ' + m[1]));
});
t('tidak ada galat pendaftaran (ID/kunci/unit ganda, format ID)', () => assert.deepStrictEqual(D.errors, []));

console.log('Jumlah dan distribusi');
const by = (f) => cases.filter(f);
t('6 kasus diagnostik', () => assert.strictEqual(by(c => c.group === 'diagnostic').length, 6));
t('diagnostik mencakup instruksi, klaim, A/B, alasan, revisi, percakapan (masing-masing satu)', () => {
  const types = by(c => c.group === 'diagnostic').map(c => c.taskType).sort();
  assert.deepStrictEqual(types, ['ab', 'alasan', 'instruksi', 'klaim', 'percakapan', 'revisi']);
});
Object.keys(D.units).forEach(n => {
  const u = D.units[n];
  t(`Unit ${n}: tepat 5 kasus (2 dasar, 2 menengah, 1 sulit), caseIds cocok`, () => {
    const uc = by(c => c.unit === Number(n));
    assert.strictEqual(uc.length, 5);
    assert.deepStrictEqual(uc.map(c => c.id), u.caseIds);
    const d = uc.map(c => c.difficulty).sort();
    assert.deepStrictEqual(d, ['dasar', 'dasar', 'menengah', 'menengah', 'sulit']);
  });
  t(`Unit ${n}: jumlah kasus Inggris sesuai rencana (${D.program.caseTargets.englishPerUnit[n - 1]})`, () => {
    assert.strictEqual(by(c => c.unit === Number(n) && c.lang === 'en').length, D.program.caseTargets.englishPerUnit[n - 1]);
  });
  t(`Unit ${n}: isi minimum unit lengkap`, () => {
    ['objectives', 'prerequisites', 'terms', 'hook', 'decision', 'sections', 'guided', 'variation', 'tricky', 'mistakes', 'remedial', 'selfChecklist', 'sessions'].forEach(k => assert.ok(u[k], 'tidak ada: ' + k));
    assert.ok(u.guided.steps.length >= 3 && u.guided.wrongButConvincing && u.guided.rationale.id && u.guided.rationale.en);
    u.terms.forEach(term => assert.ok(D.glossary.some(g => g.en === term), 'istilah tidak ada di glosarium: ' + term));
  });
});
t('ID kasus unik dan berformat permanen', () => {
  assert.strictEqual(new Set(ids).size, ids.length);
  ids.forEach(id => assert.ok(LAB.ID_PATTERN.test(id), id));
});

console.log('Struktur setiap kasus');
cases.forEach(c => {
  t(`${c.id}: metadata, materi, butir, dan kunci lengkap`, () => {
    ['id', 'version', 'group', 'lang', 'difficulty', 'taskType', 'competency', 'title', 'prompt', 'question'].forEach(k => assert.ok(c[k] !== undefined && c[k] !== '', 'tidak ada: ' + k));
    assert.ok(c.candidates.length === 1 || c.candidates.length === 2);
    assert.ok(c.items.length >= 3, 'butir terstruktur < 3');
    assert.ok((c.free || []).some(f => f.kind === 'rationale' && f.required !== false), 'tidak ada alasan wajib');
    const key = D.keys[c.id];
    assert.ok(key, 'kunci tidak ada');
    ['summary', 'evidence', 'alternatives', 'mistakes', 'rationaleWeak', 'rationaleStrong', 'rationaleEN'].forEach(k => assert.ok(key[k] && key[k].length, 'kunci tanpa ' + k));
    if (c.taskType === 'revisi') assert.ok(key.revision, 'revisi tanpa contoh perbaikan');
  });
  t(`${c.id}: setiap butir punya kunci, dan setiap jawaban diterima adalah opsi yang sah`, () => {
    const key = D.keys[c.id];
    const cand = c.candidates.map(k => k.id);
    const itemIds = c.items.map(i => i.id);
    assert.strictEqual(new Set(itemIds).size, itemIds.length, 'ID butir ganda');
    Object.keys(key.items).forEach(k => assert.ok(itemIds.includes(k), 'kunci untuk butir yang tidak ada: ' + k));
    c.items.forEach(it => {
      const k = key.items[it.id];
      assert.ok(k && Array.isArray(k.accept) && k.accept.length, 'butir tanpa kunci: ' + it.id);
      assert.ok(k.why, 'butir tanpa penjelasan: ' + it.id);
      assert.ok(it.cat, 'butir tanpa kategori: ' + it.id);
      let valid;
      switch (it.type) {
        case 'class': valid = ['tujuan', 'wajib', 'preferensi', 'belum_jelas']; break;
        case 'claim': valid = Object.keys(D.rubric.claimLabels); break;
        case 'impact': valid = Object.keys(D.rubric.impacts); break;
        case 'scale': valid = ['1', '2', '3', '4'].concat(it.allowNA ? ['na'] : []); assert.ok(D.rubric.dims[it.dim], 'dimensi tidak dikenal'); assert.ok(cand.includes(it.candidate)); assert.ok(c.dims.includes(it.dim), 'dimensi butir tidak aktif: ' + it.dim); break;
        case 'ab': valid = cand.concat(['tie', 'both_bad']); assert.strictEqual(cand.length, 2); break;
        case 'choice': valid = it.options.map(o => o.v); break;
        default: throw new Error('jenis butir tidak dikenal: ' + it.type);
      }
      k.accept.forEach(v => assert.ok(valid.includes(String(v)), `${it.id}: jawaban diterima "${v}" bukan opsi sah`));
      Object.keys(k.wrong || {}).forEach(v => {
        assert.ok(valid.includes(String(v)), `${it.id}: umpan balik untuk opsi tidak sah "${v}"`);
        assert.ok(!k.accept.includes(String(v)), `${it.id}: umpan balik "salah" untuk jawaban yang diterima`);
      });
    });
  });
  t(`${c.id}: penanda kandidat di acuan hanya merujuk kandidat yang ada`, () => {
    const cand = c.candidates.map(k => k.id);
    const txt = JSON.stringify(D.keys[c.id]) + JSON.stringify(c.items);
    [...txt.matchAll(/\{(k\d)\}/g)].forEach(m => assert.ok(cand.includes(m[1]), 'penanda tidak dikenal: ' + m[0]));
  });
  t(`${c.id}: soal tidak membocorkan kunci (ringkasan/alasan kuat tidak ada di teks soal)`, () => {
    const key = D.keys[c.id];
    const shown = JSON.stringify(c);
    [key.summary, key.rationaleStrong, key.rationaleEN].forEach(s => assert.ok(!shown.includes(s.slice(0, 60)), 'teks kunci muncul di soal'));
  });
});

console.log('Keunikan isi (bukan hanya ID)');
function words(s) { return new Set(String(s).toLowerCase().match(/[a-z0-9à-ÿ]+/g) || []); }
function jaccard(a, b) { const A = words(a), B = words(b); let i = 0; A.forEach(w => { if (B.has(w)) i++; }); return i / (A.size + B.size - i); }
function taskText(c) { return c.prompt + ' ' + (c.context || []).map(x => x.text).join(' '); }
t('prompt (termasuk giliran percakapan) antarkasus tidak mirip (Jaccard < 0,5)', () => {
  for (let i = 0; i < cases.length; i++) for (let j = i + 1; j < cases.length; j++) {
    const s = jaccard(taskText(cases[i]), taskText(cases[j]));
    assert.ok(s < 0.5, `${cases[i].id} vs ${cases[j].id}: ${s.toFixed(2)}`);
  }
});
t('respons kandidat antarkasus tidak mirip (Jaccard < 0,5)', () => {
  const all = [];
  cases.filter(c => !c.hideCandidates).forEach(c => c.candidates.forEach(k => all.push([c.id + '/' + k.id, k.text])));
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    if (all[i][0].split('/')[0] === all[j][0].split('/')[0]) continue;
    const s = jaccard(all[i][1], all[j][1]);
    assert.ok(s < 0.5, `${all[i][0]} vs ${all[j][0]}: ${s.toFixed(2)}`);
  }
});

console.log('Angka, perhitungan, dan jumlah kata');
function runChecks(owner, checks, candidates, revision) {
  (checks || []).forEach(ch => {
    const text = ch.target === 'revision' ? revision : ch.target ? candidates.find(k => k.id === ch.target).text : null;
    if (ch.type === 'wordcount') t(`${owner}: ${ch.target} = ${ch.expect} kata`, () => assert.strictEqual(LAB.countWords(text), ch.expect));
    if (ch.type === 'wordcountMax') t(`${owner}: ${ch.target} ≤ ${ch.max} kata`, () => assert.ok(LAB.countWords(text) <= ch.max, LAB.countWords(text)));
    if (ch.type === 'calc') t(`${owner}: ${ch.label} ≈ ${ch.expect}`, () => assert.ok(Math.abs(ch.value - ch.expect) <= ch.tol, ch.value));
  });
}
cases.forEach(c => runChecks(c.id, D.keys[c.id].checks, c.candidates, D.keys[c.id].revision));
Object.keys(D.units).forEach(n => runChecks('Contoh G' + String(n).padStart(2, '0'), D.units[n].guided.checks, D.units[n].guided.material.candidates));
t('U01-05: batas 60 kata terpenuhi kedua kandidat', () => D.cases['U01-05'].candidates.forEach(k => assert.ok(LAB.countWords(k.text) <= 60)));
t('DX-03: k1 tepat 2 kalimat, k2 tepat 3 kalimat', () => {
  const n = s => s.split(/(?<=[.!?])\s+/).filter(Boolean).length;
  assert.strictEqual(n(D.cases['DX-03'].candidates[0].text), 2);
  assert.strictEqual(n(D.cases['DX-03'].candidates[1].text), 3);
});
t('DX-01: kandidat memuat tepat satu nama platform (YouTube) di tips 2', () => {
  const lines = D.cases['DX-01'].candidates[0].text.split('\n');
  assert.ok(/YouTube/.test(lines[1]) && !/YouTube/.test(lines[0] + lines[2]));
});
t('DX-06: setiap hari pada respons terakhir berdurasi ≤ 2 jam dan Rabu dijadwalkan', () => {
  const txt = D.cases['DX-06'].candidates[0].text;
  const per = {};
  [...txt.matchAll(/(Selasa|Rabu|Kamis|Jumat), (\d\d)\.(\d\d)–(\d\d)\.(\d\d)/g)].forEach(m => {
    per[m[1]] = (per[m[1]] || 0) + ((+m[4] * 60 + +m[5]) - (+m[2] * 60 + +m[3]));
  });
  Object.values(per).forEach(v => assert.ok(v <= 120));
  assert.ok(per.Rabu > 0);
});
t('U01-02: blok belajar k2 ≤ 90 menit dan diikuti istirahat 15 menit; blok pertama k1 = 120 menit', () => {
  const parse = txt => [...txt.matchAll(/(\d\d)\.(\d\d)–(\d\d)\.(\d\d) \| ([^|]+)\|/g)].map(m => ({ dur: (+m[3] * 60 + +m[4]) - (+m[1] * 60 + +m[2]), act: m[5].trim() }));
  const k2 = parse(D.cases['U01-02'].candidates[1].text);
  assert.strictEqual(k2.reduce((s, r) => s + r.dur, 0), 240);
  k2.forEach((r, i) => { if (!/Istirahat/.test(r.act)) { assert.ok(r.dur <= 90); if (r.dur === 90) assert.ok(/Istirahat/.test(k2[i + 1].act) && k2[i + 1].dur === 15); } });
  const k1 = parse(D.cases['U01-02'].candidates[0].text);
  assert.strictEqual(k1[0].dur, 120);
  assert.strictEqual(k1.reduce((s, r) => s + r.dur, 0), 240);
});
t('U01-01: kandidat 4 poin dan tidak memakai istilah p-value', () => {
  const txt = D.cases['U01-01'].candidates[0].text;
  assert.strictEqual(txt.split('\n').filter(l => l.startsWith('- ')).length, 4);
  assert.ok(!/p-value/i.test(txt));
});

console.log('Distribusi A/B (semua kelompok)');
const ab = cases.filter(c => c.items.some(i => i.type === 'ab'));
ab.forEach(c => {
  const it = c.items.find(i => i.type === 'ab');
  const acc = D.keys[c.id].items[it.id].accept[0];
  const pos = acc === 'tie' ? 'setara' : acc === 'both_bad' ? 'keduanya tidak layak' : 'posisi ' + String.fromCharCode(65 + c.candidates.findIndex(k => k.id === acc));
  console.log(`    ${c.id} (${c.group}) → ${pos}`);
});

console.log('Target akhir program');
const T = D.program.caseTargets;
const appSrc = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
// Ambil kunci tingkat pertama dari objek `var NAME = { ... }` di app.js dengan mencocokkan kurung kurawal.
function mapKeys(name) {
  const start = appSrc.indexOf('var ' + name + ' = {');
  if (start < 0) return [];
  let i = appSrc.indexOf('{', start), depth = 0, token = '', keys = [], inStr = null;
  for (; i < appSrc.length; i++) {
    const ch = appSrc[i];
    if (inStr) { if (ch === '\\') i++; else if (ch === inStr) inStr = null; continue; }
    if (ch === "'" || ch === '"') { inStr = ch; continue; }
    if (ch === '{') { depth++; token = ''; continue; }
    if (ch === '}') { depth--; if (depth === 0) break; continue; }
    if (depth === 1) {
      if (/[a-z_]/.test(ch)) token += ch;
      else if (ch === ':' && token) { keys.push(token); token = ''; }
      else if (!/\s/.test(ch)) token = '';
    }
  }
  return keys;
}
t('total kasus unik = ' + T.total + ' (diagnostik ' + T.diagnostic + ', unit ' + T.unit + ', ujian ' + T.exam + ')', () => {
  assert.strictEqual(by(c => c.group === 'diagnostic').length, T.diagnostic);
  assert.strictEqual(by(c => c.group === 'unit').length, T.unit);
  assert.strictEqual(by(c => c.group === 'exam').length, T.exam);
  assert.strictEqual(cases.length, T.total);
});
t('12 unit terdaftar, masing-masing 5 kasus', () => {
  assert.strictEqual(Object.keys(D.units).length, 12);
  for (let n = 1; n <= 12; n++) assert.strictEqual(by(c => c.unit === n).length, 5, 'unit ' + n);
});
t('kasus unit: 42 bahasa Indonesia dan 18 bahasa Inggris', () => {
  assert.strictEqual(by(c => c.group === 'unit' && c.lang === 'id').length, 42);
  assert.strictEqual(by(c => c.group === 'unit' && c.lang === 'en').length, 18);
  assert.strictEqual(T.englishPerUnit.reduce((a, b) => a + b, 0), 18);
});
function abWinner(c) { const it = c.items.find(i => i.type === 'ab'); const acc = D.keys[c.id].items[it.id].accept[0]; return acc === 'tie' || acc === 'both_bad' ? acc : (c.candidates.findIndex(k => k.id === acc) === 0 ? 'A' : 'B'); }
t('A/B unit ≥ ' + T.abMinimum + ', pemenang di posisi A dan B, ≥ 2 setara, ≥ 2 keduanya tidak layak', () => {
  const w = ab.filter(c => c.group === 'unit').map(abWinner);
  assert.ok(w.length >= T.abMinimum, 'jumlah A/B unit: ' + w.length);
  assert.ok(w.filter(x => x === 'A').length >= 2 && w.filter(x => x === 'B').length >= 2, 'posisi pemenang kurang bervariasi');
  assert.ok(w.filter(x => x === 'tie').length >= 2, 'setara < 2');
  assert.ok(w.filter(x => x === 'both_bad').length >= 2, 'keduanya tidak layak < 2');
});
t('ujian: 12 kasus, satu per kompetensi unit (examUnit 1–12 unik), unit = null', () => {
  const ex = by(c => c.group === 'exam');
  assert.deepStrictEqual(ex.map(c => c.examUnit).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  ex.forEach(c => assert.strictEqual(c.unit, null, c.id));
});
t('setiap jenis tugas dan kategori kesalahan dikenal aplikasi (label TASK/CAT)', () => {
  const task = mapKeys('TASK'), cat = mapKeys('CAT');
  assert.ok(task.length >= 10 && cat.length >= 10, 'peta label tidak terbaca');
  cases.forEach(c => {
    assert.ok(task.includes(c.taskType), c.id + ': taskType ' + c.taskType);
    c.items.forEach(i => assert.ok(cat.includes(i.cat), c.id + '/' + i.id + ': cat ' + i.cat));
  });
});
t('portofolio dapat diisi: ada kasus klaim, revisi, kode, dan kalibrasi di unit', () => {
  ['klaim', 'revisi', 'kode', 'kalibrasi'].forEach(tt => assert.ok(by(c => c.group === 'unit' && c.taskType === tt).length >= 1, tt));
});

console.log(`\nTotal kasus tersedia: ${cases.length} (diagnostik ${by(c => c.group === 'diagnostic').length}, unit ${by(c => c.group === 'unit').length}, ujian ${by(c => c.group === 'exam').length})`);
console.log(`${pass} lulus, ${fail} gagal`);
process.exit(fail ? 1 : 0);
