const i18n = {
  en: {
    'nav-projects': 'Projects',
    'nav-join': 'Why Join',
    'nav-contact': 'Contact',
    'hero-sub': 'PKUS Underwater Engineering Club',
    'hero-tagline': 'Explore \u00b7 Build \u00b7 Dive',
    'hero-btn': 'Join Us',
    'projects-title': 'Projects',
    'proj-1-title': 'JS-01',
    'proj-1-desc': 'proj1 desc',
    'proj-2-title': 'proj2',
    'proj-2-desc': 'proj2 desc',
    'proj-3-title': 'proj3',
    'proj-3-desc': 'proj3 desc',
    'proj-4-title': 'proj4',
    'proj-4-desc': 'proj4 desc',
    'join-title': 'Why Join?',
    'join-1-title': 'join1 title',
    'join-1-desc': 'join1 desc',
    'join-2-title': 'join2 title',
    'join-2-desc': 'join2 desc',
    'join-3-title': 'join3 title',
    'join-3-desc': 'join3 desc',
    'footer-about': 'About',
    'footer-projects': 'Projects',
    'footer-join': 'Join',
    'page-title': 'UwaEng - Underwater Engineering Club - PKUS',
    'footer-copy': '2026 PKUS UwaEng - Underwater Engineering Club',
    'link-yuque': 'Yuque',
  },
  zh: {
    'nav-projects': '\u9879\u76ee',
    'nav-join': '\u52a0\u5165',
    'nav-contact': '\u8054\u7cfb',
    'hero-sub': '\u5317\u5927\u9644\u4e2d \u6c34\u4e0b\u5de5\u7a0b\u793e',
    'hero-tagline': '\u63a2\u7d22 \u00b7 \u6784\u5efa \u00b7 \u6f5c\u6c34',
    'hero-btn': '\u52a0\u5165\u6211\u4eec',
    'projects-title': '\u9879\u76ee',
    'proj-1-title': 'JS-01',
    'proj-1-desc': 'p1\u63cf\u8ff0',
    'proj-2-title': 'p2\u6807\u9898',
    'proj-2-desc': 'p2\u63cf\u8ff0',
    'proj-3-title': 'p3\u6807\u9898',
    'proj-3-desc': 'p3\u63cf\u8ff0',
    'proj-4-title': 'p4\u6807\u9898',
    'proj-4-desc': 'p4\u63cf\u8ff0',
    'join-title': '\u4e3a\u4ec0\u4e48\u52a0\u5165\uff1f',
    'join-1-title': 'j1\u6807\u9898',
    'join-1-desc': 'j1\u63cf\u8ff0',
    'join-2-title': 'j2\u6807\u9898',
    'join-2-desc': 'j2\u63cf\u8ff0',
    'join-3-title': 'j3\u6807\u9898',
    'join-3-desc': 'j3\u63cf\u8ff0',
    'footer-about': '\u5173\u4e8e',
    'footer-projects': '\u9879\u76ee',
    'footer-join': '\u52a0\u5165',
    'page-title': 'UwaEng - \u6c34\u4e0b\u5de5\u7a0b\u4ff1\u4e50\u90e8 - \u5317\u5927\u9644\u4e2d',
    'footer-copy': '2026 \u5317\u5927\u9644\u4e2d UwaEng - \u6c34\u4e0b\u5de5\u7a0b\u793e',
    'link-yuque': '\u8bed\u96c0',
  },
};

let currentLang = localStorage.getItem('uwaeng-lang');
if (!currentLang) {
  currentLang = navigator.language && navigator.language.startsWith('zh') ? 'zh' : 'zh';
}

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
  document.getElementById('langToggle').textContent = lang === 'en' ? '\u4e2d' : 'EN';
  localStorage.setItem('uwaeng-lang', lang);
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyLang(currentLang);
});

applyLang(currentLang);
