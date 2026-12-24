// The hero badge: stickers move by pointer or arrow keys, swatches recolour it.
{
  const badge = document.getElementById('badge');
  const swatches = [...document.querySelectorAll('.swatches button')];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  document.documentElement.classList.add('js');

  const toBadge = (event) =>
    new DOMPoint(event.clientX, event.clientY).matrixTransform(badge.getScreenCTM().inverse());

  for (const sticker of badge.querySelectorAll('.sticker')) {
    let x = Number(sticker.dataset.x);
    let y = Number(sticker.dataset.y);
    let grab = null;

    const move = (nextX, nextY) => {
      x = clamp(nextX, 40, 360);
      y = clamp(nextY, 160, 600);
      sticker.setAttribute('transform', `translate(${x} ${y})`);
    };

    sticker.setAttribute('tabindex', '0');
    sticker.setAttribute('role', 'button');
    sticker.setAttribute('aria-label', `${sticker.dataset.name}, move with arrow keys`);

    sticker.addEventListener('pointerdown', (event) => {
      const point = toBadge(event);
      grab = { x: point.x - x, y: point.y - y };
      sticker.setPointerCapture(event.pointerId);
    });
    sticker.addEventListener('pointermove', (event) => {
      if (!grab) return;
      const point = toBadge(event);
      move(point.x - grab.x, point.y - grab.y);
    });
    sticker.addEventListener('lostpointercapture', () => { grab = null; });
    sticker.addEventListener('keydown', (event) => {
      const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key];
      if (!step) return;
      event.preventDefault();
      move(x + step[0], y + step[1]);
    });
  }

  for (const swatch of swatches) {
    swatch.addEventListener('click', () => {
      const colour = swatch.style.getPropertyValue('--c');
      badge.querySelectorAll('.tint').forEach((shape) => shape.setAttribute('fill', colour));
      swatches.forEach((other) => other.setAttribute('aria-pressed', String(other === swatch)));
    });
  }
}
