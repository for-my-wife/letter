
const envelope = document.getElementById('envelope');
const openButton = document.getElementById('openLetter');

const intro = document.getElementById('intro');
const letterSection = document.getElementById('letterSection');

const memoriesButton = document.getElementById('memoriesButton');
const memoriesSection = document.getElementById('memoriesSection');

const starsButton = document.getElementById('starsButton');
const starsSection = document.getElementById('starsSection');

const continueFromStars = document.getElementById('continueFromStars');
const finalSection = document.getElementById('finalSection');

const starMessage = document.getElementById('starMessage');

// ======================================
// BACKGROUND MUSIC
// ======================================

const bgm = new Audio('bgm.mp3');

bgm.loop = true;
bgm.volume = 0;

let musicStarted = false;
let musicEnabled = true;
let fadeInterval = null;

const musicButton = document.createElement('button');

musicButton.id = 'musicToggle';
musicButton.textContent = '♫ music on';

document.body.appendChild(musicButton);

// MUSIC FADE

function fadeMusic(targetVolume) {
  clearInterval(fadeInterval);

  fadeInterval = setInterval(() => {
    const difference = targetVolume - bgm.volume;

    if (Math.abs(difference) < 0.02) {
      bgm.volume = targetVolume;
      clearInterval(fadeInterval);
      return;
    }

    bgm.volume += difference * 0.15;
  }, 100);
}

// START MUSIC

async function startMusic() {
  if (musicStarted) return;

  try {
    await bgm.play();

    musicStarted = true;

    if (musicEnabled) {
      fadeMusic(0.25);
    }

  } catch (error) {
    console.log('Music playback could not start:', error);
  }
}

// MUSIC TOGGLE

musicButton.addEventListener('click', async () => {
  musicEnabled = !musicEnabled;

  if (musicEnabled) {

    if (!musicStarted) {
      await startMusic();
    } else {
      fadeMusic(0.25);
    }

    musicButton.textContent = '♫ music on';

  } else {

    fadeMusic(0);
    musicButton.textContent = '♫ music off';

  }
});

// ======================================
// NAVIGATION HELPER
// ======================================

function showSection(section) {
  const sections = [
    intro,
    letterSection,
    memoriesSection,
    starsSection,
    finalSection
  ];

  sections.forEach(item => {
    item.classList.add('hidden');
  });

  section.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ======================================
// OPEN ENVELOPE
// ======================================

openButton.addEventListener('click', () => {

  openButton.disabled = true;

  startMusic();

  envelope.classList.add('open');

  setTimeout(() => {
    showSection(letterSection);
  }, 1100);

});

// ======================================
// LETTER TO MEMORIES
// ======================================

memoriesButton.addEventListener('click', () => {
  showSection(memoriesSection);
});

// ======================================
// MEMORIES TO STAR PROMISE
// ======================================

starsButton.addEventListener('click', () => {
  showSection(starsSection);
});

// ======================================
// CONVERSATION SCREENSHOT LIGHTBOX
// ======================================

const memoryPhotos = document.querySelectorAll('.memory-photo');

const memoryLightbox = document.getElementById('memoryLightbox');
const lightboxImage = document.getElementById('lightboxImage');

const closeMemory = document.getElementById('closeMemory');
const previousMemory = document.getElementById('previousMemory');
const nextMemory = document.getElementById('nextMemory');
const memoryCounter = document.getElementById('memoryCounter');

let currentMemory = 1;
const totalMemories = 10;

function updateLightbox() {

  const number = String(currentMemory).padStart(2, '0');

  lightboxImage.src =
    `assets/memories/memory-${number}.webp`;

  lightboxImage.alt =
    `Conversation memory ${currentMemory}`;

  memoryCounter.textContent =
    `${currentMemory} / ${totalMemories}`;

}

function openLightbox(number) {

  currentMemory = number;

  updateLightbox();

  memoryLightbox.classList.remove('hidden');
  document.body.classList.add('lightbox-open');

}

function closeLightbox() {

  memoryLightbox.classList.add('hidden');

  document.body.classList.remove('lightbox-open');

  lightboxImage.src = '';

}

function showPreviousMemory() {

  currentMemory--;

  if (currentMemory < 1) {
    currentMemory = totalMemories;
  }

  updateLightbox();

}

function showNextMemory() {

  currentMemory++;

  if (currentMemory > totalMemories) {
    currentMemory = 1;
  }

  updateLightbox();

}

// SCREENSHOT CLICK

memoryPhotos.forEach(photo => {

  photo.addEventListener('click', () => {

    const number = Number(photo.dataset.image);

    openLightbox(number);

  });

});

// LIGHTBOX BUTTONS

closeMemory.addEventListener('click', closeLightbox);

previousMemory.addEventListener('click', showPreviousMemory);

nextMemory.addEventListener('click', showNextMemory);

// CLICK OUTSIDE IMAGE

memoryLightbox.addEventListener('click', event => {

  if (event.target === memoryLightbox) {
    closeLightbox();
  }

});

// KEYBOARD CONTROLS

document.addEventListener('keydown', event => {

  if (memoryLightbox.classList.contains('hidden')) {
    return;
  }

  if (event.key === 'Escape') {
    closeLightbox();
  }

  if (event.key === 'ArrowLeft') {
    showPreviousMemory();
  }

  if (event.key === 'ArrowRight') {
    showNextMemory();
  }

});

// ======================================
// SWIPE LIGHTBOX ON MOBILE
// ======================================

let touchStartX = 0;
let touchEndX = 0;

memoryLightbox.addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

memoryLightbox.addEventListener('touchend', event => {

  touchEndX = event.changedTouches[0].screenX;

  const distance = touchEndX - touchStartX;

  if (Math.abs(distance) < 50) return;

  if (distance > 0) {
    showPreviousMemory();
  } else {
    showNextMemory();
  }

}, { passive: true });

// ======================================
// INTERACTIVE STARS
// ======================================

const memoryStars = document.querySelectorAll('.memory-star');

memoryStars.forEach(star => {

  star.addEventListener('click', () => {

    memoryStars.forEach(item => {
      item.classList.remove('selected');
    });

    star.classList.add('selected');

    starMessage.classList.remove('hidden');

    continueFromStars.classList.remove('hidden');

  });

});

// ======================================
// FINAL SURPRISE
// ======================================

continueFromStars.addEventListener('click', () => {
  showSection(finalSection);
});

// ======================================
// FLOATING HEARTS
// ======================================

function createHeart() {

  const heart = document.createElement('span');

  heart.innerHTML = '♡';

  heart.style.position = 'fixed';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.bottom = '-25px';
  heart.style.fontSize =
    (12 + Math.random() * 14) + 'px';

  heart.style.color = '#bd8995';
  heart.style.opacity = '0.5';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '10';
  heart.style.animation = 'floatHeart 9s linear forwards';

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);

}

const heartStyle = document.createElement('style');

heartStyle.textContent = `
  @keyframes floatHeart {
    from {
      transform: translateY(0) rotate(0deg);
      opacity: 0;
    }

    15% {
      opacity: 0.5;
    }

    to {
      transform: translateY(-110vh) rotate(35deg);
      opacity: 0;
    }
  }
`;

document.head.appendChild(heartStyle);

setInterval(createHeart, 1800);
