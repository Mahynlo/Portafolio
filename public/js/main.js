(function () {
  'use strict';

  // Menú móvil
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', isOpen);
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    });

    // Cerrar menú al hacer clic en un enlace
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  // Filtros de proyectos
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.dataset.active = 'false');
      btn.dataset.active = 'true';

      projectCards.forEach(card => {
        const category = card.dataset.category;
        const matches = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // Tema claro/oscuro
  const themeToggle = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });
  }

  // Revelar elementos al hacer scroll
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealElements.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // Efecto sutil de brillo que sigue al ratón en el hero
  const hero = document.getElementById('inicio');
  const cursorGlow = document.getElementById('cursor-glow');
  const isPointerCoarse = window.matchMedia('(pointer: coarse)').matches;

  if (hero && cursorGlow && !prefersReducedMotion && !isPointerCoarse) {
    function moveGlow(x, y) {
      const rect = hero.getBoundingClientRect();
      const glowX = x - rect.left - cursorGlow.offsetWidth / 2;
      const glowY = y - rect.top - cursorGlow.offsetHeight / 2;
      cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px)`;
    }

    hero.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '0.15';
      moveGlow(e.clientX, e.clientY);
    });

    hero.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  // Resaltar enlace del navbar según la sección visible
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('a.nav-link');

  function setActiveNav(id) {
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  function updateActiveOnScroll() {
    const header = document.querySelector('header');
    const offset = (header ? header.getBoundingClientRect().height : 0) + 48;
    let currentId = '';

    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= offset) {
        currentId = section.id;
      }
    });

    setActiveNav(currentId || 'inicio');
  }

  if (sections.length && navLinks.length) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    });
    updateActiveOnScroll();
  }
})();
