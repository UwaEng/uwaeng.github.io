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

// ─── intersection observer for reveals ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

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

  function getIcon() {
    const isDark = html.classList.contains('dark');
    const isLight = html.classList.contains('light');
    if (isDark) return '\uD83C\uDF19';
    if (isLight) return '\u2600\uFE0F';
    return '\u25D0';
  }

  function updateBtn() { btn.innerHTML = getIcon(); }

  function nextMode() {
    if (!html.classList.contains('dark') && !html.classList.contains('light')) {
      html.classList.add('dark');
    } else if (html.classList.contains('dark')) {
      html.classList.replace('dark', 'light');
    } else {
      html.classList.remove('light');
    }
    updateBtn();
  }

  btn.addEventListener('click', nextMode);
  updateBtn();

  prefersDark.addEventListener('change', () => {
    if (!html.classList.contains('dark') && !html.classList.contains('light')) {
      updateBtn();
    }
  });
})();

// ─── why-join grid spotlight ───
(function() {
  const section = document.getElementById('why-join');
  if (!section) return;
  section.addEventListener('mousemove', e => {
    const r = section.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
    const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
    section.style.setProperty('--mx', x + '%');
    section.style.setProperty('--my', y + '%');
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
