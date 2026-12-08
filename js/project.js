const category = new URL(location.href).searchParams.get('category');
if (['robotics', 'game', 'research', 'software'].includes(category)) {
  document.querySelectorAll('[data-back-to-projects]').forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('category', category);
    link.href = url.href;
  });
}

const videos = [...document.querySelectorAll('video')];
const choices = [...document.querySelectorAll('.video-choice')];
const panels = [...document.querySelectorAll('.video-panel')];

function selectVideo(id) {
  panels.forEach(panel => {
    panel.hidden = panel.id !== id;
    if (panel.hidden) panel.querySelector('video').pause();
  });
  choices.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.video === id));
  });
}

choices.forEach(button => {
  button.addEventListener('click', () => selectVideo(button.dataset.video));
});
if (choices.length) selectVideo(choices[0].dataset.video);

// Muted header loops play on their own; only videos with controls pause each other.
const playerVideos = videos.filter(video => video.controls);
playerVideos.forEach(video => {
  video.addEventListener('play', () => {
    playerVideos.forEach(other => { if (other !== video) other.pause(); });
  });
});
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(video => video.pause());
}
window.addEventListener('pagehide', () => videos.forEach(video => video.pause()));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImg');
let imageTrigger;

document.querySelectorAll('.image-trigger').forEach(button => {
  button.addEventListener('click', () => {
    imageTrigger = button;
    const source = button.querySelector('img');
    lightboxImage.src = source.src;
    lightboxImage.alt = source.alt;
    lightbox.showModal();
    document.body.style.overflow = 'hidden';
  });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => {
  document.body.style.overflow = '';
  imageTrigger?.focus({ preventScroll: true });
});
