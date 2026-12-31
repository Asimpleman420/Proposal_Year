const stars = document.querySelector('.stars');

// Keep the same sky on each visit.
let starSeed = 123;
function nextStarValue() {
  starSeed = (starSeed * 16807) % 2147483647;
  return starSeed / 2147483647;
}

const sky = document.createDocumentFragment();
for (let index = 0; index < 76; index += 1) {
  const star = document.createElement('span');
  star.className = 'star';
  star.style.left = `${nextStarValue() * 100}%`;
  star.style.top = `${nextStarValue() * 100}%`;
  star.style.opacity = 0.15 + nextStarValue() * 0.52;
  star.style.setProperty('--size', `${0.8 + nextStarValue() * 1.3}px`);
  sky.append(star);
}
stars.append(sky);
