const replay = document.querySelector('.adapter-replay');
const thread = replay.querySelector('.replay-thread');
const messages = thread.querySelectorAll('[data-turn]');
const mode = replay.querySelector('[data-replay-mode]');
const controls = replay.querySelector('[data-replay-controls]');
const tabs = replay.querySelector('[data-replay-tabs]');
const stepButtons = [...tabs.querySelectorAll('button')];
const back = replay.querySelector('[data-replay-back]');
const next = replay.querySelector('[data-replay-next]');
const progress = replay.querySelector('[data-replay-progress]');

let step = 0;

function showStep() {
  for (const message of messages) {
    message.hidden = Number(message.dataset.turn) > step;
  }
  progress.textContent = stepButtons[step].textContent;
  stepButtons.forEach((button, index) => {
    if (index === step) {
      button.setAttribute('aria-current', 'step');
    } else {
      button.removeAttribute('aria-current');
    }
  });
  back.disabled = step === 0;
  next.hidden = step === stepButtons.length - 1;
  const currentTurn = thread.querySelector(`[data-turn="${step}"]`);
  const turnOffset = currentTurn.getBoundingClientRect().top - thread.getBoundingClientRect().top;
  thread.scrollTop += turnOffset - 16;
}

back.addEventListener('click', () => {
  step -= 1;
  showStep();
  if (back.disabled) next.focus();
});

next.addEventListener('click', () => {
  step += 1;
  showStep();
  if (next.hidden) back.focus();
});

stepButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    step = index;
    showStep();
  });
});

tabs.hidden = false;
mode.hidden = false;
controls.hidden = false;
replay.classList.add('is-interactive');
showStep();
