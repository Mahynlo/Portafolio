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

  // Filtros y búsqueda de proyectos combinados
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const searchInput = document.getElementById('project-search');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const emptyState = document.getElementById('projects-empty-state');
  const counterSpan = document.getElementById('visible-projects-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  let activeCategory = 'all';
  let searchQuery = '';

  function updateProjectsView() {
    let visibleCount = 0;
    const query = searchQuery.trim().toLowerCase();

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const searchData = (card.dataset.search || '').toLowerCase();

      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesSearch = query === '' || searchData.includes(query);

      const isVisible = matchesCategory && matchesSearch;
      card.classList.toggle('hidden', !isVisible);
      if (isVisible) visibleCount++;
    });

    if (counterSpan) {
      counterSpan.textContent = String(visibleCount);
    }

    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleCount > 0);
      emptyState.classList.toggle('flex', visibleCount === 0);
    }

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', query === '');
      clearSearchBtn.classList.toggle('flex', query !== '');
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      updateProjectsView();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateProjectsView();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
        searchInput.focus();
        updateProjectsView();
      }
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
      updateProjectsView();
    });
  }

  // Modales de detalles de proyectos
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-modal]');
    if (openBtn) {
      const modalId = openBtn.dataset.openModal;
      const dialog = document.getElementById(modalId);
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const dialog = closeBtn.closest('dialog');
      if (dialog) dialog.close();
      return;
    }

    // Cerrar al hacer clic en el backdrop fuera del contenido del dialog
    if (e.target.tagName === 'DIALOG' && e.target.classList.contains('project-detail-dialog')) {
      const rect = e.target.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        e.target.close();
      }
    }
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
