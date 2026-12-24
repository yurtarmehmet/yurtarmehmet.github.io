// The badge: stickers move by pointer or arrow keys, a tap asks their question,
// and swatches recolour it.
{
  const badge = document.getElementById('badge');
  const swatches = [...document.querySelectorAll('.swatches button')];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const toBadge = (event) =>
    new DOMPoint(event.clientX, event.clientY).matrixTransform(badge.getScreenCTM().inverse());

  for (const sticker of badge.querySelectorAll('.sticker')) {
    let x = Number(sticker.dataset.x);
    let y = Number(sticker.dataset.y);
    let grab = null;
    const ask = () => document.dispatchEvent(new CustomEvent('ask', { detail: sticker.dataset.ask }));

    const move = (nextX, nextY) => {
      x = clamp(nextX, 40, 360);
      y = clamp(nextY, 160, 600);
      sticker.setAttribute('transform', `translate(${x} ${y})`);
    };

    sticker.setAttribute('tabindex', '0');
    sticker.setAttribute('role', 'button');
    sticker.setAttribute('aria-label', `${sticker.dataset.name}, move with arrow keys, press Enter to ask: ${sticker.dataset.ask}`);

    sticker.addEventListener('pointerdown', (event) => {
      const point = toBadge(event);
      grab = { x: point.x - x, y: point.y - y, startX: event.clientX, startY: event.clientY, moved: false };
      sticker.setPointerCapture(event.pointerId);
    });
    sticker.addEventListener('pointermove', (event) => {
      if (!grab) return;
      if (!grab.moved && Math.hypot(event.clientX - grab.startX, event.clientY - grab.startY) < 6) return;
      grab.moved = true;
      const point = toBadge(event);
      move(point.x - grab.x, point.y - grab.y);
    });
    sticker.addEventListener('pointerup', () => { if (grab && !grab.moved) ask(); });
    sticker.addEventListener('lostpointercapture', () => { grab = null; });
    sticker.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); ask(); return; }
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
