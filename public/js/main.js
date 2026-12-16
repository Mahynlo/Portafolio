(function () {
  'use strict';

  // Filtros y búsqueda de expedientes combinados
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
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesSearch = query === '' || (card.dataset.search || '').includes(query);
      const isVisible = matchesCategory && matchesSearch;
      card.hidden = !isVisible;
      if (isVisible) visibleCount++;
    });

    if (counterSpan) counterSpan.textContent = String(visibleCount);
    if (emptyState) emptyState.hidden = visibleCount > 0;
    if (clearSearchBtn) clearSearchBtn.hidden = query === '';
  }

  function setCategory(value) {
    activeCategory = value;
    filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.filter || 'all');
      updateProjectsView();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateProjectsView();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchInput.focus();
      updateProjectsView();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      setCategory('all');
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      updateProjectsView();
    });
  }

  // Modales de expediente
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-modal]');
    if (openBtn) {
      const dialog = document.getElementById(openBtn.dataset.openModal);
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const dialog = closeBtn.closest('dialog');
      if (dialog) dialog.close();
      return;
    }

    // Cerrar al hacer clic en el fondo, fuera del contenido del dialog
    if (e.target.tagName === 'DIALOG' && e.target.classList.contains('project-detail-dialog')) {
      const rect = e.target.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY && e.clientY <= rect.bottom &&
        rect.left <= e.clientX && e.clientX <= rect.right;
      if (!inside) e.target.close();
    }
  });

  // Revelar secciones al hacer scroll
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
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

  // Resaltar el enlace del menú según la sección visible
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('a.nav-link');

  function updateActiveOnScroll() {
    const header = document.querySelector('header');
    const offset = (header ? header.getBoundingClientRect().height : 0) + 48;
    let currentId = '';

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= offset) currentId = section.id;
    });

    // Al llegar al final de la página, marca la última sección.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && sections.length) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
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
    }, { passive: true });
    updateActiveOnScroll();
  }
})();
