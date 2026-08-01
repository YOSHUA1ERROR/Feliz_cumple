const unlockScreen = document.getElementById('unlockScreen');
const slidesWrapper = document.getElementById('slidesWrapper');
const unlockMessage = document.getElementById('unlockMessage');
const unlockBtn = document.getElementById('unlockBtn');
const slides = Array.from(document.querySelectorAll('#slidesWrapper .slide'));
const buttons = Array.from(document.querySelectorAll('.next-btn'));
const riddleCards = Array.from(document.querySelectorAll('.riddle-card'));
const carouselItems = Array.from(document.querySelectorAll('.carousel-item'));
const carouselButtons = Array.from(document.querySelectorAll('.carousel-btn'));

let solvedCount = 0;
let currentCarouselIndex = 0;

function showSlide(index) {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === index);
  });
}

function updateUnlockState() {
  unlockMessage.textContent = `Llevas ${solvedCount} de 3 acertijos.`;

  if (solvedCount === 3) {
    unlockMessage.textContent = '¡Lo lograste! La carta ya está lista para abrirse.';
    unlockBtn.classList.remove('hidden');
  }
}

function showCarouselItem(index) {
  currentCarouselIndex = (index + carouselItems.length) % carouselItems.length;
  carouselItems.forEach((item, itemIndex) => {
    item.classList.toggle('active', itemIndex === currentCarouselIndex);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const nextIndex = Number(button.dataset.next);
    if (!Number.isNaN(nextIndex)) {
      showSlide(nextIndex);
    }
  });
});

riddleCards.forEach((card) => {
  const input = card.querySelector('.riddle-input');
  const checkBtn = card.querySelector('.check-btn');

  checkBtn.addEventListener('click', () => {
    const answer = input.value.trim().toLowerCase();
    const expected = input.dataset.answer;

    if (answer === expected) {
      card.classList.add('correct');
      input.disabled = true;
      checkBtn.disabled = true;
      solvedCount += 1;
      updateUnlockState();
    } else {
      unlockMessage.textContent = 'Respuesta incorrecta. Intenta de nuevo.';
    }
  });
});

carouselButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.direction === 'next' ? 1 : -1;
    showCarouselItem(currentCarouselIndex + direction);
  });
});

unlockBtn.addEventListener('click', () => {
  unlockScreen.classList.remove('active');
  slidesWrapper.classList.add('active');
  showSlide(0);
});

updateUnlockState();
showSlide(0);
showCarouselItem(0);

setInterval(() => {
  showCarouselItem(currentCarouselIndex + 1);
}, 2500);
