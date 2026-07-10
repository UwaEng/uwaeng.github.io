// ─── horizontal scroll buttons ───
const container = document.getElementById('scrollContainer');
document.querySelectorAll('.scroll-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const dir = btn.classList.contains('left') ? -1 : 1;
    container.scrollBy({ left: dir * 500, behavior: 'smooth' });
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
