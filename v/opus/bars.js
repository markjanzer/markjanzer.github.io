(() => {
  'use strict';
  const $ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const phone = matchMedia('(max-width:760px)');

  // One entry per rhyme color. word: label in the key. note: semitones above
  // the root. from/to: mouth shape (first two formants, Hz) at start and end.
  const VOWELS = {
    ay: { word: 'play', note: 12, from: [530, 1840], to: [300, 2250] },
    ee: { word: 'key',  note: 15, from: [280, 2290], to: [270, 2400] },
    eh: { word: 'chess', note: 10, from: [550, 1800], to: [530, 1700] },
    i:  { word: 'rhyme', note: 7, from: [740, 1150], to: [320, 2200] },
    o:  { word: 'phone', note: 5, from: [560, 900], to: [330, 780] },
    oo: { word: 'you', note: 3, from: [310, 900], to: [300, 800] },
    uh: { word: 'puzzle', note: 0, from: [640, 1190], to: [620, 1150] },
    aw: { word: 'song', note: -2, from: [590, 880], to: [560, 840] },
    a:  { word: 'rap', note: 8, from: [690, 1700], to: [670, 1600] },
  };

  /* ---------- turn the notation into a grid ---------- */

  const bars = $('[data-bar]').map((el) => {
    const steps = el.dataset.bar.split('|').flatMap((beat) => {
      const t = beat.trim().split(/\s+/);
      if (t.length !== 4) console.warn('A beat needs 4 steps:', beat, el);
      return t;
    });
    const events = [];
    steps.forEach((t, i) => {
      if (t === '.') return;
      if (t === '-') {
        const last = events[events.length - 1];
        if (last) last.len++;
        if (i === 8) console.warn('Do not hold a syllable across step 9, phones break there:', el);
        return;
      }
      if (t[0] === '(') { events.push({ at: i, len: 1, text: t.replace(/_/g, ' '), adlib: true }); return; }
      const [, hit, text, v, more] = t.match(/^(\^?)([^:]*?)(?::(\w+?))?(-?)$/);
      if (v && !VOWELS[v]) console.warn('Unknown vowel:', v, el);
      events.push({ at: i, len: 1, text, hit: !!hit, v, more: !!more });
    });

    const read = document.createElement('span');
    read.className = 'sr';
    read.append(...el.childNodes);
    const grid = document.createDocumentFragment();
    for (const e of events) {
      const s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      s.className = e.adlib ? 'adlib' : 's' + (e.hit ? ' hit' : '') + (e.v ? ' v-' + e.v : '');
      if (e.adlib) s.textContent = e.text;
      else {
        const b = document.createElement('b');
        b.textContent = e.text;
        s.append(b);
        if (e.v) s.dataset.v = e.v;
      }
      e.el = s;
      grid.append(s);
    }
    el.replaceChildren(read, grid);
    el.classList.add('set');
    return { el, events };
  });
  const sung = bars.flatMap((b) => b.events.filter((e) => !e.adlib));

  function place() {
    const n = phone.matches ? 8 : 16;
    for (const { events } of bars) for (const e of events) {
      e.el.style.gridArea = `${Math.floor(e.at / n) + 1} / ${(e.at % n) + 1} / auto / span ${e.len}`;
    }
  }

  // Stretch every syllable to the time it takes to say. Everything is sized in
  // vw, so this only has to run again when the layout changes, not on resize.
  function fit() {
    place();
    const root = document.documentElement;
    const at = {};
    for (const w of [50, 100, 150]) {
      root.classList.add('m' + w);
      at[w] = sung.map((e) => e.el.firstChild.getBoundingClientRect().width);
      root.classList.remove('m' + w);
    }
    const room = sung.map((e) => {
      const c = getComputedStyle(e.el);
      const left = parseFloat(c.paddingLeft);
      return e.el.getBoundingClientRect().width - left - (e.more ? 0 : left);
    });
    sung.forEach((e, i) => {
      const [a, b, c] = [at[50][i], at[100][i], at[150][i]], r = room[i];
      const w = r <= b ? 50 + 50 * (r - a) / (b - a) : 100 + 50 * (r - b) / (c - b);
      const st = e.el.firstChild.style;
      st.fontStretch = Math.max(50, Math.min(150, w)).toFixed(1) + '%';
      st.transform = r < a ? `scaleX(${(r / a).toFixed(3)})` : r > c ? `scaleX(${Math.min(1.35, r / c).toFixed(3)})` : '';
    });
  }
  place();
  Promise.all(['300 40px Anybody', '850 40px Anybody'].map((f) => document.fonts.load(f))).then(fit, fit);
  phone.addEventListener('change', fit);
  matchMedia('(max-width:1100px)').addEventListener('change', fit);

  /* ---------- sound: a drum machine and a mouth with no consonants ---------- */

  const STEP = 60 / 90 / 4;
  const ROOT = 98;                       // G2
  const BASS = [0, 0, -4, -2];           // one root per bar
  let ac, out, noise;

  function wake() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createDynamicsCompressor();
      const vol = ac.createGain();
      vol.gain.value = 0.7;
      out.connect(vol).connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return ac.resume();
  }
  function env(t, peak, len) {
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    return g;
  }
  let live = new Set();
  function run(node, t, len) {
    node.start(t); node.stop(t + len);
    live.add(node);
    node.onended = () => live.delete(node);
  }
  function hiss(t, peak, len, type, freq) {
    const n = ac.createBufferSource(), f = ac.createBiquadFilter();
    n.buffer = noise; f.type = type; f.frequency.value = freq;
    n.connect(f).connect(env(t, peak, len)).connect(out);
    run(n, t, len);
  }
  function kick(t) {
    const o = ac.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    o.connect(env(t, 0.9, 0.3)).connect(out);
    run(o, t, 0.3);
  }
  function bass(t, semis, len) {
    const o = ac.createOscillator();
    o.type = 'triangle';
    o.frequency.value = ROOT / 2 * 2 ** (semis / 12);
    o.connect(env(t, 0.5, len)).connect(out);
    run(o, t, len);
  }
  function say(e, t) {
    const v = VOWELS[e.v] || { note: e.hit ? 0 : -2, from: [560, 1450], to: [500, 1400] };
    const len = e.len * STEP * (e.more || e.len === 1 ? 0.98 : 0.85);
    const hz = ROOT * 2 ** ((v.note + (e.adlib ? 12 : 0)) / 12);
    const loud = e.adlib ? 0.25 : e.v ? 0.9 : e.hit ? 0.65 : 0.35;
    const o = ac.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(hz * 1.07, t);
    o.frequency.exponentialRampToValueAtTime(hz, t + 0.04);
    o.frequency.setValueAtTime(hz, t + len * 0.7);
    o.frequency.exponentialRampToValueAtTime(hz * 0.93, t + len);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(loud, t + 0.015);
    g.gain.setValueAtTime(loud, t + len * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    [0, 1].forEach((k) => {
      const f = ac.createBiquadFilter();
      f.type = 'bandpass'; f.Q.value = k ? 9 : 5;
      f.frequency.setValueAtTime(v.from[k], t);
      f.frequency.linearRampToValueAtTime(v.to[k], t + len);
      o.connect(f).connect(g);
    });
    g.connect(out);
    run(o, t, len + 0.02);
    if (e.hit) hiss(t, 0.12, 0.035, 'highpass', 2500);
  }

  /* ---------- playing the page ---------- */

  const playBtn = document.getElementById('play');
  const label = document.getElementById('play-label');
  const idle = label.textContent;
  // On a post, only the title is played, and the page stays where it is.
  const solo = document.querySelector('[data-track]');
  const track = solo ? bars.filter((x) => solo.contains(x.el)) : bars;
  const lamps = $('.beats i');
  let timer = 0, frame = 0, queue = [], lit = null, follow = true, wait = 0;

  function light(el) {
    if (lit) lit.classList.remove('now');
    lit = el;
    if (el) el.classList.add('now');
  }
  function stop() {
    clearInterval(timer); cancelAnimationFrame(frame); clearTimeout(wait);
    timer = 0; queue = [];
    light(null);
    lamps.forEach((l) => l.classList.remove('on'));
    live.forEach((n) => { try { n.stop(); } catch { /* already over */ } });
    label.textContent = idle;
  }
  function show(bar) {
    if (!follow) return;
    const r = bar.el.getBoundingClientRect();
    if (r.top > innerHeight * 0.22 && r.bottom < innerHeight * 0.7) return;
    scrollTo({ top: scrollY + r.top - innerHeight * 0.33, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  async function start() {
    label.textContent = 'Stop';
    timer = -1;
    try { await wake(); } catch { stop(); return; }
    if (timer !== -1) return;
    follow = !solo;
    // Start with the first bar on screen, so it also works from halfway down.
    const from = document.querySelector('.top').offsetHeight - 10;
    let b = solo || scrollY < 80 ? 0 : track.findIndex((x) => x.el.getBoundingClientRect().top > from);
    if (b < 0) b = 0;
    let step = 0, t = ac.currentTime + 0.12;
    const tick = () => {
      while (t < ac.currentTime + 0.25 && b < track.length) {
        const bar = track[b], s = step, time = t + (s % 2 ? STEP * 0.14 : 0);
        if (s === 0 || s === 7 || s === 10) kick(time);
        if (s === 4 || s === 12) { hiss(time, 0.5, 0.17, 'bandpass', 1900); }
        if (s % 2 === 0) hiss(time, s % 4 === 2 ? 0.16 : 0.09, 0.05, 'highpass', 7500);
        if (s === 0 || s === 7 || s === 10) bass(time, BASS[b % 4], STEP * 2.6);
        const e = bar.events.find((x) => x.at === s);
        if (e) say(e, time);
        queue.push({ time, bar: s === 0 ? bar : null, beat: s % 4 === 0 ? s / 4 : -1, e, held: bar.events.some((x) => x.at < s && x.at + x.len > s) });
        t += STEP;
        if (++step === 16) { step = 0; b++; }
      }
      if (b >= track.length && t + 0.3 < ac.currentTime) stop();
    };
    tick();
    timer = setInterval(tick, 60);
    const draw = () => {
      while (queue.length && queue[0].time <= ac.currentTime) {
        const q = queue.shift();
        if (q.bar) show(q.bar);
        if (q.beat >= 0) lamps.forEach((l, i) => l.classList.toggle('on', i === q.beat));
        if (q.e) light(q.e.el); else if (!q.held) light(null);
      }
      if (timer) frame = requestAnimationFrame(draw);
    };
    draw();
  }
  playBtn.hidden = false;
  playBtn.addEventListener('click', () => (timer ? stop() : start()));
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer) stop(); });
  // If the reader scrolls for themselves, let them. The music carries on.
  for (const ev of ['wheel', 'touchmove']) addEventListener(ev, () => { follow = false; }, { passive: true });
  addEventListener('keydown', (e) => {
    if (/^(Arrow|Page|Home|End|Tab)/.test(e.key)) follow = false;
    if (e.key === 'Escape') { if (timer) stop(); if (key) only(null); }
  });

  /* ---------- one vowel at a time ---------- */

  const chip = document.getElementById('only');
  const key = document.querySelector('.key');
  if (!key) return;                      // posts have no vowel key
  let current = null;
  function only(v) {
    current = v === current ? null : v;
    document.body.toggleAttribute('data-only', !!current);
    sung.forEach((e) => e.el.classList.toggle('keep', e.v === current));
    $('button', key).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === current));
    chip.hidden = !current;
    if (current) {
      chip.className = 'only v-' + current;
      chip.textContent = 'Show all rhymes';
    }
  }
  const taste = (v) => wake().then(() => say({ v, len: 3, hit: true }, ac.currentTime + 0.02), () => {});

  document.getElementById('key').hidden = false;
  for (const [v, { word }] of Object.entries(VOWELS)) {
    if (!sung.some((e) => e.v === v)) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'v-' + v; b.dataset.v = v; b.textContent = word;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { only(v); if (current) taste(v); });
    key.append(b);
  }
  chip.addEventListener('click', () => { only(null); playBtn.focus(); });
  document.addEventListener('click', (ev) => {
    const s = ev.target.closest('.s[data-v]');
    if (!s || s.closest('a')) return;
    only(s.dataset.v);
    if (current) taste(s.dataset.v);
  });
})();
