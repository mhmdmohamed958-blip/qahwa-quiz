import { writeFileSync, mkdirSync } from 'node:fs';
import { RESULTS } from '../src/data.js';

const dir = new URL('../cards/', import.meta.url);
mkdirSync(dir, { recursive: true });

const CUP = `<svg viewBox="0 0 64 64"><path d="M11 24h34v12a17 17 0 0 1-17 17h0a17 17 0 0 1-17-17V24Z" fill="currentColor"/><path d="M45 28h5a8 8 0 0 1 0 16h-5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M19 12c0 4 4 4 4 8M29 9c0 4 4 4 4 8M39 12c0 4 4 4 4 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;

const css = `
@page { size: 1200px 630px; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body {
  background: #F7F1E8;
  background-image: radial-gradient(900px 500px at 88% 8%, #FBF3E6 0%, rgba(247,241,232,0) 60%);
  font-family: "Noto Kufi Arabic", "Noto Sans Arabic", sans-serif;
  color: #2A1A12; direction: rtl;
  display: flex; align-items: center; gap: 48px;
  padding: 66px 72px;
}
.text { flex: 1; display: flex; flex-direction: column; justify-content: center; }
.kicker { font-size: 27px; color: #8B7462; letter-spacing: .5px; margin-bottom: 14px; font-weight: 600; }
h1 { font-size: 90px; line-height: 1.42; font-weight: 800; letter-spacing: -1px; }
h1.small { font-size: 74px; line-height: 1.42; }
.tag { margin-top: 20px; font-size: 34px; font-weight: 600; color: #A85B2B; line-height: 1.5; }
.foot { position: absolute; bottom: 34px; right: 72px; font-size: 22px; color: #8B7462; font-family: "Noto Sans Arabic", sans-serif; }
.disc {
  width: 320px; height: 320px; border-radius: 50%; background: #EFDCC6;
  display: flex; align-items: center; justify-content: center; flex: none;
  box-shadow: 0 0 0 18px rgba(239,220,198,.45);
}
.disc svg { width: 190px; height: 190px; color: #A85B2B; }
.rule { width: 96px; height: 8px; border-radius: 99px; background: #C08A3E; margin: 26px 0 0; }
`;

function page(inner) {
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${inner}</body></html>`;
}

for (const r of RESULTS) {
  const html = page(`
    <div class="text">
      <div class="kicker">اختبار القهوة</div>
      <h1 class="${r.name.length > 12 ? 'small' : ''}">إنت شبه ${r.name}؟</h1>
      <div class="rule"></div>
      <div class="tag">${r.tag}</div>
    </div>
    <div class="disc">${CUP}</div>
    <div class="foot">اعمل الاختبار على <span dir="ltr">is.gd/qahwa</span></div>
  `);
  writeFileSync(new URL(`../cards/${r.slug}.html`, import.meta.url), html);
}

const cover = page(`
  <div class="text">
    <div class="kicker">٦ أسئلة · نص دقيقة</div>
    <h1 class="small">إنت شبه أنهي<br>نوع قهوة؟</h1>
    <div class="rule"></div>
    <div class="tag">اعمل الاختبار وشوف نتيجتك</div>
  </div>
  <div class="disc">${CUP}</div>
  <div class="foot"><span dir="ltr">is.gd/qahwa</span></div>
`);
writeFileSync(new URL('../cards/cover.html', import.meta.url), cover);

console.log('cards written:', RESULTS.length + 1);
