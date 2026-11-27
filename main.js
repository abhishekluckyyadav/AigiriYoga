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

// Hide gallery section if no photos loaded
window.addEventListener('load', () => {
  const grid = document.getElementById('galleryGrid');
  if (grid && !grid.querySelector('.gallery-item')) {
    document.getElementById('gallery').style.display = 'none';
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

  // filter out slides whose image failed to load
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
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === idx);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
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
