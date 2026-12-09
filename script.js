// script.js
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
      e.preventDefault();

      const targetElement = document.querySelector(this.getAttribute('href'));
      const startPosition = window.pageYOffset;
      const targetPosition = targetElement.getBoundingClientRect().top;
      const startTime = performance.now();
      const duration = 400; // Duración del scroll en milisegundos

      function scrollStep(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          window.scrollTo(0, startPosition + targetPosition * progress);

          if (elapsed < duration) {
              requestAnimationFrame(scrollStep);
          }
      }

      requestAnimationFrame(scrollStep);
  });
});


// ver galeria

const sections = document.querySelectorAll('.section');
const lightbox = document.getElementById('lightbox-temporada','lightbox-ofertas','lightbox-promos',);
const lightboxImage = document.querySelector('.lightbox-image');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
let currentSection = null;
let currentThumbnails = [];

// Asigna eventos de click a las miniaturas en cada sección
sections.forEach(section => {
    const thumbnails = section.querySelectorAll('.producto-miniatura');
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => {
            currentSection = section;
            currentThumbnails = Array.from(thumbnails);
            lightbox.style.display = 'flex';
            lightboxImage.src = thumbnail.src;
            currentIndex = index;
            document.body.classList.add('no-scroll');
        });
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    document.body.classList.remove('no-scroll');
});

prevBtn.addEventListener('click', () => {
    if (currentThumbnails.length > 0) {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : currentThumbnails.length - 1;
        lightboxImage.src = currentThumbnails[currentIndex].src;
    }
});

nextBtn.addEventListener('click', () => {
    if (currentThumbnails.length > 0) {
        currentIndex = (currentIndex < currentThumbnails.length - 1) ? currentIndex + 1 : 0;
        lightboxImage.src = currentThumbnails[currentIndex].src;
    }
});

document.addEventListener('keydown', (event) => {
  if (lightbox.style.display === 'flex') {
      if (event.key === 'ArrowLeft') {
          prevBtn.click();
      } else if (event.key === 'ArrowRight') {
          nextBtn.click();
      } else if (event.key === 'Escape') {
          closeBtn.click();
      }
  }
});