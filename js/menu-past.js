// flip cards - tap to flip; links/buttons shouldn't trigger flip
const flipCards = document.querySelectorAll('.flip-card');

flipCards.forEach(card => {
  const inner = card.querySelector('.flip-card-inner');
  const btn = card.querySelector('.card-btn');
  const linkLike = btn; // if you later add other links, include them here

  // toggle on tap/click
  card.addEventListener('click', (e) => {
    // if click target is the CTA, allow navigation (do not toggle)
    if (e.target.closest('.card-btn')) return;
    inner.classList.toggle('flipped');
    // update aria
    const pressed = inner.classList.contains('flipped');
    card.setAttribute('aria-pressed', pressed ? 'true' : 'false');
  });

  // keyboard accessibility (Enter / Space)
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inner.classList.toggle('flipped');
      const pressed = inner.classList.contains('flipped');
      card.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  });

  // Prevent CTA clicks from bubbling to the card (so it doesn't flip)
  if (linkLike) {
    linkLike.addEventListener('click', (e) => {
      e.stopPropagation();
      // default behavior will follow the href
    });
  }
});
