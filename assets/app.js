(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('#theme');
  const preference = window.matchMedia('(prefers-color-scheme: light)');
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch {}
  const apply = theme => {
    root.dataset.theme = theme;
    if (toggle) {
      toggle.textContent = theme === 'light' ? '☾' : '☀';
      toggle.setAttribute('aria-label', theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro');
    }
  };
  apply(saved === 'light' || saved === 'dark' ? saved : preference.matches ? 'light' : 'dark');
  toggle?.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  });
  const filters = [...document.querySelectorAll('[data-filter]')];
  const projects = [...document.querySelectorAll('[data-category]')];
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    projects.forEach(project => {
      project.hidden = filter !== 'all' && !project.dataset.category.split(' ').includes(filter);
    });
  }));
})();
