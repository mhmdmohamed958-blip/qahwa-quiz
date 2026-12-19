import { RESULTS } from './data.js';
import { CSS } from './style.js';

const bySlug = Object.fromEntries(RESULTS.map(r => [r.slug, r]));

const CUP = `<svg class="cup" viewBox="0 0 64 64" aria-hidden="true"><path d="M11 24h34v12a17 17 0 0 1-17 17h0a17 17 0 0 1-17-17V24Z" fill="currentColor"/><path d="M45 28h5a8 8 0 0 1 0 16h-5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M19 12c0 4 4 4 4 8M29 9c0 4 4 4 4 8M39 12c0 4 4 4 4 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function resultPage(r, origin) {
  const title = `إنت شبه ${r.name}`;
  const image = `${origin}/img/${r.slug}.png`;
  const shareText = r.share;
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} — اختبار القهوة</title>
<meta name="description" content="${esc(r.tag)}. ${esc(r.desc.slice(0, 90))}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="اختبار القهوة">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(r.tag)} — اعمل اختبار القهوة في نص دقيقة وشوف إنت شبه أنهي نوع.">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(r.tag)} — اعمل اختبار القهوة في نص دقيقة وشوف إنت شبه أنهي نوع.">
<meta name="twitter:image" content="${esc(image)}">
<meta name="theme-color" content="#F7F1E8">
<link rel="icon" href="/img/icon.svg" type="image/svg+xml">
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
  <div class="brand">
    <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M11 24h34v12a17 17 0 0 1-17 17h0a17 17 0 0 1-17-17V24Z" fill="currentColor"/><path d="M45 28h5a8 8 0 0 1 0 16h-5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M19 12c0 4 4 4 4 8M29 9c0 4 4 4 4 8M39 12c0 4 4 4 4 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <span>اختبار القهوة</span>
  </div>
  <div class="result">
    ${CUP}
    <div class="kicker">نتيجة صاحب اللينك</div>
    <h1>${esc(title)}</h1>
    <div class="tag">${esc(r.tag)}</div>
    <p class="desc">${esc(r.desc)}</p>
    <div class="tipbox"><b>نصيحة:</b> ${esc(r.tip)}</div>
  </div>
  <a class="btn wide" href="/">اعمل الاختبار إنت كمان</a>
  <div class="share">
    <div class="lbl">إنت شبه إيه؟ شارك نتيجتك إنت كمان:</div>
    <div class="sharerow">
      <a class="btn wa" id="shwa" href="#" rel="nofollow">واتساب</a>
      <a class="btn fb" id="shfb" href="#" rel="nofollow">فيسبوك</a>
      <button class="btn cp" id="shcp" type="button">نسخ اللينك</button>
    </div>
  </div>
  <p class="note">نموذج تجريبي — لسه تحت التجربة.</p>
  <div class="foot">اختبار القهوة</div>
</div>
<div class="toast" id="toast">اتنسخ اللينك</div>
<script>
var LINK = location.origin + '/';
var TEXT = ${JSON.stringify(shareText)};
document.getElementById('shwa').href = 'https://wa.me/?text=' + encodeURIComponent(TEXT + ' ' + LINK);
document.getElementById('shfb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(LINK);
document.getElementById('shcp').onclick = async function(){
  try { await navigator.clipboard.writeText(LINK); }
  catch(e){ var t=document.createElement('textarea'); t.value=LINK; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  var toast = document.getElementById('toast'); toast.classList.add('on'); setTimeout(function(){ toast.classList.remove('on'); }, 1600);
};
</script>
</body>
</html>`;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/r' || path === '/r/') {
      return Response.redirect(url.origin + '/', 302);
    }

    if (path.startsWith('/r/')) {
      const parts = path.slice(3).split('/').filter(Boolean);
      const slug = decodeURIComponent(parts[0] || '').toLowerCase();
      const r = bySlug[slug];
      if (!r) return Response.redirect(url.origin + '/', 302);
      return new Response(resultPage(r, url.origin), {
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'public, max-age=600',
          'x-content-type-options': 'nosniff'
        }
      });
    }

    return new Response('الصفحة مش موجودة. <a href="/">ارجع للاختبار</a>', {
      status: 404,
      headers: { 'content-type': 'text/html; charset=utf-8' }
    });
  }
};
