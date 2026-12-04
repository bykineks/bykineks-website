(() => {
  document.querySelector('.bottom').addEventListener('click', event => {
    if (!event.target.closest('[data-back-to-top]')) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.querySelector('.home-header .logo').focus({ preventScroll: true });
    if (location.hash === '#top') {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });

  const homeMenu = document.querySelector('.home-menu');
  const homeMenuButton = homeMenu.querySelector('button');
  const homeMenuNav = homeMenu.querySelector('nav');

  function setHomeMenuOpen(open) {
    homeMenuButton.setAttribute('aria-expanded', String(open));
    homeMenuNav.hidden = !open;
  }

  homeMenuButton.addEventListener('click', () => setHomeMenuOpen(homeMenuNav.hidden));
  homeMenuNav.addEventListener('click', event => {
    if (event.target.closest('a')) setHomeMenuOpen(false);
  });
  document.addEventListener('click', event => {
    if (!homeMenuNav.hidden && !homeMenu.contains(event.target)) setHomeMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !homeMenuNav.hidden) {
      setHomeMenuOpen(false);
      homeMenuButton.focus();
    }
  });
})();
