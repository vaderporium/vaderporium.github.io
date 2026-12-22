// The background recording: a pause button, and stillness for people who ask for less motion.
(function () {
  const film = document.getElementById('film');
  const pause = document.getElementById('pause');

  function label() { pause.textContent = film.paused ? 'Play video' : 'Pause video'; }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    film.autoplay = false;
    film.pause();
  }
  pause.hidden = false;
  pause.addEventListener('click', () => {
    if (film.paused) film.play().catch(label); else film.pause();
  });
  film.addEventListener('play', label);
  film.addEventListener('pause', label);
  label();
})();
