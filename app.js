const REVIEWS = Array.from({ length: 12 }, (_, i) => ({
  src: `review-${String(i + 1).padStart(2, '0')}.jpg`,
  label: `รีวิว #${112 - i}`,
}));

const grid = document.getElementById('reviewGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

const openBox = (src) => {
  lightboxImg.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
};

REVIEWS.forEach((item) => {
  const card = document.createElement('article');
  card.className = 'review-item';
  card.innerHTML = `
    <div class="review-head">
      <span>${item.label}</span>
      <span class="review-stars">★★★★★</span>
    </div>
    <div class="review-frame">
      <img src="${item.src}" alt="${item.label}" loading="lazy" />
    </div>
  `;
  card.addEventListener('click', () => openBox(item.src));
  grid.appendChild(card);
});

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => openBox(img.src));
});

const closeBox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};
lightboxClose.addEventListener('click', closeBox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeBox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeBox();
});
