(function () {
  'use strict';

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
  // true cuando el filtro viene del stack: compara el nombre exacto de la tecnología.
  let exactTech = false;

  function updateProjectsView() {
    let visibleCount = 0;
    const query = searchQuery.trim().toLowerCase();

    projectCards.forEach(card => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesSearch = query === '' || (exactTech
        ? (card.dataset.techs || '').split('|').includes(query)
        : (card.dataset.search || '').includes(query));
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
      exactTech = false;
      updateProjectsView();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      exactTech = false;
      searchInput.focus();
      updateProjectsView();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      setCategory('all');
      searchQuery = '';
      exactTech = false;
      if (searchInput) searchInput.value = '';
      updateProjectsView();
    });
  }

  // Tecnologías del stack: filtran los proyectos por esa tecnología
  // (el cambio a la pestaña de proyectos lo hace el manejador de pestañas).
  document.addEventListener('click', (e) => {
    const techLink = e.target.closest('[data-tech]');
    if (!techLink) return;
    setCategory('all');
    searchQuery = techLink.dataset.tech;
    exactTech = true;
    if (searchInput) searchInput.value = searchQuery;
    updateProjectsView();
  });

  // Modales de detalle de proyecto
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

  // Pestañas de la columna derecha (Proyectos / Acerca de mí / Contacto).
  // Cualquier enlace a "#id" de un panel cambia de pestaña en lugar de saltar.
  const panels = Array.from(document.querySelectorAll('[data-panel]'));
  const navLinks = document.querySelectorAll('a.nav-link');
  const tabsBar = document.getElementById('tabs');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  panels.forEach(p => p.addEventListener('animationend', () => p.classList.remove('tab-enter')));

  function showTab(id, scroll) {
    if (!panels.length) return;
    if (!panels.some(p => p.id === id)) id = panels[0].id;

    const current = panels.find(p => !p.hidden && panels.some(q => q.hidden));
    panels.forEach(p => { p.hidden = p.id !== id; });

    // Transición al cambiar de pestaña (no en la carga inicial ni al repetir la misma).
    const next = document.getElementById(id);
    if (current && current !== next && !prefersReducedMotion) {
      next.classList.remove('tab-enter');
      void next.offsetWidth; // reinicia la animación si se cambia rápido
      next.classList.add('tab-enter');
    }
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    // Si las pestañas no están a la vista (p. ej. en móvil), desplaza hasta ellas.
    if (scroll && tabsBar) {
      const header = document.querySelector('header');
      const top = tabsBar.getBoundingClientRect().top;
      const minTop = header ? header.getBoundingClientRect().height : 0;
      if (top < minTop || top > window.innerHeight * 0.6) {
        tabsBar.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!panels.some(p => p.id === id)) return;
    e.preventDefault();
    history.replaceState(null, '', `#${id}`);
    showTab(id, true);
  });

  window.addEventListener('hashchange', () => showTab(location.hash.slice(1), true));
  showTab(location.hash.slice(1), false);
})();
