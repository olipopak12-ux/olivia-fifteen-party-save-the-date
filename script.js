const target = document.getElementById('revealText');
const detailsSection = document.querySelector('.details');

// Espera total antes de bajar (ej. 6000 = 6s, así la música arranca 3s antes)
const AUTO_SCROLL_DELAY = 6000;
const MUSIC_LEAD_TIME = 3000;

let hasAutoScrolled = false;
let hasStartedMusic = false;
let autoScrollTimer = null;
let musicTimer = null;

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.25 });

if (target) {
  observer.observe(target);
}

const musica = document.getElementById('musica');

function startMusic() {
  if (hasStartedMusic || !musica) return;
  musica.muted = false;
  musica.play().then(() => {
    hasStartedMusic = true;
  }).catch(() => {});
}

function cancelAutoScroll() {
  if (autoScrollTimer) {
    clearTimeout(autoScrollTimer);
    autoScrollTimer = null;
  }
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = null;
  }
}

function startAutoScroll() {
  if (hasAutoScrolled || !detailsSection) return;
  if (window.scrollY < window.innerHeight * 0.25) {
    const musicDelay = Math.max(0, AUTO_SCROLL_DELAY - MUSIC_LEAD_TIME);
    musicTimer = setTimeout(startMusic, musicDelay);

    autoScrollTimer = setTimeout(() => {
      if (hasAutoScrolled) return;
      hasAutoScrolled = true;
      detailsSection.scrollIntoView({ behavior: 'smooth' });
    }, AUTO_SCROLL_DELAY);
  }
}

['wheel', 'touchstart', 'keydown'].forEach((eventName) => {
  window.addEventListener(eventName, () => {
    hasAutoScrolled = true;
    cancelAutoScroll();
    startMusic();
  }, { passive: true });
});

document.addEventListener('click', startMusic, { once: true });
window.addEventListener('load', startAutoScroll);
