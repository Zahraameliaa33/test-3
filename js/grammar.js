document.addEventListener('DOMContentLoaded', () => {
  // carousel
  const carousel = document.getElementById('carousel');
  const dotsContainer = document.getElementById('carousel-dots');
  const items = document.querySelectorAll('.carousel-item');

  if (carousel && dotsContainer && items.length > 0) {
    items.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('span');

    carousel.addEventListener('scroll', () => {
      const scrollLeft = carousel.scrollLeft;
      const itemWidth = items[0].offsetWidth + 16; // item width + gap
      const index = Math.round(scrollLeft / itemWidth);
      dots.forEach(d => d.classList.remove('active'));
      if (dots[index]) dots[index].classList.add('active');
    });
  }

  // hamburger + sidebar
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const mainContent = document.getElementById('main-content');

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      overlay.classList.toggle('active');
      if (mainContent) mainContent.classList.toggle('blur');
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
      if (mainContent) mainContent.classList.remove('blur');
    });
  }
});


// Smooth sticky nav on scroll
const nav = document.querySelector('.main-nav');

if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.padding = '8px 0'; // shrink height
      nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)'; // stronger shadow
      nav.style.background = 'linear-gradient(90deg, #1a2a70, #2759b0)'; // slightly darker gradient
    } else {
      nav.style.padding = '14px 0'; // original height
      nav.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'; // original shadow
      nav.style.background = 'linear-gradient(90deg, #1c2f7b, #2960b3)'; // original gradient
    }
  });
}

