(() => {
  const cases = [...document.querySelectorAll('.case')];
  const glass = document.getElementById('glass');
  const lens = glass.querySelector('.lens');
  const all = document.getElementById('all');
  const say = document.getElementById('say');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const NONE = 'circle(0px at 0px 0px)';
  let x = 0, y = 0;           // centre of the glass, in page coordinates
  let moved = false;          // has the visitor moved it?

  const face = c => c.querySelector('.devil');

  function paint() {
    const r = glass.offsetWidth / 2 - 4;
    glass.style.transform = `translate(${x - glass.offsetWidth / 2}px, ${y - glass.offsetHeight / 2}px)`;
    for (const c of cases) {
      if (c.classList.contains('flipped') || c.classList.contains('wiping')) continue;
      const b = c.getBoundingClientRect();
      const lx = x - (b.left + scrollX), ly = y - (b.top + scrollY);
      const hit = Math.hypot(lx - Math.max(0, Math.min(lx, b.width)), ly - Math.max(0, Math.min(ly, b.height))) < r;
      face(c).style.clipPath = hit ? `circle(${r}px at ${lx}px ${ly}px)` : NONE;
    }
  }

  function clamp() {
    const half = glass.offsetWidth / 2;
    x = Math.max(half * .4, Math.min(x, document.documentElement.clientWidth - half * .4));
    y = Math.max(half, Math.min(y, document.querySelector('main').offsetTop + document.querySelector('main').offsetHeight - half));
  }

  function goHome() {
    const b = document.querySelector('.hero .devil .home').getBoundingClientRect();
    x = b.left + scrollX + b.width / 2;
    y = b.top + scrollY + b.height / 2;
  }

  // ---- one case at a time ----
  function flip(c, on, instant) {
    if (c.classList.contains('flipped') === on) return;
    const f = face(c), m = c.querySelector('.mark'), btn = c.querySelector('.object');
    const b = c.getBoundingClientRect();
    const a = (btn || c).getBoundingClientRect();
    const ox = a.left + a.width / 2 - b.left, oy = a.top + a.height / 2 - b.top;
    const far = Math.hypot(Math.max(ox, b.width - ox), Math.max(oy, b.height - oy)) + 4;
    const full = `circle(${far}px at ${ox}px ${oy}px)`, shut = `circle(0px at ${ox}px ${oy}px)`;
    const animate = !instant && !still.matches;
    clearTimeout(c._t);
    c.classList.remove('wiping');
    f.style.clipPath = on ? shut : full;
    if (animate) { f.offsetWidth; c.classList.add('wiping'); }
    f.style.clipPath = on ? full : shut;
    c.classList.toggle('flipped', on);
    f.inert = !on; m.inert = on;
    if (btn) {
      btn.setAttribute('aria-pressed', on);
      btn.firstChild.textContent = on ? 'Withdrawn' : 'Object!';
    }
    const done = () => {
      c.classList.remove('wiping');
      if (on) f.style.clipPath = 'none'; else paint();
    };
    if (animate) c._t = setTimeout(done, 520); else done();
  }

  for (const c of cases) {
    const btn = c.querySelector('.object');
    if (!btn) continue;
    btn.setAttribute('aria-label', 'Object to ' + btn.dataset.about);
    btn.addEventListener('click', () => {
      const on = !c.classList.contains('flipped');
      flip(c, on);
      say.textContent = on ? face(c).textContent.replace(/\s+/g, ' ').trim() : 'Objection withdrawn.';
    });
  }

  // ---- the whole page ----
  all.addEventListener('click', () => {
    const on = all.getAttribute('aria-checked') !== 'true';
    all.setAttribute('aria-checked', on);
    document.body.classList.toggle('all-flipped', on);
    let n = 0;
    for (const c of cases) {
      const b = c.getBoundingClientRect();
      const seen = b.bottom > 0 && b.top < innerHeight;
      clearTimeout(c._q);
      if (seen && !still.matches) c._q = setTimeout(() => flip(c, on), 70 * n++);
      else flip(c, on, true);
    }
    say.textContent = on ? 'Showing the devil’s side of the whole page.' : 'Showing Mark’s side.';
  });

  // ---- the glass ----
  let drag = null, pointer = null, frame = 0;

  function follow() {
    if (!drag) return;
    const edge = 70;
    const v = pointer.y < edge + 40 ? -10 : pointer.y > innerHeight - edge ? 10 : 0;
    if (v && drag.travelled) scrollBy({ top: v, behavior: 'instant' });
    x = pointer.x + scrollX - drag.dx;
    y = pointer.y + scrollY - drag.dy;
    clamp(); paint();
    frame = requestAnimationFrame(follow);
  }
  glass.addEventListener('pointerdown', e => {
    if (e.button) return;
    stopDemo();
    moved = true;
    pointer = { x: e.clientX, y: e.clientY };
    lens.blur();
    drag = { dx: e.clientX + scrollX - x, dy: e.clientY + scrollY - y, sx: e.clientX, sy: e.clientY, travelled: false };
    e.target.setPointerCapture(e.pointerId);
    e.preventDefault();
    cancelAnimationFrame(frame); follow();
  });
  glass.addEventListener('pointermove', e => {
    if (!drag) return;
    pointer = { x: e.clientX, y: e.clientY };
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 12) drag.travelled = true;
  });
  const drop = () => { drag = null; cancelAnimationFrame(frame); };
  glass.addEventListener('pointerup', drop);
  glass.addEventListener('pointercancel', drop);

  lens.addEventListener('keydown', e => {
    const step = e.shiftKey ? 120 : 40;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (e.key === 'Escape') { moved = false; goHome(); paint(); return; }
    if (!d) return;
    e.preventDefault(); stopDemo(); moved = true;
    x += d[0]; y += d[1]; clamp(); paint();
    const b = glass.getBoundingClientRect();
    if (b.top < 100) scrollBy({ top: b.top - 100, behavior: 'instant' });
    if (b.bottom > innerHeight) scrollBy({ top: b.bottom - innerHeight + 40, behavior: 'instant' });
  });

  document.getElementById('fetch').addEventListener('click', () => {
    if (all.getAttribute('aria-checked') === 'true') all.click();
    stopDemo(); moved = true;
    x = scrollX + document.documentElement.clientWidth / 2;
    y = scrollY + innerHeight / 2;
    clamp(); paint();
    lens.focus({ preventScroll: true });
  });

  // a small nudge on arrival, so it is obvious the glass moves
  let demo = 0;
  function stopDemo() { cancelAnimationFrame(demo); demo = 0; }
  function nudge() {
    if (still.matches || moved || scrollY > 50) return;
    const x0 = x, y0 = y, t0 = performance.now();
    const step = t => {
      const p = Math.max(0, Math.min(1, (t - t0) / 1800));
      const w = Math.sin(p * Math.PI);
      x = x0 - w * Math.sin(p * Math.PI) * glass.offsetWidth * .55;
      y = y0 - Math.sin(p * Math.PI * 2) * 26;
      paint();
      if (p < 1) demo = requestAnimationFrame(step);
    };
    demo = requestAnimationFrame(step);
  }

  function layout() {
    if (!moved) { stopDemo(); goHome(); }
    clamp(); paint();
  }
  glass.hidden = false;
  addEventListener('resize', () => {
    for (const c of cases) if (c.classList.contains('flipped')) face(c).style.clipPath = 'none';
    layout();
  });
  new ResizeObserver(layout).observe(document.querySelector('main'));
  layout();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { layout(); setTimeout(nudge, 700); });
})();
