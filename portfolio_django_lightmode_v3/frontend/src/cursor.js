// Custom cursor: a dot on the pointer and a ring that trails behind it.
// Mouse and trackpad only; touch screens keep their normal behaviour.
export function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const root = document.documentElement;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const [dot, ring] = ['cursor-dot', 'cursor-ring'].map((name) => {
    const el = document.createElement('div');
    el.className = name;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
  });

  let x = 0;
  let y = 0;
  let rx = 0;
  let ry = 0;
  let frame = 0;

  const place = (el, px, py) => {
    el.style.translate = `${px}px ${py}px`;
  };

  // Runs only while the ring is catching up with the pointer.
  const follow = () => {
    const ease = calm.matches ? 1 : 0.18;
    rx += (x - rx) * ease;
    ry += (y - ry) * ease;
    place(ring, rx, ry);
    frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(follow) : 0;
  };

  const hide = () => root.classList.remove('has-cursor');

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return hide();
    x = e.clientX;
    y = e.clientY;
    if (!root.classList.contains('has-cursor')) {
      rx = x;
      ry = y;
      place(ring, rx, ry);
      root.classList.add('has-cursor');
    }
    place(dot, x, y);
    if (!frame) frame = requestAnimationFrame(follow);

    const target = e.target instanceof Element ? e.target : null;
    ring.classList.toggle('is-active', !!target?.closest('a, button, [role="button"], summary, label'));
    // Text fields keep the native text cursor.
    root.classList.toggle('cursor-text', !!target?.closest('input, textarea, select'));
  });
  root.addEventListener('pointerleave', hide);
}
