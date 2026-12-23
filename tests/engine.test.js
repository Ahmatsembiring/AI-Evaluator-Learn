/* Tes mesin logika. Jalankan: node tests/engine.test.js */
'use strict';
const assert = require('assert');
const LAB = require('../js/engine.js');

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('  ✓ ' + name); }
  catch (e) { fail++; console.log('  ✗ ' + name + '\n    ' + e.message); }
}

const caseA = { id: 'U01-01', items: [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }] };
const keyA = { items: { a: { accept: ['1'] }, b: { accept: ['2'] }, c: { accept: ['3'] }, d: { accept: ['4'] } } };
const caseB = { id: 'U01-02', items: [{ id: 'x' }, { id: 'y' }] };
const keyB = { items: { x: { accept: ['k1'] }, y: { accept: ['tie', 'k2'] } } };

console.log('Perhitungan nilai');
t('contoh spesifikasi: 3/4 = 75%, 2/2 = 100%, rata-rata 87,5%', () => {
  const r1 = LAB.scoreAnswers(caseA, keyA, { a: '1', b: '2', c: '3', d: '1' });
  const r2 = LAB.scoreAnswers(caseB, keyB, { x: 'k1', y: 'k2' });
  assert.strictEqual(r1.score, 75);
  assert.strictEqual(r2.score, 100);
  assert.strictEqual(LAB.mean([r1.score, r2.score]), 87.5);
  assert.strictEqual(LAB.formatPct(87.5), '87,5%');
});
t('himpunan jawaban alternatif diterima', () => {
  assert.strictEqual(LAB.scoreAnswers(caseB, keyB, { x: 'k1', y: 'tie' }).score, 100);
});
t('butir nonaktif keluar dari penyebut', () => {
  const k = JSON.parse(JSON.stringify(keyA)); k.items.d.active = false;
  const r = LAB.scoreAnswers(caseA, k, { a: '1', b: '2', c: '0' });
  assert.strictEqual(r.total, 3); assert.strictEqual(r.matched, 2);
  assert.strictEqual(r.perItem.d.scored, false);
});
t('N/A dinilai sebagai pilihan bila masuk kunci', () => {
  const c = { items: [{ id: 'n' }] };
  assert.strictEqual(LAB.scoreAnswers(c, { items: { n: { accept: ['na'] } } }, { n: 'na' }).score, 100);
  assert.strictEqual(LAB.scoreAnswers(c, { items: { n: { accept: ['na'] } } }, { n: '4' }).score, 0);
});
t('skor 4 untuk respons buruk menghasilkan kecocokan 0 pada butir itu', () => {
  const c = { items: [{ id: 's' }] };
  assert.strictEqual(LAB.scoreAnswers(c, { items: { s: { accept: ['1'] } } }, { s: '4' }).perItem.s.match, 0);
});
t('hasil menyimpan salinan kunci (riwayat tidak berubah bila kunci diubah)', () => {
  const k = JSON.parse(JSON.stringify(keyB));
  const r = LAB.scoreAnswers(caseB, k, { x: 'k1', y: 'k2' });
  k.items.x.accept = ['k2'];
  assert.deepStrictEqual(r.perItem.x.accept, ['k1']);
});
t('tanpa data → "Belum dinilai"', () => {
  assert.strictEqual(LAB.mean([]), null);
  assert.strictEqual(LAB.formatPct(null), 'Belum dinilai');
});
t('summarize memisahkan percobaan pertama dan terbaru', () => {
  const st = LAB.newState();
  st.attempts['U01-01'] = [{ result: { score: 50 } }, { result: { score: 100 } }];
  st.attempts['U01-02'] = [{ result: { score: 100 } }];
  const s = LAB.summarize(st, ['U01-01', 'U01-02', 'U01-03']);
  assert.strictEqual(s.done, 2); assert.strictEqual(s.total, 3);
  assert.strictEqual(s.firstAvg, 75); assert.strictEqual(s.latestAvg, 100);
});

