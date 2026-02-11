const flowerField = document.getElementById('flowerField');
const bouquetPop = document.getElementById('bouquetPop');
const progressBar = document.getElementById('progressBar');
const audioButton = document.getElementById('audioButton');
const player = document.getElementById('enchantedPlayer');

const totalFlowers = 28;
const flowers = [];

for (let i = 0; i < totalFlowers; i++) {
  const flower = document.createElement('div');
  flower.className = 'flower';

  for (let j = 0; j < 5; j++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    flower.appendChild(petal);
  }

  const core = document.createElement('span');
  core.className = 'core';
  flower.appendChild(core);

  flowerField.appendChild(flower);
  flowers.push(flower);
}

function handleBloom() {
  const doc = document.documentElement;
  const maxScroll = doc.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;

  const bloomCount = Math.floor(ratio * flowers.length);

  flowers.forEach((flower, index) => {
    if (index <= bloomCount) {
      flower.classList.add('bloom');
    }
  });

  progressBar.style.width = `${Math.min(ratio * 100, 100)}%`;

  if (ratio > 0.93) {
    bouquetPop.classList.add('show');
  } else {
    bouquetPop.classList.remove('show');
  }
}

window.addEventListener('scroll', handleBloom, { passive: true });
window.addEventListener('resize', handleBloom);
handleBloom();

audioButton.addEventListener('click', () => {
  const src = player.src;
  if (!src.includes('autoplay=1')) {
    player.src = src.replace('autoplay=0', 'autoplay=1');
  }
  audioButton.textContent = '💖 Enchanted is playing';
  audioButton.disabled = true;
});
