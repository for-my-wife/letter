
const envelope = document.getElementById('envelope');
const openButton = document.getElementById('openLetter');

const intro = document.getElementById('intro');
const letterSection = document.getElementById('letterSection');

const starsButton = document.getElementById('starsButton');
const starsSection = document.getElementById('starsSection');

const continueFromStars = document.getElementById('continueFromStars');
const finalSection = document.getElementById('finalSection');

const starMessage = document.getElementById('starMessage');

// BACKGROUND MUSIC

const bgm = new Audio('bgm.mp3');

bgm.loop = true;
bgm.volume = 0;

let musicStarted = false;
let musicEnabled = true;
let fadeInterval = null;

// MUSIC BUTTON

const musicButton = document.createElement('button');

musicButton.id = 'musicToggle';
musicButton.textContent = '♫ music on';

Object.assign(musicButton.style, {
  position: 'fixed',
  bottom: '20px',
  right: '20px',
  zIndex: '100',
  padding: '11px 17px',
  border: '1px solid #d8b5bc',
  borderRadius: '30px',
  background: '#fffaf5',
  color: '#98707a',
  fontFamily: 'inherit',
  fontSize: '13px',
  cursor: 'pointer',
  boxShadow: '0 4px 15px rgba(80, 40, 50, 0.10)'
});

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

// OPEN ENVELOPE

openButton.addEventListener('click', () => {

  openButton.disabled = true;

  startMusic();

  envelope.classList.add('open');

  setTimeout(() => {

    intro.classList.add('hidden');
    letterSection.classList.remove('hidden');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }, 1100);

});

// OPEN STAR EXPERIENCE

starsButton.addEventListener('click', () => {

  letterSection.classList.add('hidden');
  starsSection.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});

// INTERACTIVE STARS

const memoryStars = document.querySelectorAll('.memory-star');

memoryStars.forEach((star) => {

  star.addEventListener('click', () => {

    memoryStars.forEach((item) => {
      item.classList.remove('selected');
    });

    star.classList.add('selected');

    starMessage.classList.remove('hidden');
    continueFromStars.classList.remove('hidden');

  });

});

// FINAL SURPRISE

continueFromStars.addEventListener('click', () => {

  starsSection.classList.add('hidden');
  finalSection.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});

// FLOATING HEARTS

function createHeart() {

  const heart = document.createElement('span');

  heart.innerHTML = '♡';

  heart.style.position = 'fixed';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.bottom = '-25px';
  heart.style.fontSize = (12 + Math.random() * 14) + 'px';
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
