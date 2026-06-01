// Nav scroll effect
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 10
      ? 'rgba(22, 22, 23, 0.96)'
      : 'rgba(22, 22, 23, 0.92)';
  }, { passive: true });
}

// Intersection Observer for card entrance animation
const cards = document.querySelectorAll('.dept-card');
if (cards.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 0.08}s`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = 'opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1)';
    observer.observe(card);
  });

  document.querySelectorAll('.dept-card.is-visible, .dept-card').forEach(card => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  });
}

document.querySelectorAll('.dept-card').forEach((card, i) => {
  card.addEventListener('animationend', () => {
    card.style.opacity = '1';
    card.style.transform = 'none';
  });
});

// Re-trigger visibility
const styleSheet = document.createElement('style');
styleSheet.textContent = `.dept-card.is-visible { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(styleSheet);
