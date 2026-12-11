(() => {
  const track = document.querySelector('#project-track');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverCapable = matchMedia('(hover: hover)');
  const originals = [...track.children];
  // Duplicate visuals for a seamless loop; only original cards enter the tab order.
  for (let set = 0; set < 2; set++) {
    originals.forEach(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('button, a').forEach(control => control.tabIndex = -1);
      track.append(clone);
    });
  }
  let stopped = reduced.matches;
  let touching = false;
  let pointerHeld = false;
  let scrollbarHovered = false;
  let visible = false;
  let manualUntil = 0;
  let previous = 0;
  let position = 0;
  let lastAutoScroll = track.scrollLeft;
  function cycleWidth() { return track.children[originals.length].offsetLeft - track.children[0].offsetLeft; }
  function overScrollbar(event) {
    const bounds = track.getBoundingClientRect();
    const scale = bounds.height / track.offsetHeight;
    const height = Math.max(10, track.offsetHeight - track.clientHeight) * scale;
    return event.clientX >= bounds.left && event.clientX <= bounds.right &&
      event.clientY >= bounds.bottom - height && event.clientY <= bounds.bottom;
  }
  function trackPointer(event) {
    if (event.pointerType !== 'touch') scrollbarHovered = overScrollbar(event);
  }
  track.addEventListener('pointerenter', trackPointer, { passive: true });
  track.addEventListener('pointermove', trackPointer, { passive: true });
  track.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    // Do not capture or cancel the pointer: the browser owns native thumb dragging.
    pointerHeld = true;
    scrollbarHovered = event.pointerType !== 'touch' && overScrollbar(event);
    track.classList.toggle('is-scrollbar-dragging', scrollbarHovered);
    position = track.scrollLeft;
  }, { passive: true });
  function releasePointer(event) {
    if (!pointerHeld) return;
    pointerHeld = false;
    scrollbarHovered = event?.type === 'pointerup' && event.pointerType !== 'touch' && overScrollbar(event);
    track.classList.remove('is-scrollbar-dragging');
    position = lastAutoScroll = track.scrollLeft;
    previous = performance.now();
    if (!touching) manualUntil = 0;
  }
  window.addEventListener('pointerup', releasePointer, { capture: true, passive: true });
  window.addEventListener('pointercancel', releasePointer, { capture: true, passive: true });
  window.addEventListener('blur', releasePointer);
  track.addEventListener('scroll', () => {
    // Native drags, keyboard scrolling and momentum can also move the track.
    // Only extend the pause for changes not made by the autoplay frame itself.
    if (Math.abs(track.scrollLeft - lastAutoScroll) > .5) {
      position = lastAutoScroll = track.scrollLeft;
      if (!pointerHeld) manualUntil = Math.max(manualUntil, performance.now() + 160);
    }
  }, { passive: true });
  track.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  const touchEnd = () => { touching = false; manualUntil = performance.now() + 5000; };
  track.addEventListener('touchend', touchEnd, { passive: true });
  track.addEventListener('touchcancel', touchEnd, { passive: true });
  track.addEventListener('wheel', () => { manualUntil = performance.now() + 5000; }, { passive: true });
  // Leaving the carousel clears the manual-scroll delay immediately.
  track.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    scrollbarHovered = false;
    if (!pointerHeld) manualUntil = 0;
    position = track.scrollLeft;
    previous = performance.now();
  });
  function step(direction) {
    manualUntil = performance.now() + 5000;
    const width = cycleWidth();
    if (direction < 0 && track.scrollLeft < width / originals.length) track.scrollLeft += width;
    if (direction > 0 && track.scrollLeft >= width * 2) track.scrollLeft -= width;
    track.scrollBy({ left: direction * width / originals.length, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  document.querySelector('#projects-prev').addEventListener('click', () => step(-1));
  document.querySelector('#projects-next').addEventListener('click', () => step(1));
  track.addEventListener('keydown', event => {
    if (event.target === track && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  reduced.addEventListener('change', () => { stopped = reduced.matches; });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { threshold: 0.1 }).observe(track);
  function frame(now) {
    const dt = previous ? Math.min(now - previous, 50) : 0;
    previous = now;
    const focused = track.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    const hovered = hoverCapable.matches && track.querySelector('.project-card:hover');
    if (stopped || touching || pointerHeld || scrollbarHovered || focused || hovered || !visible || document.hidden || now < manualUntil || document.querySelector('dialog[open]')) {
      position = track.scrollLeft;
    } else {
      const width = cycleWidth();
      position += dt * 0.0286; // 28.6 px/s: 10% faster than the original 26 px/s.
      // Manual dragging may stop in any repeated set. Preserve that location
      // until the actual end, then move by one visually identical full set.
      if (width && position >= track.scrollWidth - track.clientWidth) position -= width;
      track.scrollLeft = position;
      lastAutoScroll = track.scrollLeft;
    }
    requestAnimationFrame(frame);
  }
  new ResizeObserver(() => { position = track.scrollLeft; }).observe(track);
  requestAnimationFrame(frame);
})();
