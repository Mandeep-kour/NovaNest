const revealItems = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => observer.observe(item));
