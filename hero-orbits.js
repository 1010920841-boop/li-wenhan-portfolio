(() => {
  const stage = document.querySelector('.avatar-stage');
  const svg = stage?.querySelector('.hero-orbits');
  const card = stage?.querySelector('.avatar-card');
  if (!svg || !card) return;

  const paths = [0, 1].map(ring => ({
    front: svg.querySelector(`[data-hero-ring="${ring}-front"]`),
    back: svg.querySelector(`[data-hero-ring="${ring}-back"]`)
  }));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const radius = 270, segments = 192, cycleMs = 20000;
  const axisLength = Math.hypot(.1, .98, .15);
  const axis = [.1 / axisLength, .98 / axisLength, .15 / axisLength];
  const viewTilt = -16 * Math.PI / 180;
  const viewCos = Math.cos(viewTilt), viewSin = Math.sin(viewTilt);

  // Two great circles on one sphere. Their radii and relative angle never change.
  const circles = [55, -65].map(degrees => {
    const tilt = degrees * Math.PI / 180;
    const points = new Float64Array((segments + 1) * 3);
    for (let i = 0; i < segments; i++) {
      const angle = i / segments * Math.PI * 2, j = i * 3;
      points[j] = radius * Math.cos(angle);
      points[j + 1] = radius * Math.sin(angle) * Math.cos(tilt);
      points[j + 2] = radius * Math.sin(angle) * Math.sin(tilt);
    }
    points.set(points.subarray(0, 3), segments * 3);
    return points;
  });
  const rotated = new Float64Array((segments + 1) * 3);
  const project = (x, y) => `${(300 + x).toFixed(2)},${(300 + y).toFixed(2)}`;
  let elapsed = 0, startedAt = null, frameId = null, visible = false;

  function position() {
    // offset coordinates stay in the existing 1440px canvas, including CSS zoom.
    stage.style.setProperty('--hero-orbit-x', `${card.offsetLeft + card.offsetWidth / 2}px`);
    stage.style.setProperty('--hero-orbit-y', `${card.offsetTop + card.offsetHeight / 2}px`);
  }

  function render(time) {
    const angle = .6 + (time % cycleMs) / cycleMs * Math.PI * 2;
    const cos = Math.cos(angle), sin = Math.sin(angle), oneMinusCos = 1 - cos;
    const [ax, ay, az] = axis;
    circles.forEach((circle, ring) => {
      // A single fixed-axis rigid rotation avoids compounded-axis tumbling.
      for (let j = 0; j < circle.length; j += 3) {
        const x = circle[j], y = circle[j + 1], z = circle[j + 2];
        const dot = ax * x + ay * y + az * z;
        const rx = x * cos + (ay * z - az * y) * sin + ax * dot * oneMinusCos;
        const ry = y * cos + (az * x - ax * z) * sin + ay * dot * oneMinusCos;
        rotated[j] = viewCos * rx - viewSin * ry;
        rotated[j + 1] = viewSin * rx + viewCos * ry;
        rotated[j + 2] = z * cos + (ax * y - ay * x) * sin + az * dot * oneMinusCos;
      }

      let front = '', back = '', lastSide = null;
      function line(from, to, isFront) {
        const command = (lastSide === isFront ? '' : 'M' + from) + 'L' + to;
        if (isFront) front += command;
        else back += command;
        lastSide = isFront;
      }
      let previous = project(rotated[0], rotated[1]);
      for (let i = 0; i < segments; i++) {
        const j = i * 3, k = j + 3, za = rotated[j + 2], zb = rotated[k + 2];
        const next = project(rotated[k], rotated[k + 1]);
        if ((za >= 0) === (zb >= 0)) line(previous, next, za >= 0);
        else {
          const fraction = za / (za - zb);
          const crossing = project(
            rotated[j] + (rotated[k] - rotated[j]) * fraction,
            rotated[j + 1] + (rotated[k + 1] - rotated[j + 1]) * fraction
          );
          line(previous, crossing, za >= 0);
          line(crossing, next, zb >= 0);
        }
        previous = next;
      }
      paths[ring].front.setAttribute('d', front);
      paths[ring].back.setAttribute('d', back);
    });
  }

  function frame(now) {
    render(elapsed + now - startedAt);
    frameId = requestAnimationFrame(frame);
  }
  function sync() {
    const run = visible && !document.hidden && !reduced.matches;
    if (run && frameId === null) {
      startedAt = performance.now();
      frameId = requestAnimationFrame(frame);
    } else if (!run && frameId !== null) {
      elapsed = (elapsed + performance.now() - startedAt) % cycleMs;
      cancelAnimationFrame(frameId);
      frameId = null;
      startedAt = null;
    }
  }

  const resizeObserver = new ResizeObserver(position);
  resizeObserver.observe(card);
  resizeObserver.observe(stage);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(stage);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  position();
  render(0);
})();
