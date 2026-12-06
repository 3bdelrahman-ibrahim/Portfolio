(() => {
  const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;

  function applyTheme() {
    let savedTheme;
    try { savedTheme = localStorage.getItem('portfolio-theme'); } catch {}
    
    if (savedTheme === 'light' || savedTheme === 'dark') {
      root.dataset.theme = savedTheme;
    } else {
      root.dataset.theme = deviceTheme.matches ? 'dark' : 'light';
    }
  }


  applyTheme();
  deviceTheme.addEventListener('change', applyTheme);
})();
