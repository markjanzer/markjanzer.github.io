/* Date Due: turns every [data-card] on the page into a flashcard with a due-date slip.
   Scheduling is a small FSRS-style model (FSRS v4 default weights), stored in localStorage. */
(function () {
  'use strict';
  var KEY = 'mj-deck-v1';
  var DAY = 864e5;
  var W = [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61];
  var GRADES = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var cards = [].slice.call(document.querySelectorAll('[data-card][id]')).map(function (el) {
    return { id: el.id, el: el, kind: el.dataset.kind || 'Card', q: el.dataset.q, a: el.dataset.a };
  }).filter(function (c) { return c.q && c.a; });
  var root = document.querySelector('[data-reviewer]');
  if (!cards.length || !root) return;

  /* ── storage ── */
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  /* ── scheduler ── */
  function clamp(d) { return Math.min(10, Math.max(1, d)); }
  function schedule(prev, g, now) {
    var s, d;
    if (!prev || !prev.s) {
      s = W[g - 1];
      d = clamp(W[4] - (g - 3) * W[5]);
    } else {
      var t = Math.max(0, (now - prev.last) / DAY);
      var r = 1 / (1 + t / (9 * prev.s));
      d = clamp(W[7] * W[4] + (1 - W[7]) * (prev.d - W[6] * (g - 3)));
      if (g === 1) {
        s = Math.min(prev.s, W[11] * Math.pow(prev.d, -W[12]) * (Math.pow(prev.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
      } else {
        s = prev.s * (1 + Math.exp(W[8]) * (11 - prev.d) * Math.pow(prev.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) *
          (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
      }
    }
    s = Math.max(0.1, s);
    var days = g === 1 ? 0 : Math.max(g === 2 ? 1 : g === 3 ? 2 : 4, Math.round(s));
    return { s: s, d: d, last: now, days: days, due: g === 1 ? now + 10 * 60000 : now + days * DAY };
  }
  function span(days) {
    if (days <= 0) return '10 min';
    if (days < 30) return days + (days === 1 ? ' day' : ' days');
    if (days < 365) return Math.round(days / 30) + ' mo';
    return (days / 365).toFixed(1) + ' yr';
  }
  function until(ts, now) {
    var ms = ts - now;
    if (ms <= 0) return 'now';
    if (ms < 36e5) return 'in ' + Math.max(1, Math.round(ms / 6e4)) + ' min';
    if (ms < DAY) return 'in ' + Math.round(ms / 36e5) + ' h';
    return 'in ' + span(Math.round(ms / DAY));
  }
  function dateStamp(ts) { var d = new Date(ts); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function isDue(c, now) { var st = state[c.id]; return !st || st.due <= now; }

  /* ── small DOM helper ── */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === 'text') el.textContent = attrs[k];
      else if (k === 'class') el.className = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (kid) { el.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid); });
    return el;
  }

  /* ── slips on each card ── */
  cards.forEach(function (c) {
    c.stamps = h('ol', { 'class': 'slip__stamps', 'aria-label': 'Due dates stamped so far' });
    c.status = h('span', { 'class': 'slip__state' });
    c.el.appendChild(h('div', { 'class': 'slip' }, [h('span', { 'class': 'slip__label', text: 'Date due' }), c.stamps, c.status]));
  });
  function tilt(str) { var n = 0; for (var i = 0; i < str.length; i++) n = (n * 31 + str.charCodeAt(i)) % 97; return (n % 7) - 3; }
  function paintCard(c, freshIndex) {
    var st = state[c.id], now = Date.now();
    c.stamps.textContent = '';
    var log = st && st.log ? st.log.slice(-3) : [];
    log.forEach(function (entry, i) {
      var li = h('li', { text: entry.g === 1 ? 'Again' : dateStamp(entry.due), title: 'Graded ' + GRADES[entry.g] + ' on ' + dateStamp(entry.t) });
      li.style.setProperty('--tilt', tilt(c.id + entry.t) + 'deg');
      if (entry.g === 1) li.className = 'is-again';
      if (freshIndex && i === log.length - 1) li.className += ' is-fresh';
      c.stamps.appendChild(li);
    });
    var returning = st && st.due <= now;
    c.status.className = 'slip__state ' + (!st ? 'is-new' : returning ? 'is-due' : '');
    c.status.textContent = !st ? 'New' : returning ? 'Due now' : 'Back ' + until(st.due, now);
    c.el.classList.toggle('is-due-again', !!returning);
  }
  function paintCounts() {
    var now = Date.now(), n = 0, due = 0, later = 0;
    cards.forEach(function (c) { var st = state[c.id]; if (!st) n++; else if (st.due <= now) due++; else later++; });
    var el = document.querySelector('[data-counts]');
    if (!el) return;
    el.textContent = '';
    el.appendChild(h('b', { 'class': 'c-new', text: n + ' new' }));
    el.appendChild(document.createTextNode(' · '));
    el.appendChild(h('b', { 'class': 'c-due', text: due + ' due' }));
    el.appendChild(document.createTextNode(' · ' + later + ' scheduled'));
  }

  /* ── reviewer ── */
  var face = root.querySelector('[data-r-face]');
  var controls = root.querySelector('[data-r-controls]');
  var kindEl = root.querySelector('[data-r-kind]');
  var progEl = root.querySelector('[data-r-progress]');
  var meter = root.querySelector('[data-r-meter]');
  var queue = [], total = 0, done = 0, revealed = false, started = false;
  face.setAttribute('tabindex', '-1');

  function buildQueue() {
    var now = Date.now();
    // cards that have come back due go first, then new cards in page order
    var back = cards.filter(function (c) { return state[c.id] && state[c.id].due <= now; });
    var fresh = cards.filter(function (c) { return !state[c.id]; });
    queue = back.concat(fresh);
    total = queue.length; done = 0;
  }
  function setMeter() { meter.style.width = (total ? Math.round(done / total * 100) : 100) + '%'; }

  function showIntro() {
    var seen = Object.keys(state).length > 0;
    var back = cards.filter(function (c) { return state[c.id] && state[c.id].due <= Date.now(); }).length;
    kindEl.textContent = 'Review';
    progEl.textContent = queue.length + (queue.length === 1 ? ' card due' : ' cards due');
    face.textContent = ''; controls.textContent = '';
    if (!queue.length) return showDone(true);
    face.appendChild(h('p', { 'class': 'reviewer__q', text: seen
      ? (back ? 'Welcome back. ' + back + (back === 1 ? ' card has' : ' cards have') + ' come due.' : 'Welcome back. There are cards you haven’t seen yet.')
      : queue.length + (queue.length === 1 ? ' card' : ' cards') + ' due for review.' }));
    face.appendChild(h('p', { 'class': 'reviewer__hint', text: seen
      ? 'Your browser remembered where you left off.'
      : 'One question per card on this page. Grade yourself honestly, and each card gets stamped with the date it comes back.' }));
    var b = h('button', { type: 'button', 'class': 'btn btn--main', text: seen ? 'Continue review' : 'Start review' });
    b.addEventListener('click', function () { started = true; showCard(true); });
    controls.appendChild(b);
    setMeter();
  }

  function showCard(focus) {
    if (!queue.length) return showDone(false);
    var c = queue[0];
    revealed = false;
    kindEl.textContent = c.kind + (state[c.id] ? ' · review' : ' · new');
    progEl.textContent = (done + 1) + ' of ' + total;
    face.textContent = ''; controls.textContent = '';
    face.appendChild(h('p', { 'class': 'reviewer__q', text: c.q }));
    face.appendChild(h('p', { 'class': 'reviewer__hint', text: state[c.id] ? 'You’ve seen this one before.' : 'Haven’t read that card yet? Take a guess, then look.' }));
    var b = h('button', { type: 'button', 'class': 'btn btn--main', text: 'Show answer' });
    b.addEventListener('click', reveal);
    controls.appendChild(b);
    setMeter();
    if (focus) b.focus({ preventScroll: true });
  }

  function reveal() {
    var c = queue[0];
    if (!c || revealed) return;
    revealed = true;
    var hint = face.querySelector('.reviewer__hint'); if (hint) hint.remove();
    face.appendChild(h('p', { 'class': 'reviewer__a', text: c.a }));
    face.appendChild(h('p', { 'class': 'reviewer__goto' }, [h('a', { href: '#' + c.id, text: 'Read the whole card ↓' })]));
    controls.textContent = '';
    controls.appendChild(h('p', { text: 'How well did you know it? Keys 1 to 4 work too.' }));
    var now = Date.now();
    [1, 2, 3, 4].forEach(function (g) {
      var b = h('button', { type: 'button', 'class': 'btn', 'data-g': g }, [GRADES[g], h('small', { text: span(schedule(state[c.id], g, now).days) })]);
      b.setAttribute('aria-label', GRADES[g] + ', comes back in ' + span(schedule(state[c.id], g, now).days));
      b.addEventListener('click', function () { grade(g); });
      controls.appendChild(b);
    });
    face.focus({ preventScroll: true });
  }

  function grade(g) {
    var c = queue.shift();
    if (!c) return;
    var now = Date.now();
    var next = schedule(state[c.id], g, now);
    var log = (state[c.id] && state[c.id].log || []).concat([{ t: now, g: g, due: next.due }]).slice(-8);
    state[c.id] = { s: next.s, d: next.d, last: now, due: next.due, log: log };
    save();
    if (g === 1) queue.push(c); else done++;
    paintCard(c, true); paintCounts();
    showCard(true);
  }

  function showDone(quiet) {
    var now = Date.now(), soonest = null;
    cards.forEach(function (c) { var st = state[c.id]; if (st && (soonest === null || st.due < soonest)) soonest = st.due; });
    kindEl.textContent = 'Review';
    progEl.textContent = 'Nothing due';
    face.textContent = ''; controls.textContent = '';
    face.appendChild(h('p', { 'class': 'reviewer__q', text: quiet ? 'Nothing due today.' : 'Deck done. Nothing due.' }));
    face.appendChild(h('p', { 'class': 'reviewer__a', text: 'The next card comes back ' + (soonest ? until(soonest, now) + ', on ' + dateStamp(soonest) : 'later') + '. You don’t have to remember that. Your browser will.' }));
    face.appendChild(h('p', { 'class': 'reviewer__hint', text: 'One of the posts argues the best reward is a social one, and that one person is enough. I can be the one person.' }));
    controls.appendChild(h('a', { 'class': 'btn btn--main', href: 'mailto:hello@markjanzer.com?subject=' + encodeURIComponent('I finished the deck'), text: 'Tell me you finished' }));
    done = total; setMeter();
    if (!quiet) face.focus({ preventScroll: true });
  }

  root.addEventListener('keydown', function (e) {
    if (!revealed || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key >= '1' && e.key <= '4') { e.preventDefault(); grade(+e.key); }
  });

  var reset = document.querySelector('[data-reset]');
  if (reset) reset.addEventListener('click', function () {
    state = {}; try { localStorage.removeItem(KEY); } catch (e) {}
    started = false; init();
    reset.textContent = 'Forgotten. Every card is new again.';
  });

  function init() {
    cards.forEach(function (c) { paintCard(c, false); });
    paintCounts(); buildQueue(); showIntro();
  }
  init();
  // keep "due now" honest if the tab stays open
  setInterval(function () { cards.forEach(function (c) { paintCard(c, false); }); paintCounts(); if (!started) { buildQueue(); showIntro(); } }, 60000);
})();
