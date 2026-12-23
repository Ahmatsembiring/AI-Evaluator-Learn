/* Menjalankan tests/ui-test.html di Chrome/Edge headless dalam tiga proses browser terpisah.
 * Fase 1 dan 2 memakai profil yang sama → menguji muat ulang sungguhan (draf, urutan, progres).
 * Jalankan: node tests/run-ui.js
 */
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);
const browser = candidates.find(p => fs.existsSync(p));
if (!browser) { console.error('Chrome/Edge tidak ditemukan. Set CHROME_PATH.'); process.exit(2); }

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'ailab-ui-'));
const page = 'file:///' + path.resolve(__dirname, 'ui-test.html').replace(/\\/g, '/');

function run(phase, freshProfile) {
  const dir = freshProfile ? fs.mkdtempSync(path.join(os.tmpdir(), 'ailab-ui-')) : profile;
  const out = execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--user-data-dir=' + dir, '--virtual-time-budget=30000', '--dump-dom', page + '?phase=' + phase
  ], { stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8', maxBuffer: 50 * 1024 * 1024, timeout: 120000 });
  const m = out.replace(/\r/g, '').match(/UI-RESULTS-BEGIN\n([\s\S]*?)\nUI-RESULTS-END/);
  if (!m) return { lines: ['FAIL fase ' + phase + ': hasil tidak ditemukan (skrip tidak selesai)'], fail: 1 };
  const lines = m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').split('\n');
  return { lines, fail: lines.filter(l => l.startsWith('FAIL')).length };
}

let totalFail = 0;
[['1', false], ['2', false], ['blocked', true]].forEach(([p, fresh]) => {
  console.log('\n== Fase ' + p + (fresh ? ' (profil baru)' : ' (profil sama)') + ' ==');
  const r = run(p, fresh);
  r.lines.forEach(l => console.log('  ' + l));
  totalFail += r.fail;
});
console.log(totalFail ? `\n${totalFail} tes UI gagal` : '\nSemua tes UI lulus');
process.exit(totalFail ? 1 : 0);
