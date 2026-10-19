(function () {
  'use strict';

  // Menú móvil
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const setMenuOpen = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };

    menuToggle.addEventListener('click', () => {
      setMenuOpen(mobileMenu.classList.contains('hidden'));
    });

    // Cerrar menú al hacer clic en un enlace, con Escape o al pasar a escritorio
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
      if (e.matches) setMenuOpen(false);
    });
  }

  // Filtros de proyectos
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));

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
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Sin almacenamiento disponible: el tema se aplica solo en esta visita.
    }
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
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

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
