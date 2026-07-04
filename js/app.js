document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const rippleButtons = document.querySelectorAll('.button-ripple');
  const faqButtons = document.querySelectorAll('.faq-question');
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const navButtons = document.querySelectorAll('.testimonial-nav');
  let activeIndex = 0;

  const showTestimonial = (index) => {
    testimonialCards.forEach((card, cardIndex) => {
      card.classList.toggle('active', cardIndex === index);
    });
  };

  const rotateTestimonials = () => {
    activeIndex = (activeIndex + 1) % testimonialCards.length;
    showTestimonial(activeIndex);
  };

  if (testimonialCards.length) {
    showTestimonial(0);
    setInterval(rotateTestimonials, 5000);
  }

  navButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const direction = button.dataset.direction === 'next' ? 1 : -1;
      activeIndex = (activeIndex + direction + testimonialCards.length) % testimonialCards.length;
      showTestimonial(activeIndex);
    });
  });

  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      faqButtons.forEach((otherButton) => {
        const otherItem = otherButton.closest('.faq-item');
        otherButton.setAttribute('aria-expanded', 'false');
        otherItem?.classList.remove('open');
      });
      if (!expanded) {
        button.setAttribute('aria-expanded', 'true');
        item?.classList.add('open');
      }
    });
  });

  rippleButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      ripple.style.width = '10px';
      ripple.style.height = '10px';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255,255,255,0.4)';
      ripple.style.transform = 'translate(-50%, -50%) scale(0)';
      ripple.style.animation = 'ripple 600ms ease-out';
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  });
});