console.log('Kelengkapan isian');
t('isian kosong terdeteksi, termasuk teks berisi spasi saja', () => {
  const c = { items: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B', required: false }], free: [{ id: 'r', label: 'Alasan' }, { id: 'o', label: 'Opsional', required: false }] };
  const m = LAB.missingFields(c, { answers: { a: '' }, free: { r: '   ' }, evidence: '', confidence: '' });
  assert.deepStrictEqual(m.map(x => x.id), ['item-a', 'free-r', 'evidence', 'confidence']);
  assert.strictEqual(LAB.missingFields(c, { answers: { a: '1' }, free: { r: 'x' }, evidence: 'y', confidence: 'tinggi' }).length, 0);
});

console.log('Urutan A/B');
t('label posisi mengikuti urutan, kunci mengikuti isi', () => {
  assert.strictEqual(LAB.positionLabel(['k1', 'k2'], 'k2'), 'Respons B');
  assert.strictEqual(LAB.positionLabel(['k2', 'k1'], 'k2'), 'Respons A');
  assert.deepStrictEqual(LAB.reverseOrder(['k1', 'k2']), ['k2', 'k1']);
  assert.strictEqual(LAB.fillCandidateRefs('Pilih {k2}, bukan {k1}.', ['k2', 'k1']), 'Pilih Respons A, bukan Respons B.');
  // jawaban disimpan sebagai ID asli → nilai sama di kedua urutan
  const c = { items: [{ id: 'v' }] }, k = { items: { v: { accept: ['k2'] } } };
  assert.strictEqual(LAB.scoreAnswers(c, k, { v: 'k2' }).score, 100);
});

console.log('CSV');
t('koma, kutip, baris baru, dan rumus ditangani', () => {
  assert.strictEqual(LAB.csvCell('a,b'), '"a,b"');
  assert.strictEqual(LAB.csvCell('kata "kutip"'), '"kata ""kutip"""');
  assert.strictEqual(LAB.csvCell('baris1\nbaris2'), '"baris1\nbaris2"');
  assert.strictEqual(LAB.csvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.strictEqual(LAB.csvCell('+62 812'), "'+62 812");
  assert.strictEqual(LAB.csvCell('@cmd'), "'@cmd");
  assert.strictEqual(LAB.csvCell('-1+2'), "'-1+2");
  assert.strictEqual(LAB.csvCell(-5), '-5');
  assert.strictEqual(LAB.csvCell('=a,"b"'), '"\'=a,""b"""');
  assert.strictEqual(LAB.csvCell('a;b', ';'), '"a;b"');
  assert.strictEqual(LAB.csvCell(null), '');
});
t('toCSV memakai CRLF dan pemisah yang dipilih', () => {
  assert.strictEqual(LAB.toCSV([['a', 'b'], [1, 'x;y']], ';'), 'a;b\r\n1;"x;y"\r\n');
});

console.log('Validasi cadangan');
const known = ['DX-01', 'U01-01'];
function goodBackup() {
  const st = LAB.newState();
  st.attempts['DX-01'] = [{ n: 1, answers: { i1: 'wajib' }, submittedAt: '2026-01-01T00:00:00Z', result: { matched: 1, total: 1, score: 100, perItem: {} }, order: ['k1'] }];
  st.drafts['U01-01'] = { answers: {}, order: ['k1'] };
  return LAB.makeBackup(st);
}
t('cadangan sah lolos dengan ringkasan', () => {
  const v = LAB.validateBackup(goodBackup(), known);
  assert.ok(v.ok, v.errors.join('; '));
  assert.strictEqual(v.summary.attempts, 1); assert.strictEqual(v.summary.drafts, 1);
});
t('bukan objek / skema salah / versi lebih baru ditolak', () => {
  assert.ok(!LAB.validateBackup(null, known).ok);
  assert.ok(!LAB.validateBackup([], known).ok);
  const b = goodBackup(); b.schema = 'lain'; assert.ok(!LAB.validateBackup(b, known).ok);
  const c = goodBackup(); c.schemaVersion = 99; assert.ok(!LAB.validateBackup(c, known).ok);
});
t('ID tidak sah dan percobaan rusak ditolak', () => {
  const b = goodBackup(); b.state.attempts['XX-99'] = []; assert.ok(!LAB.validateBackup(b, known).ok);
  const c = goodBackup(); c.state.attempts['DX-01'][0].result = null; assert.ok(!LAB.validateBackup(c, known).ok);
  const d = goodBackup(); d.state.attempts['DX-01'] = 'rusak'; assert.ok(!LAB.validateBackup(d, known).ok);
  const e = goodBackup(); delete e.state.held; assert.ok(!LAB.validateBackup(e, known).ok);
});
t('ID sah yang belum tersedia → peringatan, bukan kegagalan', () => {
  const b = goodBackup(); b.state.attempts['U05-03'] = [];
  const v = LAB.validateBackup(b, known);
  assert.ok(v.ok); assert.strictEqual(v.warnings.length, 1);
});
t('penghitung kata memisahkan berdasarkan spasi', () => {
  assert.strictEqual(LAB.countWords('Mulai Senin, setiap kelompok dapat memesan ruang diskusi melalui portal kampus maksimal 90 menit per hari.'), 16);
  assert.strictEqual(LAB.countWords('  a\n\nb  c '), 3);
  assert.strictEqual(LAB.countWords(''), 0);
});

console.log(`\n${pass} lulus, ${fail} gagal`);
process.exit(fail ? 1 : 0);
