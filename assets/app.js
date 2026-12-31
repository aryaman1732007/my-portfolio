(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');
  const icon = document.getElementById('theme-icon');
  const key = 'aryaman-portfolio-theme';
  function applyTheme(theme) {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    toggle.setAttribute('aria-pressed', String(light));
    label.textContent = light ? 'Dark' : 'Light';
    icon.textContent = light ? '☾' : '☀';
  }
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) { /* storage may be disabled */ }
  applyTheme(saved === 'light' ? 'light' : 'dark');
  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
    try { localStorage.setItem(key, theme); } catch (_) { /* theme still works */ }
  });
  const filters = [...document.querySelectorAll('.filter')];
  const projects = [...document.querySelectorAll('.project')];
  const result = document.getElementById('result-count');
  filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    let count = 0;
    projects.forEach(project => {
      const visible = category === 'all' || project.dataset.category === category;
      project.hidden = !visible;
      if (visible) count++;
    });
    result.textContent = 'Showing ' + count + ' of ' + projects.length + ' activities.';
  }));
})();
