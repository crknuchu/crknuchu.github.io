const menu = [...document.querySelectorAll('.menu a')];
if (menu.length) {
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    const index = menu.indexOf(document.activeElement);
    if (index < 0 && document.activeElement !== document.body) return;
    event.preventDefault();
    const next = event.key === 'ArrowDown' ? index + 1 : (index < 0 ? -1 : index - 1);
    menu[(next + menu.length) % menu.length].focus();
  });
}

const sound = document.querySelector('#sound');
if (window.AudioContext) {
  let audio;
  let enabled = false;
  function beep() {
    if (!enabled) return;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.type = 'square';
    tone.frequency.value = 660;
    volume.gain.value = 0.025;
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.07);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.08);
  }
  sound.hidden = false;
  sound.onclick = () => {
    audio ??= new AudioContext();
    audio.resume();
    enabled = !enabled;
    sound.textContent = enabled ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(enabled));
    beep();
  };
  document.querySelectorAll('a,summary').forEach(item => {
    item.addEventListener('pointerenter', beep);
    item.addEventListener('focus', beep);
  });
}
