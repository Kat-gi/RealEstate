document.addEventListener('DOMContentLoaded', () => {
  const offToggle = document.getElementById('toggle-off');
  const onToggle = document.getElementById('toggle-on');
  const offCard = document.querySelector('.post-card.is-off');
  const onCard = document.querySelector('.post-card.is-on');

  function setMode(mode) {
    const isOn = mode === 'on';
    onToggle.setAttribute('aria-pressed', String(isOn));
    offToggle.setAttribute('aria-pressed', String(!isOn));

    onToggle.classList.toggle('active', isOn);
    offToggle.classList.toggle('active', !isOn);

    onCard.classList.toggle('active', isOn);
    offCard.classList.toggle('active', !isOn);
  }

  offToggle.addEventListener('click', () => setMode('off'));
  onToggle.addEventListener('click', () => setMode('on'));

  // Default to ON state like the screenshot
  setMode('on');
});
