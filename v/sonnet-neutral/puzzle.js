/* Mate-in-one puzzle in the hero. Upper case is White. No castling or en passant needed here. */
(function (root) {
  const START = { g1:'K', d1:'R', g5:'N', f2:'P', g2:'P', h2:'P',
                  h8:'k', g8:'r', a5:'q', a7:'p', b7:'p', g7:'p', h7:'p' };
  const FILES = 'abcdefgh';
  const at = (f, r) => (f >= 0 && f < 8 && r >= 0 && r < 8) ? FILES[f] + (r + 1) : null;
  const white = p => p === p.toUpperCase();
  const DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]], ORTH = [[1,0],[-1,0],[0,1],[0,-1]];
  const JUMP = [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];

  function reach(pos, from) {
    const p = pos[from], f = FILES.indexOf(from[0]), r = +from[1] - 1, out = [];
    const mine = s => pos[s] && white(pos[s]) === white(p);
    const step = list => list.forEach(([x, y]) => { const s = at(f+x, r+y); if (s && !mine(s)) out.push(s); });
    const slide = list => list.forEach(([x, y]) => {
      for (let i = 1; ; i++) {
        const s = at(f+x*i, r+y*i);
        if (!s || mine(s)) break;
        out.push(s);
        if (pos[s]) break;
      }
    });
    switch (p.toLowerCase()) {
      case 'n': step(JUMP); break;
      case 'k': step(DIAG.concat(ORTH)); break;
      case 'b': slide(DIAG); break;
      case 'r': slide(ORTH); break;
      case 'q': slide(DIAG.concat(ORTH)); break;
      case 'p': {
        const d = white(p) ? 1 : -1, one = at(f, r+d);
        if (one && !pos[one]) {
          out.push(one);
          const two = at(f, r+2*d);
          if (r === (white(p) ? 1 : 6) && !pos[two]) out.push(two);
        }
        [-1, 1].forEach(x => { const s = at(f+x, r+d); if (s && pos[s] && !mine(s)) out.push(s); });
      }
    }
    return out;
  }
  function move(pos, from, to) { const n = { ...pos }; n[to] = n[from]; delete n[from]; return n; }
  function inCheck(pos, isWhite) {
    const k = Object.keys(pos).find(s => pos[s] === (isWhite ? 'K' : 'k'));
    return Object.keys(pos).some(s => white(pos[s]) !== isWhite && reach(pos, s).includes(k));
  }
  const legal = (pos, from) => reach(pos, from).filter(to => !inCheck(move(pos, from, to), white(pos[from])));
  const isMate = (pos, isWhite) => inCheck(pos, isWhite) &&
    !Object.keys(pos).some(s => white(pos[s]) === isWhite && legal(pos, s).length);

  if (typeof module !== 'undefined') { module.exports = { START, legal, move, isMate }; return; }

  const figure = document.getElementById('puzzle'), board = document.getElementById('board');
  const status = document.getElementById('status');
  const GLYPH = { k:'\u265A', q:'\u265B', r:'\u265C', b:'\u265D', n:'\u265E', p:'\u265F' };
  const NAME = { k:'king', q:'queen', r:'rook', b:'bishop', n:'knight', p:'pawn' };
  const squares = {};
  let pos, selected, solved, last, timer, focus = 'g5';

  for (let r = 7; r >= 0; r--) {
    const row = document.createElement('div');
    row.className = 'row'; row.setAttribute('role', 'row');
    for (let f = 0; f < 8; f++) {
      const s = at(f, r), b = document.createElement('button');
      b.type = 'button'; b.dataset.sq = s; b.setAttribute('role', 'gridcell');
      squares[s] = b; row.append(b);
    }
    board.append(row);
  }

  function draw() {
    const targets = selected ? legal(pos, selected) : [];
    for (const [s, b] of Object.entries(squares)) {
      const p = pos[s], f = FILES.indexOf(s[0]), r = +s[1] - 1;
      b.className = 'sq' + ((f + r) % 2 ? '' : ' dark') + (p && white(p) ? ' w' : '') +
        (s === selected ? ' sel' : '') + (targets.includes(s) ? ' target' : '') +
        (last && last.includes(s) ? ' last' : '');
      b.textContent = p ? GLYPH[p.toLowerCase()] + '\uFE0E' : '';
      if (r === 0) b.insertAdjacentHTML('beforeend', `<span class="coord file" aria-hidden="true">${s[0]}</span>`);
      if (f === 0) b.insertAdjacentHTML('beforeend', `<span class="coord rank" aria-hidden="true">${s[1]}</span>`);
      b.setAttribute('aria-label', s + (p ? `, ${white(p) ? 'white' : 'black'} ${NAME[p.toLowerCase()]}` : ', empty') +
        (targets.includes(s) ? ', can move here' : ''));
      b.setAttribute('aria-selected', s === selected);
      b.tabIndex = s === focus ? 0 : -1;
    }
  }
  function reset(message) {
    clearTimeout(timer);
    pos = { ...START }; selected = last = null; solved = false;
    status.textContent = message || 'Pick a piece, then a square.';
    draw();
  }
  function play(from, to) {
    pos = move(pos, from, to); last = [from, to]; selected = null;
    if (isMate(pos, false)) {
      solved = true;
      status.innerHTML = 'Checkmate. A smothered mate, nicely done. For puzzles at your level, try <a href="https://chessascent.com">Chess Ascent</a>.';
    } else {
      status.textContent = 'Not mate. Taking it back.';
      timer = setTimeout(() => reset('Not mate yet. Try again.'), 900);
    }
    draw();
  }
  board.addEventListener('click', e => {
    const b = e.target.closest('.sq');
    if (!b) return;
    const s = b.dataset.sq;
    focus = s;
    if (solved || (last && !solved)) return draw();
    if (selected && legal(pos, selected).includes(s)) return play(selected, s);
    selected = pos[s] && white(pos[s]) && s !== selected ? s : null;
    status.textContent = selected ? `${NAME[pos[s].toLowerCase()]} on ${s} selected.` : '';
    draw();
  });
  board.addEventListener('keydown', e => {
    const d = { ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,1], ArrowDown:[0,-1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const s = at(FILES.indexOf(focus[0]) + d[0], +focus[1] - 1 + d[1]);
    if (s) { focus = s; draw(); squares[s].focus(); }
  });
  document.getElementById('hint').onclick = () => { reset('Look at your knight. The black king has no room to move.'); };
  document.getElementById('reveal').onclick = () => { reset(); play('g5', 'f7'); status.textContent = 'Knight to f7 is mate: the black king is boxed in by its own pieces.'; };
  document.getElementById('reset').onclick = () => reset();

  reset();
  figure.hidden = false;
})(this);
