// =========================================
// TATHYAA MAIN SCRIPT
// =========================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hero Carousel
  const heroTrack = document.getElementById('heroTrack');
  if (heroTrack) {
    const slides = heroTrack.children;
    const dots = document.querySelectorAll('.hero-dot');
    let currentSlide = 0;
    const totalSlides = slides.length;

    function updateSlide() {
      heroTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    window.nextSlide = () => { currentSlide = (currentSlide + 1) % totalSlides; updateSlide(); };
    window.prevSlide = () => { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateSlide(); };
    window.goToSlide = (index) => { currentSlide = index; updateSlide(); };

    setInterval(window.nextSlide, 5000);
  }

  // 2. Product Tabs
  document.querySelectorAll('.product-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.product-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // 3. Scroll Animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // 4. Back to Top
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 5. Wishlist Toggle
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const svg = btn.querySelector('svg');
      const isFilled = svg.getAttribute('fill') === 'currentColor';
      svg.setAttribute('fill', isFilled ? 'none' : 'currentColor');
      svg.style.color = isFilled ? '' : '#e74c3c';
    });
  });

  // 6. PDP Thumbnail Switcher
  document.querySelectorAll('.pdp-thumbnail').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.pdp-thumbnail').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const mainImg = document.querySelector('.pdp-main-image img');
      if (mainImg) mainImg.src = thumb.querySelector('img').src;
    });
  });
});