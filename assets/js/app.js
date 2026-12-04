(() => {
  'use strict';

  const root = document.documentElement;
  const STORAGE_KEY = 'gs-theme';
  const COOKIE_KEY = 'theme';

  const readCookie = (name) => {
    const entry = document.cookie
      .split(';')
      .map((item) => item.trim())
      .find((item) => item.startsWith(`${name}=`));
    return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
  };

  const writeCookie = (name, value) => {
    document.cookie = `${name}=${value}; path=/; max-age=31536000; SameSite=Lax`;
  };

  const urlTheme = (() => {
    const value = new URLSearchParams(location.search).get('theme');
    return value === 'light' || value === 'dark' ? value : null;
  })();

  const storedTheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      if (value === 'light' || value === 'dark') return value;
    } catch (error) {

    }
    const cookie = readCookie(COOKIE_KEY);
    return cookie === 'light' || cookie === 'dark' ? cookie : null;
  };

  const systemTheme = () =>
    window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

  const applyTheme = (theme) => {
    root.classList.toggle('light-mode', theme === 'light');
    root.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute(
        'content',
        theme === 'light' ? '#fdf8f2' : '#121316'
      );
    }
    document.querySelectorAll('[data-theme-icon], #themeIcon').forEach((icon) => {
      icon.textContent = theme === 'light' ? 'dark_mode' : 'light_mode';
    });
    document.querySelectorAll('[data-theme-toggle], #themeToggleBtn').forEach((button) => {
      button.setAttribute(
        'aria-label',
        theme === 'light' ? '切换到深色主题' : '切换到浅色主题'
      );
      button.setAttribute('aria-pressed', String(theme === 'light'));
    });
  };

  applyTheme(urlTheme || storedTheme() || systemTheme());

  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {

    if (!urlTheme && !storedTheme()) applyTheme(event.matches ? 'light' : 'dark');
  });

  document.querySelectorAll('[data-theme-toggle], #themeToggleBtn').forEach((button) => {
    button.addEventListener('click', () => {
      const next = root.classList.contains('light-mode') ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {

      }
      writeCookie(COOKIE_KEY, next);
    });
  });

  const currentPage = document.body.dataset.page ||
    (location.pathname.split('/').pop() || 'home.html').replace(/\.html$/, '');

  const fabMenu = document.getElementById('fabMenu');
  const menuBtn = document.getElementById('menuBtn');

  if (fabMenu && menuBtn) {
    const icon = menuBtn.querySelector('.material-symbols-outlined');

    const setMenuOpen = (open) => {
      fabMenu.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '收起快捷导航' : '打开快捷导航');
      if (icon) icon.textContent = open ? 'close' : 'menu';
    };

    menuBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenuOpen(!fabMenu.classList.contains('open'));
    });

    document.addEventListener('click', (event) => {
      if (fabMenu.classList.contains('open') && !fabMenu.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && fabMenu.classList.contains('open')) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    fabMenu.querySelectorAll('.fab-menu__item').forEach((item) => {
      const isActive = item.dataset.nav === currentPage;
      item.classList.toggle('active', isActive);
      if (isActive) item.setAttribute('aria-current', 'page');
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const buttonSelector = 'button, .btn, [class^="btn--"], [class*=" btn--"], .btn-filled, .btn-outlined, .btn-detail, .btn-download, .btn-done, .icon-btn, .notification-link, .chip';
  document.querySelectorAll(buttonSelector).forEach((el) => {
    el.classList.add('ripple-surface');
  });

  const cardSelector = '.card, .search-card, .countdown-card, .notification-card, .disclaimer-card, .info-card, .join-card, .project-card, .member-card, .meta-card, .app-item-card, .feature-card, .turn-card, .swatch, .demo-box, .doc-section, .doc-card, .doc-stat';
  document.querySelectorAll(cardSelector).forEach((el) => {
    el.classList.add('ripple-surface', 'ripple-passive');
  });

  if (!reducedMotion) {
    document.addEventListener('pointerdown', (event) => {
      const surface = event.target.closest('.ripple-surface');
      if (!surface || surface.disabled) return;

      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const size = Math.max(rect.width, rect.height) * 1.25;
      const wave = document.createElement('span');
      wave.className = 'ripple';
      wave.style.width = wave.style.height = `${size}px`;
      wave.style.left = `${event.clientX - rect.left - size / 2}px`;
      wave.style.top = `${event.clientY - rect.top - size / 2}px`;
      surface.appendChild(wave);
      setTimeout(() => wave.remove(), 900);
    });
  }

  const isEditable = (el) => el && el.closest('input, textarea, select, [contenteditable="true"]');

  document.addEventListener('contextmenu', (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault();
  });

  document.addEventListener('copy', (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault();
  });

  document.addEventListener('dragstart', (event) => {
    event.preventDefault();
  });

  document.addEventListener('selectstart', (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault();
  });
})();
