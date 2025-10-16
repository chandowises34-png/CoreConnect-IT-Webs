document.addEventListener('DOMContentLoaded', function() {
  // Menu toggle for mobile
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  // Smooth scrolling for internal links and buttons that link to other pages with hash
  document.querySelectorAll('a[href^="#"], a.btn').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Reveal on scroll for service items and gallery images
  const observerOptions = { threshold: 0.12 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.service-item').forEach((el, i) => {
    setTimeout(() => revealObserver.observe(el), i * 120);
  });

  document.querySelectorAll('.gallery-grid img').forEach((img, i) => {
    setTimeout(() => revealObserver.observe(img), i * 90);
  });

  // Simple floating animation for hero content
  const hero = document.querySelector('.hero-content');
  if (hero) {
    hero.animate([{ transform: 'translateY(6px)' }, { transform: 'translateY(-6px)' }], { duration: 3000, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' });
  }

  // Contact form submission - simulated
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        setTimeout(() => {
          submitBtn.textContent = 'Message Sent ✓';
          contactForm.reset();
          setTimeout(() => submitBtn.textContent = 'Send Message', 2500);
        }, 900);
      }
    });
  }
});