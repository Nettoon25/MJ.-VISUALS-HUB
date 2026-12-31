const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? 'LIGHT' : 'DARK';
  themeButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  themeButton.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', isDark ? '#111314' : '#f5f4f0');
}

const savedTheme = localStorage.getItem('mj-visuals-theme') || 'light';
applyTheme(savedTheme);
themeButton.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('mj-visuals-theme', nextTheme);
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#service-select');
    const requested = link.dataset.service;
    const option = [...select.options].find(item => item.text === requested);
    if (option) select.value = option.value;
  });
});

document.querySelector('#enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Project enquiry — ${form.get('service')}`);
  const body = encodeURIComponent(
    `Hello MJ Visuals Hub,\\n\\nI would like to make an enquiry.\\n\\nName: ${form.get('name')}\\nContact: ${form.get('contact')}\\nService: ${form.get('service')}\\nProject details: ${form.get('message') || 'Not provided'}\\n\\nThank you.`
  );
  window.location.href = `mailto:mjvisualshub@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
