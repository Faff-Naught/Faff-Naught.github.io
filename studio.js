const receipt = document.querySelector('.receipt');
const choices = receipt.querySelector('fieldset');
const [faff, naught] = receipt.querySelectorAll('output b');

function splitBill() {
  const puddings = Number(choices.querySelector(':checked').value);
  const amount = count => '£' + (16 + count * 6).toFixed(2);
  faff.textContent = amount(puddings);
  naught.textContent = amount(2 - puddings);
}

choices.addEventListener('change', splitBill);
window.addEventListener('pageshow', splitBill);
choices.hidden = false;

const intro = document.querySelector('.play');
const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');

// Keep the direct link as a fallback and fetch the film only on request.
if (dialog.showModal && video.canPlayType('video/mp4')) {
  intro.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    if (!video.src) video.src = intro.href;
    video.currentTime = 0;
    video.play().catch(() => {}); // Native controls remain available.
  });
  dialog.addEventListener('close', () => video.pause());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
