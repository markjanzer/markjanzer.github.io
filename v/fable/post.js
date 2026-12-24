/* Date Due, post page. Reads the deck from the homepage (/v/fable/), so the post's card keeps the
   same question, due date and stamps here as it has there. State is shared through localStorage.
   The scheduler is the same small FSRS-style model as deck.js: keep the two in step. */
(function () {
  'use strict';
  var HOME = '/v/fable/';
  var KEY = 'mj-deck-v1';
  var DAY = 864e5;
  var W = [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61];
  var GRADES = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (!window.fetch || !window.DOMParser) return;

  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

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
  function tilt(str) { var n = 0; for (var i = 0; i < str.length; i++) n = (n * 31 + str.charCodeAt(i)) % 97; return (n % 7) - 3; }
  function path(href) { try { return new URL(href, location.origin).pathname.replace(/\/index\.html$/, '/'); } catch (e) { return ''; } }

  fetch(HOME).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var deck = [].slice.call(doc.querySelectorAll('[data-card][id]')).map(function (el) {
      return {
        id: el.id, q: el.getAttribute('data-q'), a: el.getAttribute('data-a'),
        links: [].slice.call(el.querySelectorAll('h3 a[href]')).map(function (a) { return path(a.getAttribute('href')); })
      };
    }).filter(function (c) { return c.q && c.a; });
    if (!deck.length) return;
    run(deck);
  }).catch(function () {});

  function run(deck) {
    function find(href) {
      var p = path(href);
      return deck.filter(function (c) { return c.links.indexOf(p) > -1; })[0];
    }

    /* slips on this post's card and on the other posts' cards */
    var slips = [];
    [].forEach.call(document.querySelectorAll('[data-post-card]'), function (el) {
      var c = find(el.getAttribute('data-href'));
      if (!c) return;
      var s = { c: c, el: el, stamps: h('ol', { 'class': 'slip__stamps', 'aria-label': 'Due dates stamped so far' }), status: h('span', { 'class': 'slip__state' }) };
      el.appendChild(h('div', { 'class': 'slip' }, [h('span', { 'class': 'slip__label', text: 'Date due' }), s.stamps, s.status]));
      slips.push(s);
    });
    function paint(fresh) {
      var now = Date.now(), n = 0, due = 0, later = 0;
      deck.forEach(function (c) { var st = state[c.id]; if (!st) n++; else if (st.due <= now) due++; else later++; });
      var counts = document.querySelector('[data-counts]');
      if (counts) {
        counts.textContent = '';
        var a = h('a', { href: HOME, 'aria-label': 'The deck: ' + n + ' new, ' + due + ' due, ' + later + ' scheduled' }, [
          h('b', { 'class': 'c-new', text: n + ' new' }), ' · ', h('b', { 'class': 'c-due', text: due + ' due' }), ' · ' + later + ' scheduled']);
        counts.appendChild(a);
      }
      slips.forEach(function (s) {
        var st = state[s.c.id];
        s.stamps.textContent = '';
        var log = st && st.log ? st.log.slice(-3) : [];
        log.forEach(function (entry, i) {
          var li = h('li', { text: entry.g === 1 ? 'Again' : dateStamp(entry.due), title: 'Graded ' + GRADES[entry.g] + ' on ' + dateStamp(entry.t) });
          li.style.setProperty('--tilt', tilt(s.c.id + entry.t) + 'deg');
          if (entry.g === 1) li.className = 'is-again';
          if (fresh === s.c && i === log.length - 1) li.className += ' is-fresh';
          s.stamps.appendChild(li);
        });
        var back = st && st.due <= now;
        s.status.className = 'slip__state ' + (!st ? 'is-new' : back ? 'is-due' : '');
        s.status.textContent = !st ? 'New' : back ? 'Due now' : 'Back ' + until(st.due, now);
      });
    }
    paint();

    /* the one-question review for this post */
    var wrap = document.querySelector('[data-post-review]');
    var me = find(location.pathname);
    if (!wrap || !me) return;
    var face = wrap.querySelector('[data-r-face]');
    var controls = wrap.querySelector('[data-r-controls]');
    var kindEl = wrap.querySelector('[data-r-kind]');
    var progEl = wrap.querySelector('[data-r-progress]');
    var revealed = false, mode = 'ask';
    face.setAttribute('tabindex', '-1');
    wrap.hidden = false;

    function ask() {
      var st = state[me.id], now = Date.now();
      revealed = false; mode = 'ask';
      face.textContent = ''; controls.textContent = '';
      if (st && st.due > now) return rest(false);
      kindEl.textContent = 'Post · ' + (st ? 'review' : 'new');
      progEl.textContent = st ? 'Due now' : 'One question';
      face.appendChild(h('p', { 'class': 'reviewer__hint', text: 'This post is a card in the deck. Here is its question.' }));
      face.appendChild(h('p', { 'class': 'reviewer__q', text: me.q }));
      var b = h('button', { type: 'button', 'class': 'btn btn--main', text: 'Show answer' });
      b.addEventListener('click', reveal);
      controls.appendChild(b);
    }
    function reveal() {
      if (revealed) return;
      revealed = true;
      face.appendChild(h('p', { 'class': 'reviewer__a', text: me.a }));
      controls.textContent = '';
      controls.appendChild(h('p', { text: 'How well did you know it? Keys 1 to 4 work too.' }));
      var now = Date.now();
      [1, 2, 3, 4].forEach(function (g) {
        var wait = span(schedule(state[me.id], g, now).days);
        var b = h('button', { type: 'button', 'class': 'btn', 'data-g': g, 'aria-label': GRADES[g] + ', comes back in ' + wait }, [GRADES[g], h('small', { text: wait })]);
        b.addEventListener('click', function () { grade(g); });
        controls.appendChild(b);
      });
      face.focus({ preventScroll: true });
    }
    function grade(g) {
      var now = Date.now(), next = schedule(state[me.id], g, now);
      var log = (state[me.id] && state[me.id].log || []).concat([{ t: now, g: g, due: next.due }]).slice(-8);
      state[me.id] = { s: next.s, d: next.d, last: now, due: next.due, log: log };
      save();
      revealed = false;
      paint(me);
      rest(true);
    }
    function rest(focus) {
      var st = state[me.id], now = Date.now();
      mode = 'rest';
      kindEl.textContent = 'Post · scheduled';
      progEl.textContent = 'Back ' + until(st.due, now);
      face.textContent = ''; controls.textContent = '';
      face.appendChild(h('p', { 'class': 'reviewer__q', text: (focus ? 'Stamped. ' : 'Already reviewed. ') + 'This card comes back ' + until(st.due, now) + '.' }));
      face.appendChild(h('p', { 'class': 'reviewer__hint', text: 'Due ' + dateStamp(st.due) + '. Your browser will remember, here and on the homepage.' }));
      controls.appendChild(h('a', { 'class': 'btn btn--main', href: HOME, text: 'Review the rest of the deck' }));
      if (focus) face.focus({ preventScroll: true });
    }
    wrap.addEventListener('keydown', function (e) {
      if (!revealed || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key >= '1' && e.key <= '4') { e.preventDefault(); grade(+e.key); }
    });
    ask();
    setInterval(function () { paint(); if (mode === 'rest' && state[me.id].due <= Date.now()) ask(); }, 60000);
  }
})();
