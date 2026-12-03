/* Four current-keyword images. No shared banner or hardcoded image addresses. */
(() => {
  'use strict';
  document.querySelectorAll('[data-t42-carousel]').forEach(root => {
    const slides = [...root.querySelectorAll('.t42-slide')];
    const dots = [...root.querySelectorAll('[data-t42-slide]')];
    const controls = root.querySelector('.t42-carousel-controls');
    const pause = root.querySelector('[data-t42-pause]');
    const status = root.querySelector('.t42-carousel-status');
    const seen = new Set();
    const usable = slides.map((image, index) => ({image, dot: dots[index]})).filter(({image, dot}) => {
      const source = image.getAttribute('src');
      const valid = source && !source.includes('{') && !seen.has(source);
      image.hidden = true;
      dot.hidden = !valid;
      if (valid) seen.add(source);
      return valid;
    });
    let index = 0, timer = null, hovered = false, focused = false, onScreen = true;
    let paused = matchMedia('(prefers-reduced-motion:reduce)').matches;
    function stop() {clearInterval(timer); timer = null;}
    function schedule() {
      stop();
      if (!paused && !hovered && !focused && onScreen && !document.hidden && usable.length > 1) timer = setInterval(() => show(index + 1), 4500);
    }
    function show(next, manual = false) {
      if (!usable.length) return;
      index = (next + usable.length) % usable.length;
      usable.forEach(({image, dot}, number) => {image.hidden = number !== index; dot.setAttribute('aria-pressed', String(number === index));});
      root.dataset.t42Active = String(index);
      status.textContent = `${index + 1} / ${usable.length}`;
      status.setAttribute('aria-live', manual ? 'polite' : 'off');
      if (manual) schedule();
    }
    function syncPause() {
      pause.textContent = paused ? '▶' : 'Ⅱ';
      pause.setAttribute('aria-label', paused ? 'Putar tayangan otomatis' : 'Jeda tayangan otomatis');
      pause.setAttribute('aria-pressed', String(paused));
      schedule();
    }
    controls.hidden = usable.length < 2;
    usable.forEach(({dot}, number) => dot.addEventListener('click', () => show(number, true)));
    root.querySelector('[data-t42-prev]').addEventListener('click', () => show(index - 1, true));
    root.querySelector('[data-t42-next]').addEventListener('click', () => show(index + 1, true));
    pause.addEventListener('click', () => {paused = !paused; syncPause();});
    root.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1), true);}
    });
    root.addEventListener('mouseenter', () => {hovered = true; schedule();});
    root.addEventListener('mouseleave', () => {hovered = false; schedule();});
    root.addEventListener('focusin', () => {focused = true; schedule();});
    root.addEventListener('focusout', event => {focused = root.contains(event.relatedTarget); schedule();});
    document.addEventListener('visibilitychange', schedule);
    if (typeof IntersectionObserver === 'function') new IntersectionObserver(entries => {onScreen = entries[0].isIntersecting; schedule();}).observe(root);
    show(0); syncPause();
  });
})();
