const envelope = document.querySelector('.envelope');
const letterDialog = document.querySelector('#love-letter');
const letterToggles = document.querySelectorAll('[data-letter-toggle]');

for (const toggle of letterToggles) {
  toggle.addEventListener('click', () => {
    envelope.classList.add('is-open');
    letterDialog.showModal();
  });
}

letterDialog.addEventListener('close', () => {
  envelope.classList.remove('is-open');
});
