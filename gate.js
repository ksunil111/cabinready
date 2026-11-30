const gate = document.querySelector('#vendor-gate');
const result = document.querySelector('#gate-result');
const mobileToggle = document.querySelector('#mobile-toggle');
const mobileNav = document.querySelector('#mobile-nav');

mobileToggle.addEventListener('click', () => {
  const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
  mobileToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  mobileNav.hidden = isOpen;
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});

document.querySelector('#vendor-trigger').addEventListener('click', () => {
  gate.classList.add('open');
  gate.setAttribute('aria-hidden', 'false');
  document.querySelector('#vendor-password').focus();
});

document.querySelectorAll('[data-close-gate]').forEach((button) => {
  button.addEventListener('click', () => {
    gate.classList.remove('open');
    gate.setAttribute('aria-hidden', 'true');
    result.textContent = '';
  });
});

document.querySelector('#vendor-gate-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const password = new FormData(event.currentTarget).get('password');
  result.textContent = password === 'school123'
    ? 'Demo accepted. Documents remain private and are not available on this site.'
    : 'Demo password not recognized.';
  event.currentTarget.reset();
});
