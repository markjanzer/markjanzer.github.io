// The four small demos in the project panels. No dependencies.
(() => {
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    n.append(...kids);
    return n;
  };
  const toys = {};

  /* ChessTape: the Opera Game (Morphy, Paris 1858), stepped through move by move. */
  toys.chess = root => {
    const game = 'e4:e2e4 e5:e7e5 Nf3:g1f3 d6:d7d6 d4:d2d4 Bg4:c8g4 dxe5:d4e5 Bxf3:g4f3 Qxf3:d1f3 dxe5:d6e5 Bc4:f1c4 Nf6:g8f6 Qb3:f3b3 Qe7:d8e7 Nc3:b1c3 c6:c7c6 Bg5:c1g5 b5:b7b5 Nxb5:c3b5 cxb5:c6b5 Bxb5+:c4b5 Nbd7:b8d7 O-O-O:e1c1 Rd8:a8d8 Rxd7:d1d7 Rxd7:d8d7 Rd1:h1d1 Qe6:e7e6 Bxd7+:b5d7 Nxd7:f6d7 Qb8+:b3b8 Nxb8:d7b8 Rd8#:d1d8'
      .split(' ').map(m => m.split(':'));
    const shapes = {
      p: '<circle cx="5" cy="3.7" r="1.6"/><path d="M4 5h2l1.3 3.3H2.7z"/>',
      r: '<path d="M2.6 1.9h1.2v.9h.7v-.9h1v.9h.7v-.9h1.2v2.2l-.8.6.3 2.2.8 1.4H2.3l.8-1.4.3-2.2-.8-.6z"/>',
      n: '<path d="M4.3 1.5 5 2.3c2 .3 2.8 2.2 2.5 6H2.9c0-1.7 1.6-2.2 1.7-3.6l-1.7.8-.9-1.1 1.7-1.9z"/>',
      b: '<circle cx="5" cy="1.7" r=".6"/><path d="M5 2.2c1.5 1 2 2.6.9 4L7.4 8.3H2.6l1.5-2.1C3 4.800 3.500 3.200 5 2.200z"/>',
      q: '<path d="M1.800 2.500 3.500 4.500 4 1.900 5 4.200 6 1.900l.5 2.600 1.700-2-.9 5.800H2.700z"/>',
      k: '<path d="M4.550 1.100h.9v.8h.8v.8h-.8v.9c1.500-.6 2.700.2 2.500 1.500-.1 1-.6 1.500-1 1.900l.3 1.300h-4.500l.3-1.300c-.4-.4-.9-.9-1-1.900-.2-1.300 1-2.100 2.500-1.500v-.9h-.8v-.8h.8z"/>'
    };
    const xy = s => [s.charCodeAt(0) - 97, 8 - s[1]];
    // Every piece keeps its identity so that it can slide between positions.
    const pieces = [];
    'rnbqkbnr'.split('').forEach((t, f) => {
      const c = 'abcdefgh'[f];
      pieces.push([t, 'b', c + 8], ['p', 'b', c + 7], ['p', 'w', c + 2], [t, 'w', c + 1]);
    });
    const frames = [pieces.map(p => p[2])];
    game.forEach(([san, m]) => {
      const now = [...frames.at(-1)], from = m.slice(0, 2), to = m.slice(2);
      const hit = now.indexOf(to);
      if (hit >= 0) now[hit] = null;
      now[now.indexOf(from)] = to;
      if (san === 'O-O-O') now[now.indexOf('a1')] = 'd1';
      frames.push(now);
    });

    let squares = '';
    for (let i = 0; i < 64; i++) {
      const x = i % 8, y = i >> 3;
      squares += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="${(x + y) % 2 ? '#5fa572' : '#e9f7ec'}"/>`;
    }
    const holder = el('div');
    holder.innerHTML = `<svg class="board" viewBox="0 0 80 80" role="img">${squares}<rect class="mark" width="10" height="10" fill="#ffd557"/>${
      pieces.map(([t, c]) => `<g class="piece" fill="${c === 'w' ? '#fff' : '#1d1b33'}" stroke="${c === 'w' ? '#1d1b33' : '#fff'}" stroke-width=".35" stroke-linejoin="round">${shapes[t]}</g>`).join('')}</svg>`;
    const board = holder.firstChild, nodes = [...board.querySelectorAll('.piece')], mark = board.querySelector('.mark');

    const list = el('ol', { class: 'moves' }), cells = [];
    game.forEach(([san], i) => {
      if (i % 2 === 0) list.append(el('li', {}, `${i / 2 + 1}.`));
      const c = el('span', { onclick: () => { stop(); show(i + 1); } }, san);
      cells.push(c);
      list.lastChild.append(c);
    });
    let at = 0, timer = null;
    const said = el('p', { class: 'vh', 'aria-live': 'polite' });
    const back = el('button', { type: 'button', onclick: () => { stop(); show(at - 1); } }, 'Back');
    const next = el('button', { type: 'button', onclick: () => { stop(); show(at + 1); } }, 'Next');
    const play = el('button', { type: 'button', onclick: () => {
      if (timer) return stop();
      if (at === game.length) show(0);
      play.textContent = 'Pause';
      timer = setInterval(() => { show(at + 1); if (at === game.length) stop(); }, 850);
    } }, 'Play');
    function stop() { clearInterval(timer); timer = null; play.textContent = 'Play'; }
    function show(n) {
      at = Math.max(0, Math.min(game.length, n));
      frames[at].forEach((sq, i) => {
        nodes[i].style.opacity = sq ? 1 : 0;
        if (sq) { const [x, y] = xy(sq); nodes[i].style.transform = `translate(${x * 10}px, ${y * 10}px)`; }
      });
      mark.style.opacity = at ? 1 : 0;
      if (at) { const [x, y] = xy(game[at - 1][1].slice(2)); mark.setAttribute('x', x * 10); mark.setAttribute('y', y * 10); }
      cells.forEach((c, i) => c.classList.toggle('on', i === at - 1));
      const label = at ? `Move ${Math.ceil(at / 2)}, ${at % 2 ? 'White' : 'Black'}: ${game[at - 1][0]}` : 'Starting position';
      board.setAttribute('aria-label', `Chess board. ${label}`);
      if (!timer) said.textContent = label;
      back.disabled = at === 0;
      next.disabled = at === game.length;
    }
    root.append(el('div', { class: 'game' }, board, list), el('div', { class: 'controls' }, play, back, next),
      el('p', { class: 'note' }, 'Morphy’s Opera Game, Paris 1858. Nobody taped that one, so this is a hand-made example of a board and its moves. On move 16, White gives up a queen to win.'), said);
    show(30);
  };

  /* Keyboard: one chord on equal keys and on a piano. */
  toys.keys = root => {
    const N = 24, names = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
    const isBlack = i => [1, 3, 6, 8, 10].includes(i % 12);
    const chords = { Major: [0, 4, 7], Minor: [0, 3, 7], 'One note': [0] };
    let kind = 'Major', at = 0, audio;

    const linear = el('div', { class: 'linear', role: 'group', 'aria-label': 'Linear keyboard. Use the left and right arrow keys to move.' });
    const piano = el('div', { class: 'piano', 'aria-hidden': 'true' });
    const lin = [], pia = [];
    let whites = 0;
    for (let i = 0; i < N; i++) {
      lin.push(el('button', { type: 'button', 'aria-label': names[i % 12], onclick: () => go(i) }));
      const k = el('i', { class: isBlack(i) ? 'b' : 'w', onclick: () => go(i) });
      if (isBlack(i)) k.style.left = `${whites / 14 * 100}%`; else whites++;
      pia.push(k);
    }
    linear.append(...lin);
    piano.append(...pia);
    linear.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      go(at + d);
      lin[at].focus();
    });

    const linText = el('span'), piaText = el('span'), said = el('p', { class: 'vh', 'aria-live': 'polite' });
    const kinds = Object.keys(chords).map(k => el('button', { type: 'button', onclick: () => { kind = k; go(at); } }, k));
    const down = el('button', { type: 'button', onclick: () => go(at - 1) }, 'Down a half step');
    const up = el('button', { type: 'button', onclick: () => go(at + 1) }, 'Up a half step');

    function sound(notes) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audio ||= new AC();
      audio.resume();
      const t = audio.currentTime + .02;
      notes.forEach(n => [[1, .13], [2, .035], [3, .012]].forEach(([h, v]) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = 'triangle';
        o.frequency.value = 261.63 * 2 ** (n / 12) * h;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v, t + .008);
        g.gain.exponentialRampToValueAtTime(.0001, t + 1.3 / h);
        o.connect(g).connect(audio.destination);
        o.start(t);
        o.stop(t + 1.4);
      }));
    }
    function go(i, quiet) {
      const shape = chords[kind];
      at = Math.max(0, Math.min(N - 1 - shape.at(-1), i)); // keep the whole chord on the keyboard
      const notes = shape.map(s => at + s);
      [lin, pia].forEach(set => set.forEach((k, n) => k.classList.toggle('on', notes.includes(n))));
      lin.forEach((k, n) => k.tabIndex = n === at ? 0 : -1);
      kinds.forEach(b => b.setAttribute('aria-pressed', b.textContent === kind));
      down.disabled = at === 0;
      up.disabled = at === N - 1 - shape.at(-1);
      const single = shape.length === 1, title = names[at % 12] + (single ? '' : ` ${kind.toLowerCase()}`);
      const colors = notes.map(n => isBlack(n) ? 'black' : 'white').join(', ');
      linText.textContent = single ? title : `${title}: same shape as every other ${kind.toLowerCase()} chord`;
      piaText.textContent = `${title}: ${colors}`;
      if (!quiet) { said.textContent = `${linText.textContent}. On a piano, ${piaText.textContent}.`; sound(notes); }
    }
    root.append(
      el('div', { class: 'controls' }, ...kinds, down, up),
      el('div', { class: 'kb-label' }, el('span', {}, 'Every key the same'), linText), linear,
      el('div', { class: 'kb-label' }, el('span', {}, 'Regular piano'), piaText), piano,
      el('p', { class: 'note' }, 'Press any key, with sound on. This is a simplified sketch of the idea, not a model of my prototype.'), said);
    go(0, true);
  };

  /* LoL Pro Elo: the textbook Elo formula with two made-up teams. */
  toys.elo = root => {
    const K = 32, seed = 'AABABAABBBAB';
    let a, b;
    const chart = el('div'), ta = el('p'), tb = el('p'), said = el('p', { class: 'vh', 'aria-live': 'polite' });
    const chance = () => 1 / (1 + 10 ** ((b.at(-1) - a.at(-1)) / 400));
    function win(w) {
      const gain = K * ((w === 'A' ? 1 : 0) - chance());
      const na = a.at(-1) + gain, nb = b.at(-1) - gain;
      a.push(na); b.push(nb);
      return Math.abs(gain);
    }
    function reset() { a = [1500]; b = [1500]; [...seed].forEach(win); draw(); }
    function draw() {
      const A = a.slice(-24), B = b.slice(-24), all = [...A, ...B];
      const lo = Math.min(1440, ...all) - 8, hi = Math.max(1560, ...all) + 8;
      const pt = (v, i) => `${(i / (A.length - 1) * 446 + 46).toFixed(1)},${(214 - (v - lo) / (hi - lo) * 208).toFixed(1)}`;
      const mid = pt(1500, 0).split(',')[1];
      const dot = (s, c) => { const [x, y] = pt(s.at(-1), s.length - 1).split(','); return `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`; };
      chart.innerHTML = `<svg class="chart" viewBox="0 0 500 220" aria-hidden="true"><path d="M46 ${mid}H500" stroke="#1d1b33" stroke-opacity=".3" stroke-width="1.5"/><text x="0" y="${+mid + 5}" font-size="15" fill="#1d1b33">1500</text><polyline points="${B.map(pt).join(' ')}" fill="none" stroke="#b3261e" stroke-width="4" stroke-dasharray=".1 7" stroke-linecap="round"/><polyline points="${A.map(pt).join(' ')}" fill="none" stroke="#1d1b33" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${dot(B, '#b3261e')}${dot(A, '#1d1b33')}</svg>`;
      const p = Math.round(chance() * 100);
      ta.replaceChildren('Team A', el('b', {}, String(Math.round(a.at(-1)))), `${p}% to win the next game`);
      tb.replaceChildren('Team B', el('b', {}, String(Math.round(b.at(-1)))), `${100 - p}% to win the next game`);
    }
    const press = w => () => {
      const g = Math.round(win(w));
      draw();
      said.textContent = `Team ${w} wins and gains ${g} points. Team A ${Math.round(a.at(-1))}, Team B ${Math.round(b.at(-1))}.`;
    };
    root.append(el('div', { class: 'teams' }, ta, tb), chart,
      el('div', { class: 'controls' },
        el('button', { type: 'button', onclick: press('A') }, 'Team A wins'),
        el('button', { type: 'button', onclick: press('B') }, 'Team B wins'),
        el('button', { type: 'button', onclick: reset }, 'Reset')),
      el('p', { class: 'note' }, 'Two made-up teams and the standard Elo formula. Beating a stronger team earns more points.'), said);
    reset();
  };

  /* Champ Recommender: what you can see when it is your turn to pick. */
  toys.draft = root => {
    const blue = [1, 4, 5, 8, 9], red = [2, 3, 6, 7, 10], buttons = {};
    const text = el('p', { class: 'note', 'aria-live': 'polite' });
    const heads = [el('h4'), el('h4')];
    const side = (picks, h) => el('div', { class: 'side' }, h, ...picks.map(n => buttons[n] = el('button', { type: 'button', onclick: () => show(n) })));
    function show(you) {
      const mine = blue.includes(you) ? blue : red;
      heads[0].textContent = mine === blue ? 'Your team' : 'Enemy team';
      heads[1].textContent = mine === red ? 'Your team' : 'Enemy team';
      for (let n = 1; n <= 10; n++) {
        const b = buttons[n];
        b.className = n === you ? 'you' : n < you ? 'known' : '';
        b.textContent = n === you ? `${n}. You` : n < you ? `${n}. Picked` : `${n}. Unknown`;
        b.setAttribute('aria-pressed', n === you);
      }
      const allies = mine.filter(n => n < you).length, enemies = you - 1 - allies;
      const say = (n, one, many) => `${n || 'no'} ${n === 1 ? one : many}`;
      text.textContent = you === 1
        ? 'Picking first, you know nothing about either team. Choose another spot in the draft to compare.'
        : `Picking at number ${you}, you can see ${say(allies, 'ally', 'allies')} and ${say(enemies, 'enemy', 'enemies')}. Choose another spot in the draft to compare.`;
    }
    root.append(el('div', { class: 'sides' }, side(blue, heads[0]), side(red, heads[1])), text);
    show(8);
  };

  document.querySelectorAll('[data-toy]').forEach(n => toys[n.dataset.toy]?.(n));
})();
