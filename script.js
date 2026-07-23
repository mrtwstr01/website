document.querySelectorAll('[data-year]').forEach((element) => { element.textContent = new Date().getFullYear(); });

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
}

const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
document.querySelectorAll('.gallery-image').forEach((image) => {
  image.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.className = `lightbox-image ${[...image.classList].find((name) => name.startsWith('image-')) || ''}`;
    lightbox.showModal();
  });
});
document.querySelector('.close-lightbox')?.addEventListener('click', () => lightbox?.close());

document.querySelector('.subscribe-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').textContent = 'Thank you — you’re on the list.';
  event.currentTarget.reset();
});
