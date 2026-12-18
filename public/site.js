const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const interest = document.querySelector('#interest');
const form = document.querySelector('#quote-form');

function closeMenu(restoreFocus = false) {
  menu.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menu.focus();
}

menu.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu(true);
  }
});

document.querySelectorAll('[data-interest]').forEach((link) => {
  link.addEventListener('click', () => {
    interest.value = link.dataset.interest;
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const name = fields.get('name').trim();
  const location = fields.get('location').trim();
  if (!name || !location) {
    const missingField = form.elements[name ? 'location' : 'name'];
    missingField.value = '';
    missingField.reportValidity();
    return;
  }

  const message = [
    'Hello Sun-Set Solar, I’d like to make an enquiry.',
    'Name: ' + name,
    'Location: ' + location,
    'Service: ' + fields.get('interest')
  ];
  const details = fields.get('details').trim();
  if (details) message.push('Details: ' + details);

  const whatsapp = new URL('https://wa.me/2347057723360');
  whatsapp.searchParams.set('text', message.join('\n'));
  window.location.assign(whatsapp.href);
});

form.querySelector('button[type="submit"]').disabled = false;

const gallery = document.querySelector('#gallery');
const viewer = gallery.querySelector('.gallery-viewer');
const photos = [...gallery.querySelectorAll('.gallery-photo')];
const viewerImage = viewer.querySelector('.viewer-image');
const viewerCaption = viewer.querySelector('#gallery-caption');
const originalLink = viewer.querySelector('.gallery-original');
let activePhoto = 0;

function showGalleryPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;
  const photo = photos[activePhoto];
  const thumbnail = photo.querySelector('img');
  viewerImage.alt = thumbnail.alt;
  viewerImage.width = Number(thumbnail.dataset.fullWidth);
  viewerImage.height = Number(thumbnail.dataset.fullHeight);
  viewerImage.src = photo.href;
  viewerCaption.textContent = photo.nextElementSibling.textContent;
  originalLink.href = photo.dataset.source;
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showGalleryPhoto(index);
    viewer.showModal();
  });
});

viewer.querySelector('.gallery-previous').addEventListener('click', () => showGalleryPhoto(activePhoto - 1));
viewer.querySelector('.gallery-next').addEventListener('click', () => showGalleryPhoto(activePhoto + 1));
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showGalleryPhoto(activePhoto + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
