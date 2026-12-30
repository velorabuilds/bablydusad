(() => {
  const video = document.querySelector('#atelier-film');
  const stage = document.querySelector('.film-stage');
  const button = document.querySelector('#film-control');
  const progress = document.querySelector('.film-progress span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  let manuallyPaused = false;
  let motionPaused = reduced.matches;

  const label = () => {
    button.textContent = video.paused ? 'Play film' : 'Pause film';
    button.setAttribute('aria-label', button.textContent);
  };
  const sync = () => {
    if (!visible || document.hidden || manuallyPaused || motionPaused) {
      video.pause();
    } else {
      video.play().catch(label);
    }
    label();
  };
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  video.addEventListener('loadedmetadata', sync);
  video.addEventListener('error', () => { button.hidden = true; });
  video.addEventListener('timeupdate', () => {
    if (Number.isFinite(video.duration) && video.duration > 0)
      progress.style.transform = 'scaleX(' + video.currentTime / video.duration + ')';
  });
  button.addEventListener('click', () => {
    if (video.paused) {
      manuallyPaused = false;
      motionPaused = false;
    } else {
      manuallyPaused = true;
    }
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold: 0 }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => {
    motionPaused = reduced.matches;
    sync();
  });
  sync();
})();
