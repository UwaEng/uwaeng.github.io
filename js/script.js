// ─── horizontal scroll buttons ───
const container = document.getElementById('scrollContainer');
document.querySelectorAll('.scroll-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const dir = btn.classList.contains('left') ? -1 : 1;
    container.scrollBy({ left: dir * 500, behavior: 'smooth' });
  });
});

// ─── project card click ───
document.querySelectorAll('.project-card[data-href]').forEach(card => {
  card.addEventListener('click', () => {
    location.href = card.dataset.href;
  });
});

// ─── hero dim on scroll ───
(function() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const dimmer = hero.querySelector('.hero-dimmer');
  const content = document.getElementById('heroContent');

  function onScroll() {
    const rect = hero.getBoundingClientRect();
    const scrolled = -rect.top;
    const progress = Math.min(Math.max(scrolled / rect.height, 0), 1);
    const dim = progress * 0.7;
    dimmer.style.opacity = dim;
    content.style.transform = `scale(${1 - progress * 0.05})`;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ─── theme toggle ───
(function() {
  const btn = document.getElementById('themeToggle');
  const html = document.documentElement;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getTheme() {
    try { var v = localStorage.getItem('uwaeng-theme'); if (v) return v; } catch(e) {}
    try {
      var c = document.cookie.match(/(?:^|; )uwaeng-theme=([^;]+)/);
      if (c) return c[1];
    } catch(e) {}
    return 'auto';
  }

  function setTheme(theme) {
    try { localStorage.setItem('uwaeng-theme', theme); } catch(e) {}
    try { document.cookie = 'uwaeng-theme=' + theme + ';path=/;max-age=31536000'; } catch(e) {}
  }

  function applyTheme(theme) {
    html.classList.remove('dark', 'light');
    if (theme === 'dark') html.classList.add('dark');
    else if (theme === 'light') html.classList.add('light');
    updateBtn();
    setTheme(theme);
  }

  function getIcon() {
    const isDark = html.classList.contains('dark');
    const isLight = html.classList.contains('light');
    if (isDark) return '\uD83C\uDF19';
    if (isLight) return '\u2600\uFE0F';
    return '\u25D0';
  }

  function updateBtn() { btn.innerHTML = getIcon(); }

  applyTheme(getTheme());

  btn.addEventListener('click', () => {
    const current = getTheme();
    const next = current === 'auto' ? 'dark' : current === 'dark' ? 'light' : 'auto';
    applyTheme(next);
  });

  prefersDark.addEventListener('change', () => {
    if (getTheme() === 'auto') updateBtn();
  });
})();

// ─── join panel full-screen animations ───
(function() {
  const panels = document.querySelectorAll('.join-panel');
  if (!panels.length) return;

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const panel = entry.target;
      if (panel.dataset.animated) return;
      panel.dataset.animated = 'true';

      panel.classList.add('visible');
      const reveals = panel.querySelectorAll('.join-reveal');
      reveals.forEach((el, i) => {
        el.style.transitionDelay = `${0.3 + i * 0.15}s`;
        el.classList.add('visible');
      });
    });
  }, { threshold: 0 });
  panels.forEach(p => animObserver.observe(p));

})();
