const target = document.getElementById('revealText');
const detailsSection = document.querySelector('.details');

// Tiempo de espera en milisegundos antes de bajar automáticamente (ej. 4000 = 4 segundos)
const AUTO_SCROLL_DELAY = 4000;

let hasAutoScrolled = false;
let autoScrollTimer = null;

// Transición suave al aparecer la segunda sección durante el scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  {
    threshold: 0.25
  }
);

if (target) {
  observer.observe(target);
}

function cancelAutoScroll() {
  if (autoScrollTimer) {
    clearTimeout(autoScrollTimer);
    autoScrollTimer = null;
  }
}

function startAutoScroll() {
  if (hasAutoScrolled || !detailsSection) return;

  // Solo programa el descenso si el usuario todavía está arriba (en la portada)
  if (window.scrollY < window.innerHeight * 0.25) {
    autoScrollTimer = setTimeout(() => {
      if (hasAutoScrolled) return;
      hasAutoScrolled = true;
      detailsSection.scrollIntoView({ behavior: 'smooth' });
    }, AUTO_SCROLL_DELAY);
  }
}

// Si el invitado scrollea, toca o usa la rueda antes de tiempo, cancela el auto-scroll
['wheel', 'touchstart', 'keydown'].forEach((eventName) => {
  window.addEventListener(eventName, () => {
    hasAutoScrolled = true;
    cancelAutoScroll();
  }, { passive: true });
});

window.addEventListener('load', startAutoScroll);
const musica = document.getElementById("musica");

function iniciarMusica() {
  if (!musica) return;
  musica.play().then(() => {
    document.removeEventListener("click", iniciarMusica);
    document.removeEventListener("touchstart", iniciarMusica);
  }).catch(() => {});
}

window.addEventListener("DOMContentLoaded", iniciarMusica);
document.addEventListener("click", iniciarMusica, { once: true });
document.addEventListener("touchstart", iniciarMusica, { once: true });
