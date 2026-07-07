// Mobile navigation toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Header background on scroll
const header = document.getElementById('site-header');
const onScroll = () => {
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 16px rgba(0,0,0,.15)' : 'none';
};
window.addEventListener('scroll', onScroll);
onScroll();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
