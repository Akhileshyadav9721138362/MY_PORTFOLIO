import { page } from './components.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

function initApp() {
  const root = document.getElementById('site-root');
  if (root && !root.children.length) {
    root.innerHTML = page();
  }

  // Skip link
  const skip = document.querySelector('.skip-link');
  if (skip) {
    skip.addEventListener('click', () => {
      const target = document.getElementById('main-content');
      if (target) target.focus();
    });
  }

  initScrollPop();
  initNav();
  initThemeToggle();
  initMobileMenu();
  initSkills();
  initGrid();
  initTilt();
}

/* --------------------------------------------------------------------------
   1. DYNAMIC SCROLL POP-UP ENTRANCE SYSTEM
   -------------------------------------------------------------------------- */
function initScrollPop() {
  document.documentElement.classList.add('js-ready');

  // Add stagger classes to multi-item containers
  document.querySelectorAll('.about-metadata, .contact-links, .section-heading, .contact-main, .hero-status ul').forEach((parent) => {
    Array.from(parent.children).forEach((child, index) => {
      child.classList.add(`stagger-${(index % 5) + 1}`);
    });
  });

  const selector = `
    .scroll-pop,
    .reveal,
    .section-heading > *,
    .about-body > *,
    .about-metadata > div,
    .project-card,
    .skills-console,
    .grid-visualization,
    .education-card,
    .education-note,
    .contact-main > *,
    .contact-links a
  `;

  const targets = document.querySelectorAll(selector);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    // Reveal top elements immediately
    if (rect.top < window.innerHeight - 20) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });
}

/* --------------------------------------------------------------------------
   2. STICKY NAVIGATION & ACTIVE SCROLL SPY
   -------------------------------------------------------------------------- */
function initNav() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.desktop-nav a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('is-scrolled');
    } else {
      header?.classList.remove('is-scrolled');
    }

    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${current}`);
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. THEME TOGGLE (DARK MODE & LIGHT MODE SWITCH WITH PERSISTENCE)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggles = document.querySelectorAll('.theme-toggle, .blueprint-toggle');
  
  // Check persisted preference or system preference
  const savedTheme = localStorage.getItem('ay-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const isDarkInitial = savedTheme === 'dark' || (!savedTheme && prefersDark);
  if (isDarkInitial) {
    document.body.classList.add('dark-mode');
  }

  toggles.forEach((b) => {
    b.setAttribute('aria-pressed', String(isDarkInitial));
    const label = b.querySelector('.theme-label');
    if (label) label.textContent = isDarkInitial ? 'Light Mode' : 'Dark Mode';
  });

  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-mode');
      localStorage.setItem('ay-theme', isDark ? 'dark' : 'light');
      
      toggles.forEach((b) => {
        b.setAttribute('aria-pressed', String(isDark));
        const label = b.querySelector('.theme-label');
        if (label) label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. MOBILE MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('[data-mobile-link]');

  toggle?.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    if (menu) menu.hidden = isOpen;
  });

  links.forEach((l) => {
    l.addEventListener('click', () => {
      toggle?.setAttribute('aria-expanded', 'false');
      if (menu) menu.hidden = true;
    });
  });
}

/* --------------------------------------------------------------------------
   5. SKILLS CONSOLE INTERACTION
   -------------------------------------------------------------------------- */
function initSkills() {
  const nodes = document.querySelectorAll('.skill-node');
  const info = document.querySelector('.skill-info');
  if (!info) return;

  nodes.forEach((node) => {
    const select = () => {
      nodes.forEach((n) => n.classList.remove('is-active'));
      node.classList.add('is-active');
      const skill = node.getAttribute('data-skill');
      const type = node.getAttribute('data-type');
      const detail = node.getAttribute('data-detail');
      info.innerHTML = `
        <span>Selected capability / ${type}</span>
        <h3>${skill}</h3>
        <p>${detail}</p>
        <small>NETWORK STATUS: ACTIVE</small>
      `;
    };

    node.addEventListener('mouseenter', select);
    node.addEventListener('focus', select);
    node.addEventListener('click', select);
  });
}

/* --------------------------------------------------------------------------
   6. POWER SYSTEMS GRID COMPONENT INTERACTION
   -------------------------------------------------------------------------- */
function initGrid() {
  const components = document.querySelectorAll('.grid-component');
  const info = document.querySelector('.grid-info');

  components.forEach((comp) => {
    const select = () => {
      components.forEach((c) => c.classList.remove('is-active'));
      comp.classList.add('is-active');
      const name = comp.getAttribute('data-component');
      const detail = comp.getAttribute('data-detail');
      if (info) {
        info.innerHTML = `
          <span>Component / overview</span>
          <b>${name}</b>
          <p>${detail}</p>
        `;
      }
    };

    comp.addEventListener('mouseenter', select);
    comp.addEventListener('focus', select);
    comp.addEventListener('click', select);
  });
}

/* --------------------------------------------------------------------------
   7. 3D CARD TILT & LIQUID SPRING MOTION
   -------------------------------------------------------------------------- */
function initTilt() {
  const tiltCards = document.querySelectorAll('[data-tilt], .project-card, .skills-console, .about-illustration, .hero-status');
  if (window.matchMedia('(pointer: coarse)').matches) return;

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
