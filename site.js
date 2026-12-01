(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton?.addEventListener('click', () => setMenu(mobileMenu.hidden));
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

  const drawer = document.getElementById('vendor-drawer');
  const closeDrawer = () => { if (drawer) drawer.hidden = true; };
  const openDrawer = () => {
    if (!drawer) return;
    drawer.querySelector('[aria-live="polite"]')?.remove();
    drawer.hidden = false;
    const input = drawer.querySelector('#vendor-password');
    input.value = '';
    input.focus();
  };
  document.querySelectorAll('[data-vendor-open]').forEach((button) => button.addEventListener('click', openDrawer));
  drawer?.querySelectorAll('[data-vendor-close]').forEach((button) => button.addEventListener('click', closeDrawer));
  drawer?.querySelector('form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = drawer.querySelector('#vendor-password');
    drawer.querySelector('[aria-live="polite"]')?.remove();
    const value = input.value.trim();
    let message = 'Demo password not recognized.';
    let accepted = false;
    if (!value) message = 'Enter a demo password to continue.';
    if (value === 'school123') {
      accepted = true;
      message = 'Demo accepted. Documents remain private and are not available on this site.';
    }
    const result = document.createElement('p');
    result.setAttribute('aria-live', 'polite');
    result.className = `mt-5 rounded-sm border px-4 py-3 text-sm leading-relaxed ${accepted ? 'border-signal-ok/40 bg-signal-ok/10 text-foreground' : 'border-destructive/35 bg-destructive/10 text-foreground'}`;
    result.textContent = message;
    drawer.querySelector('form').after(result);
    input.value = '';
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeDrawer(); setMenu(false); } });
})();