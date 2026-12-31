const bed = document.querySelector('.flower-bed');
const flowerTemplate = document.querySelector('#flower-template');
const plantSurface = document.querySelector('.plant-surface');
const plantMessage = document.querySelector('.plant-message');

const palettes = [
  { tip: '#ffe6ff', petal: '#eca4e0', center: '#c177b4', glow: '#ffacd9b3' },
  { tip: '#f3f8ff', petal: '#b3cdff', center: '#8b9dda', glow: '#a7d1ffac' },
  { tip: '#fffceb', petal: '#fff0dd', center: '#d2a3be', glow: '#fff1d8b3' },
  { tip: '#f4e9ff', petal: '#cab5fa', center: '#a48ade', glow: '#d6b8ffb3' },
  { tip: '#f8fbff', petal: '#cae0ec', center: '#93b8c5', glow: '#b6ecffd0' },
];

function randomBetween(minimum, maximum) {
  return minimum + Math.random() * (maximum - minimum);
}

function createFlower({ x, height, size, depth, opacity, delay }) {
  const flower = flowerTemplate.content.firstElementChild.cloneNode(true);
  const palette = palettes[Math.floor(Math.random() * palettes.length)];
  const properties = {
    '--x': `${x}%`,
    '--height': `${height}svh`,
    '--head-size': `clamp(${size * 0.73}px, ${size / 22}vw, ${size}px)`,
    '--depth': depth,
    '--opacity': opacity,
    '--delay': `${delay}s`,
    '--turn': `${randomBetween(-28, 28)}deg`,
    '--sway-time': `${randomBetween(1.8, 3.6)}s`,
    '--sway-delay': `${randomBetween(-3.6, 0)}s`,
    '--sway-left': `${randomBetween(-6, -2)}deg`,
    '--sway-right': `${randomBetween(2, 6)}deg`,
    '--tip': palette.tip,
    '--petal': palette.petal,
    '--center': palette.center,
    '--glow': palette.glow,
  };

  for (const [name, value] of Object.entries(properties)) {
    flower.style.setProperty(name, value);
  }

  return flower;
}

const firstFlowers = document.createDocumentFragment();
const rows = [
  { spacing: 48, depth: 1, height: [18, 31], size: [25, 47], opacity: 0.7 },
  { spacing: 42, depth: 2, height: [9, 25], size: [27, 52], opacity: 0.94 },
  { spacing: 63, depth: 3, height: [3, 13], size: [24, 45], opacity: 0.88 },
];

for (const row of rows) {
  const count = Math.max(7, Math.round(bed.clientWidth / row.spacing));
  for (let index = 0; index < count; index += 1) {
    firstFlowers.append(createFlower({
      x: (index + randomBetween(0.05, 0.95)) / count * 100,
      height: randomBetween(...row.height),
      size: randomBetween(...row.size),
      depth: row.depth,
      opacity: row.opacity,
      delay: randomBetween(0.05, 1.2),
    }));
  }
}
bed.append(firstFlowers);

let plantedCount = 0;
plantSurface.addEventListener('click', (event) => {
  const bounds = bed.getBoundingClientRect();
  const x = event.detail ? (event.clientX - bounds.left) / bounds.width * 100 : randomBetween(10, 90);
  const y = event.detail ? (event.clientY - bounds.top) / bounds.height : 0.5;

  const flower = createFlower({
    x: Math.min(98, Math.max(2, x)),
    height: randomBetween(10, 16) + (1 - y) * 16,
    size: randomBetween(36, 53),
    depth: 4,
    opacity: 1,
    delay: 0,
  });

  bed.append(flower);
  plantedCount += 1;
  plantMessage.textContent = `Flowers you’ve planted: ${plantedCount}.`;
});
