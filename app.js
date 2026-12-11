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

const trackEvent = (name, params = {}) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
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
  card.addEventListener('click', () => {
    trackEvent('open_review', { review_label: item.label });
    openBox(item.src);
  });
  grid.appendChild(card);
});

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => {
    trackEvent('open_image', {
      image_alt: img.alt || '',
      image_src: img.getAttribute('src') || '',
    });
    openBox(img.src);
  });
});

document.querySelectorAll('a[href*="lin.ee/"]').forEach((link) => {
  link.addEventListener('click', () => {
    trackEvent('click_line_cta', {
      cta_location: link.dataset.cta || 'other',
      link_text: link.textContent.trim(),
    });
  });
});

document.querySelectorAll('.social-row a').forEach((link) => {
  link.addEventListener('click', () => {
    trackEvent('click_social', {
      platform: link.textContent.trim(),
      link_url: link.href,
    });
  });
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
