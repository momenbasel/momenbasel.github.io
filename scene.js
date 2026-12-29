(() => {
  const button = document.getElementById('scene-toggle');
  const message = document.getElementById('scene-message');
  const panorama = document.querySelector('.panorama');
  const night = new Image();
  night.alt = '';
  night.className = 'moonlight';
  button.hidden = false;

  button.addEventListener('click', async () => {
    if (button.hasAttribute('aria-busy')) return;
    if (!night.isConnected) {
      button.setAttribute('aria-busy', 'true');
      message.textContent = '';
      night.srcset = '/assets/moonlight-small.webp 1200w, /assets/moonlight.webp 1944w';
      night.sizes = '(max-width: 760px) 600px, 100vw';
      night.src = '/assets/moonlight.webp';
      try {
        await night.decode();
        panorama.prepend(night);
        night.getBoundingClientRect();
      } catch {
        message.textContent = 'Couldn’t load moonlight. Try again.';
        return;
      } finally {
        button.removeAttribute('aria-busy');
      }
    }
    const active = document.documentElement.classList.toggle('night');
    button.setAttribute('aria-pressed', String(active));
    button.title = active ? 'Switch to sunset' : 'Switch to moonlight';
  });
})();
