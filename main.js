// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

function setMenu(open) {
  hamburger.classList.toggle('open', open);
  mobileNav.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
}
function closeMenu() { setMenu(false); }

hamburger.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) closeMenu();
});

// Active nav on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// Hide gallery section if no photos loaded
window.addEventListener('load', () => {
  const grid = document.getElementById('galleryGrid');
  if (grid && !grid.querySelector('.gallery-item')) {
    const sec = document.getElementById('gallery');
    if (sec) sec.style.display = 'none';
    document.querySelectorAll('a[href="#gallery"]').forEach(a => a.style.display = 'none');
  }
});

// Hero slider
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;
  const validSlides = [];

  slides.forEach((slide, i) => {
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        slide.classList.add('slide-empty');
        slide.classList.remove('active');
        if (dots[i]) dots[i].style.display = 'none';
        rebuildValid();
      });
    }
    validSlides.push(i);
  });

  function rebuildValid() {
    validSlides.length = 0;
    slides.forEach((s, i) => { if (!s.classList.contains('slide-empty')) validSlides.push(i); });
    if (validSlides.length && !slides[validSlides[0]].classList.contains('active')) {
      goSlide(validSlides[0]);
    }
  }

  window.goSlide = function (idx) {
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    current = idx;
    clearInterval(timer);
    timer = setInterval(nextSlide, 3500);
  };

  function nextSlide() {
    if (!validSlides.length) return;
    const pos = validSlides.indexOf(current);
    const next = validSlides[(pos + 1) % validSlides.length];
    goSlide(next);
  }

  timer = setInterval(nextSlide, 3500);
})();
