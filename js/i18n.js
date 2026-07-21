var i18n = { en: {}, zh: {} };

function getLang() {
  try { var v = localStorage.getItem('uwaeng-lang'); if (v) return v; } catch(e) {}
  try {
    var c = document.cookie.match(/(?:^|; )uwaeng-lang=([^;]+)/);
    if (c) return c[1];
  } catch(e) {}
  return navigator.language && navigator.language.startsWith('zh') ? 'zh' : 'en';
}

function setLang(lang) {
  try { localStorage.setItem('uwaeng-lang', lang); } catch(e) {}
  try { document.cookie = 'uwaeng-lang=' + lang + ';path=/;max-age=31536000'; } catch(e) {}
}

var currentLang = getLang();

function applyLang(lang) {
  const dict = i18n[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (el.tagName === 'TITLE') {
        document.title = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (dict[key] !== undefined) el.alt = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });
  document.getElementById('langToggle').textContent = lang === 'en' ? '\u4e2d' : 'EN';
  setLang(lang);
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyLang(currentLang);
});
