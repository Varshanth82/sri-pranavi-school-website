const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-button]');
const menu = document.querySelector('[data-menu]');
const form = document.querySelector('[data-enquiry-form]');
const status = document.querySelector('[data-form-status]');

const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menu.classList.toggle('is-open', !open);
  menuButton.querySelector('.sr-only').textContent = open ? 'Open navigation' : 'Close navigation';
});

menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menu?.classList.remove('is-open');
}));

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = 'Please complete the required fields.';
    return;
  }
  status.textContent = 'This enquiry is ready to connect to the school’s secure admissions inbox. Please add the verified endpoint before enabling public submissions.';
});

document.querySelector('[data-year]').textContent = new Date().getFullYear();
