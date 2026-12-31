const lock = document.querySelector('.lock');
const date = document.querySelector('#date');
const keypad = document.querySelector('.keypad');
const message = document.querySelector('#message');

function clearMessage() {
  date.removeAttribute('aria-invalid');
  message.textContent = '';
}

date.addEventListener('input', () => {
  date.value = date.value.replace(/[^0-9]/g, '');
  clearMessage();
});

keypad.addEventListener('click', (event) => {
  const button = event.target.closest('[data-key]');
  if (!button) return;

  const key = button.dataset.key;
  if (key === 'clear') {
    date.value = '';
  } else if (key === 'backspace') {
    date.value = date.value.slice(0, -1);
  } else if (date.value.length < date.maxLength) {
    date.value += key;
  }

  clearMessage();
});

lock.addEventListener('submit', (event) => {
  event.preventDefault();

  if (date.value === '143') {
    window.location.assign('garden.html');
    return;
  }

  date.setAttribute('aria-invalid', 'true');
  message.textContent = date.value ? 'Try again.' : 'Enter the code first.';
});
