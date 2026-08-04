import { translations } from '../i18n/translations';

function readStore(key: string): string {
  try {
    const v = localStorage.getItem(key);
    if (v) return v;
  } catch (e) {}
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${key}=([^;]+)`));
    return m ? m[1] : '';
  } catch (e) {}
  return '';
}

function writeStore(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch (e) {}
  try { document.cookie = `${key}=${value};path=/;max-age=31536000`; } catch (e) {}
}

// ─── text ───
function applyI18n() {
  const dict = translations.zh as Record<string, string>;
  document.documentElement.lang = 'zh';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key] !== undefined) {
      if (el.tagName === 'TITLE') document.title = dict[key];
      else el.textContent = dict[key];
    }
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (key && dict[key] !== undefined) (el as HTMLElement).setAttribute('alt', dict[key]);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key && dict[key] !== undefined) (el as HTMLElement).setAttribute('aria-label', dict[key]);
  });
}

function initI18n() {
  applyI18n();
}

// ─── theme ───
function initTheme() {
  const btn = document.getElementById('themeToggle');
  const html = document.documentElement;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const readTheme = () => {
    const v = readStore('uwaeng-theme');
    return v === 'dark' || v === 'light' || v === 'auto' ? v : 'auto';
  };
  const applyTheme = (theme: string) => {
    html.classList.remove('dark', 'light');
    if (theme === 'dark') html.classList.add('dark');
    else if (theme === 'light') html.classList.add('light');
    else if (prefersDark.matches) html.classList.add('dark');
    btn!.innerHTML =
      theme === 'dark' ? '\u{1F319}' : theme === 'light' ? '\u2600\uFE0F' : '\u25D0';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', html.classList.contains('dark') ? '#1a1c1e' : '#0b1a2e');
    writeStore('uwaeng-theme', theme);
  };

  applyTheme(readTheme());
  btn?.addEventListener('click', () => {
    const next = readTheme() === 'auto' ? 'dark' : readTheme() === 'dark' ? 'light' : 'auto';
    applyTheme(next);
  });
  prefersDark.addEventListener('change', () => {
    if (readTheme() === 'auto') applyTheme('auto');
  });
}

// ─── site interactions ───
function initSiteInteractions() {
  const container = document.getElementById('scrollContainer');
  if (container) {
    document.querySelectorAll('.scroll-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = btn.classList.contains('left') ? -1 : 1;
        container.scrollBy({ left: dir * 500, behavior: 'smooth' });
      });
    });
  }

  const hero = document.getElementById('hero');
  if (hero) {
    const dimmer = hero.querySelector<HTMLElement>('.hero-dimmer');
    const content = document.getElementById('heroContent');
    let raf = 0;
    const read = () => {
      raf = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      if (dimmer) dimmer.style.opacity = String(progress * 0.7);
      if (content) content.style.transform = `scale(${1 - progress * 0.05})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    read();
  }

  const panels = document.querySelectorAll('.join-panel');
  if (panels.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const panel = entry.target as HTMLElement;
          if (!entry.isIntersecting || panel.dataset.animated) return;
          panel.dataset.animated = 'true';
          panel.classList.add('visible');
          panel.querySelectorAll<HTMLElement>('.join-reveal').forEach((el, i) => {
            el.style.transitionDelay = `${0.3 + i * 0.15}s`;
            el.classList.add('visible');
          });
        });
      },
      { threshold: 0 }
    );
    panels.forEach((p) => observer.observe(p));
  }
}

initI18n();
initTheme();
initSiteInteractions();
