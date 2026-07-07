// Mobile menu toggle
const navbarToggle = document.querySelector('.navbar__toggle');
const navbar = document.querySelector('.navbar');

if (navbarToggle) {
  navbarToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('is-open');
    navbarToggle.setAttribute('aria-expanded', isOpen);
  });
}

document.querySelectorAll('.navbar__links a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('is-open');
    navbarToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll-triggered fade-in
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeInObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(
  '.feature-card, .comparison-card, .feature-detail__content, .testimonial-banner__quote, .integration-section__inner, .doctor-card, .mockup'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeInObserver.observe(el);
});
