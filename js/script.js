// ==============================
// Loading screen for "Get Started"
// ==============================
const startBtn = document.getElementById('start-btn');
const loadingScreen = document.getElementById('loading-screen');

if (startBtn && loadingScreen) {
    startBtn.addEventListener('click', function(e) {
        e.preventDefault(); // prevent immediate navigation

        // Show loading screen
        loadingScreen.classList.add('active');

        // Navigate to the next page after 1 second
        setTimeout(() => {
            window.location.href = this.href;
        }, 1000);
    });
}

// ==============================
// Hamburger toggle + sidebar
// ==============================
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const mainContent = document.getElementById('main-content'); // may be null

if (hamburger && sidebar && overlay) {
    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        if (mainContent) mainContent.classList.toggle('blur'); // only if exists
    });

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        if (mainContent) mainContent.classList.remove('blur'); // only if exists
    });
}

// ==============================
// Cards animation
// ==============================
(function () {
    const cards = document.querySelectorAll('.card');

    if (!cards.length) return;

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cards.forEach(c => c.classList.add('is-visible'));
        return;
    }

    cards.forEach((card, i) => {
        card.style.setProperty('--i', i);
        card.classList.add(i % 2 === 0 ? 'from-left' : 'from-right');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.18 });

    cards.forEach(c => observer.observe(c));
})();



// ===== Dynamic Greeting + Motivational Quote =====
const greetingEl = document.getElementById('dynamic-greeting');
const quoteEl = document.getElementById('dynamic-quote');

const quotes = [
  "Seek knowledge sincerely; Allah rewards intention.",
  "Small daily effort is better than occasional perfection.",
  "Begin your study with Bismillah and focus your heart.",
  "Every step of learning is a step closer to benefit for yourself and others.",
  "Patience and consistency in learning are keys to mastery."
];

function updateGreetingAndQuote() {
  const now = new Date();
  const hour = now.getHours();

  let greeting = "Bismillah!";
  if (hour >= 5 && hour < 12) greeting = "Bismillah, good morning!";
  else if (hour >= 12 && hour < 17) greeting = "Bismillah, good afternoon!";
  else if (hour >= 17 && hour < 21) greeting = "Bismillah, good evening!";
  else greeting = "Bismillah, good night!";

  greetingEl.textContent = greeting;

  // Random quote from array
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = quotes[randomIndex];
}

// Run on page load
updateGreetingAndQuote();

// Optional: rotate quote every 15 seconds
setInterval(() => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.style.opacity = 0; // fade out
  setTimeout(() => {
    quoteEl.textContent = quotes[randomIndex];
    quoteEl.style.opacity = 0.9; // fade in
  }, 300);
}, 15000);
