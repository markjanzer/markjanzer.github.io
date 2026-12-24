// Extras for a post page. Runs before bars.js, which draws the bars.
(() => {
  'use strict';

  // A title nobody has written bars for: one word per step, long words held for
  // two. No rhyme colors, because spelling doesn't say what a word sounds like.
  for (const el of document.querySelectorAll('[data-words]')) {
    const steps = [];
    for (const raw of el.dataset.words.split(/[\s\u2013\u2014]+/)) {
      const word = raw.replace(/[^\p{L}\p{N}’'&%$+#?!-]/gu, '').replace(/^-+|-+$/g, '');
      if (!word) continue;
      const long = word.length > 6;
      // Don't hold a word across a line break: phones break in the middle of a bar.
      if (long && steps.length % 8 === 7) steps.push('.');
      steps.push((word.length > 3 ? '^' : '') + word);
      if (long) steps.push('-');
    }
    while (steps.length % 16) steps.push('.');
    for (let i = 0; i < steps.length; i += 16) {
      const bar = el.cloneNode();
      bar.removeAttribute('data-words');
      bar.dataset.bar = [0, 4, 8, 12].map((n) => steps.slice(i + n, i + n + 4).join(' ')).join(' | ');
      el.before(bar);
    }
    el.remove();
  }

  // How far through the post you are, in sixteen steps.
  const meter = document.getElementById('progress');
  const prose = document.getElementById('prose');
  const cells = Array.from({ length: 16 }, () => meter.appendChild(document.createElement('i')));
  let due = 0;
  const update = () => {
    due = 0;
    const r = prose.getBoundingClientRect();
    const end = Math.max(1, r.bottom + scrollY - innerHeight);
    const done = scrollY <= 0 ? 0 : Math.ceil(Math.min(1, scrollY / end) * 16);
    cells.forEach((c, i) => c.classList.toggle('on', i < done));
  };
  const ask = () => { due = due || requestAnimationFrame(update); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  update();
})();
