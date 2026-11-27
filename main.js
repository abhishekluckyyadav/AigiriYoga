// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

function closeMenu() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
    closeMenu();
  }
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 80) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? '#e8f5e9' : '#a5d6a7';
  });
});

// Hide the gallery section entirely until at least one photo is uploaded
window.addEventListener('load', () => {
  const grid = document.getElementById('galleryGrid');
  if (grid && !grid.querySelector('.gallery-item')) {
    document.getElementById('gallery').style.display = 'none';
    document.querySelectorAll('a[href="#gallery"]').forEach(a => a.style.display = 'none');
  }
});
