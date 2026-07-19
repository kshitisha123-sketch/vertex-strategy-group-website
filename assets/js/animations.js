/* ==========================================================================
   ANIMATIONS.JS — scroll reveal engine + testimonial slider + timeline draw
   Lightweight replacement pairing with AOS/GSAP-style attribute API:
     data-reveal="fade|left|right|scale" data-reveal-delay="120" (ms)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    revealEls.forEach(el => {
      const delay = el.getAttribute('data-reveal-delay');
      if (delay) el.style.setProperty('--d', (parseInt(delay, 10) / 1000) + 's');
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---------- Process timeline line draw ---------- */
  const timelineLine = document.querySelector('.timeline-line-draw');
  if (timelineLine) {
    const lineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          lineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    lineObserver.observe(timelineLine);
  }

  /* ---------- Testimonial slider (Swiper-style, dependency-free) ---------- */
  const track = document.querySelector('.testimonial-track');
  if (track) {
    const slides = track.querySelectorAll('.testimonial-slide');
    const dotsWrap = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.slider-arrows .prev');
    const nextBtn = document.querySelector('.slider-arrows .next');
    let index = 0;
    let autoplayTimer;

    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dotsWrap?.querySelectorAll('button').forEach((d, di) => d.classList.toggle('active', di === index));
      resetAutoplay();
    }

    prevBtn?.addEventListener('click', () => goTo(index - 1));
    nextBtn?.addEventListener('click', () => goTo(index + 1));

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = setInterval(() => goTo(index + 1), 6000);
    }
    resetAutoplay();

    /* Swipe support */
    let startX = 0;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (diff > 50) goTo(index - 1);
      if (diff < -50) goTo(index + 1);
    }, { passive: true });
  }

  /* ---------- Hero parallax shapes ---------- */
  const heroShapes = document.querySelectorAll('.hero-shape');
  if (heroShapes.length && window.matchMedia('(min-width: 992px)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroShapes.forEach((shape, i) => {
        shape.style.transform = `translateY(${y * (0.08 + i * 0.04)}px)`;
      });
    }, { passive: true });
  }

});
