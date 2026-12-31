
const envelope = document.getElementById('envelope');
const openButton = document.getElementById('openLetter');

const intro = document.getElementById('intro');
const letterSection = document.getElementById('letterSection');

const finalButton = document.getElementById('finalButton');
const finalSection = document.getElementById('finalSection');

// open the envelope
openButton.addEventListener('click', () => {

  openButton.disabled = true;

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

// reveal the final surprise
finalButton.addEventListener('click', () => {

  letterSection.classList.add('hidden');

  finalSection.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

});

// subtle floating hearts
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
