// Shared by every version of the site: the version switcher and analytics.
// To add a version, add it to GROUPS and put this script in its page.
(function () {
  var PROMPTS = 'https://github.com/markjanzer/markjanzer.github.io/blob/main/_bench/prompts/';
  var GROUPS = [
    { title: 'Told to pick any direction', prompt: 'neutral.md', versions: [
      { id: 'opus-neutral', url: '/', model: 'Opus 5.6', name: 'Try It Yourself', idea: 'Play with the ideas behind my projects.' },
      { id: 'sonnet-neutral', url: '/v/sonnet-neutral/', model: 'Sonnet 5.6', name: 'Your Move', idea: 'Starts with a chess puzzle.' },
      { id: 'fable-neutral', url: '/v/fable-neutral/', model: 'Fable 5.2', name: 'Scoresheet', idea: 'Laid out like a chess scoresheet.' },
      { id: 'haiku-neutral', url: '/v/haiku-neutral/', model: 'Haiku 5.5', name: 'Field Notes', idea: 'A quiet working notebook.' }
    ] },
    { title: 'Told to be creative and quirky', prompt: 'bold.md', versions: [
      { id: 'fable', url: '/v/fable/', model: 'Fable 5.2', name: 'Date Due', idea: 'Flashcards that schedule your next visit.' },
      { id: 'haiku', url: '/v/haiku/', model: 'Haiku 5.5', name: 'Key Signature', idea: 'Every project is a key you can play.' },
      { id: 'opus', url: '/v/opus/', model: 'Opus 5.6', name: 'Sixteen Bars', idea: 'A rap in the notation I made in college.' },
      { id: 'sonnet', url: '/v/sonnet/', model: 'Sonnet 5.6', name: 'The Devil’s Glass', idea: 'A devil’s advocate objects to it all.' }
    ] }
  ];
  var VERSIONS = GROUPS[0].versions.concat(GROUPS[1].versions);

  if (!window.plausible && (location.hostname === 'markjanzer.com' || location.hostname === 'www.markjanzer.com')) {
    window.plausible = window.plausible || function () { (plausible.q = plausible.q || []).push(arguments); };
    plausible.init = plausible.init || function (i) { plausible.o = i || {}; };
    plausible.init();
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://plausible.io/js/pa-PqOTNyyRY8YWMw0OctbSv.js';
    document.head.appendChild(s);
  }

  var match = location.pathname.match(/^\/v\/([^/]+)/);
  var id = match ? match[1] : VERSIONS[0].id;
  var current = VERSIONS.filter(function (v) { return v.id === id; })[0] || VERSIONS[0];

  // On a post, switching versions keeps you on that post.
  var post = location.pathname.match(/\/(\d{4}\/\d\d\/\d\d\/[^/]+)$/);

  var host = document.createElement('div');
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML =
    '<style>' +
    ':host{all:initial}' +
    '*{box-sizing:border-box}' +
    '.wrap{position:fixed;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483000;' +
    'font:500 14px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:#17171a}' +
    'button{font:inherit;color:#fff;background:#17171a;border:1px solid #fff;border-radius:10px;min-height:44px;padding:0 14px;cursor:pointer}' +
    'button:hover{background:#34343a}' +
    'button:focus-visible,a:focus-visible{outline:3px solid #2f6bff;outline-offset:2px}' +
    '.panel{position:absolute;right:0;bottom:54px;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - 90px);overflow:auto;' +
    'background:#fff;border:1px solid #17171a;border-radius:12px;padding:14px}' +
    '.panel[hidden]{display:none}' +
    'p{margin:0 0 12px;padding:0 10px;font-weight:400}' +
    'ul{list-style:none;margin:0 0 12px;padding:0}' +
    'li a{display:block;padding:6px 10px;border-radius:8px;color:inherit;text-decoration:none}' +
    'li a:hover{background:#efeff2}' +
    'li a[aria-current]{background:#e4ebff}' +
    'b{font-weight:650}' +
    'small{display:block;font-size:13px;font-weight:400;color:#55555e}' +
    'h2{display:flex;justify-content:space-between;gap:10px;margin:0 0 4px;padding:0 10px;font-size:13px;font-weight:650}' +
    'h2 a{color:#1d4fd8;font-weight:500;white-space:nowrap}' +
    'ul:last-child{margin:0}' +
    '@media print{.wrap{display:none}}' +
    '</style>' +
    '<div class="wrap">' +
    '<div class="panel" id="panel" role="region" aria-label="Versions of this site" hidden>' +
    '<p>Four Claude models built my homepage twice, from two prompts, with one try each.</p>' +
    '</div>' +
    '<button type="button" aria-expanded="false" aria-controls="panel"></button>' +
    '</div>';

  var panel = root.querySelector('.panel');
  GROUPS.forEach(function (g) {
    var h = document.createElement('h2');
    var p = document.createElement('a');
    var list = document.createElement('ul');
    p.href = PROMPTS + g.prompt;
    p.textContent = 'See prompt';
    p.setAttribute('aria-label', 'See prompt: ' + g.title);
    h.append(g.title, p);
    g.versions.forEach(function (v) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      var b = document.createElement('b');
      var small = document.createElement('small');
      a.href = v.url + (post ? post[1] : '');
      if (v === current) a.setAttribute('aria-current', 'page');
      b.textContent = v.name;
      small.textContent = v.idea;
      a.append(b, ' by ' + v.model, small);
      li.append(a);
      list.append(li);
    });
    panel.append(h, list);
  });

  var button = root.querySelector('button');
  button.textContent = 'Built by ' + current.model + ' (see others)';

  function toggle(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }
  button.addEventListener('click', function () { toggle(panel.hidden); });
  document.addEventListener('click', function (e) { if (!panel.hidden && e.composedPath().indexOf(host) < 0) toggle(false); });
  // Some versions use the keyboard themselves, so keep keys pressed in here from reaching them.
  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { toggle(false); button.focus(); }
    e.stopPropagation();
  });
  document.body.appendChild(host);
})();
