// Select a line of the essay and object to it: opens an email that quotes it.
(() => {
  const prose = document.querySelector('.prose');
  const tell = document.getElementById('tell');
  const quote = document.getElementById('quote');
  if (!prose || !tell || !quote) return;
  document.querySelector('.how').hidden = false;
  let hide = 0;

  document.addEventListener('selectionchange', () => {
    const sel = getSelection();
    let text = sel.rangeCount ? sel.toString().trim() : '';
    if (text && !(prose.contains(sel.anchorNode) && prose.contains(sel.focusNode))) text = '';
    clearTimeout(hide);
    if (!text) {
      // wait a moment: on touch screens, tapping the button can clear the selection first
      if (document.activeElement !== quote) hide = setTimeout(() => { quote.hidden = true; }, 400);
      return;
    }
    const chars = [...text];
    if (chars.length > 600) text = chars.slice(0, 600).join('') + '…';
    const body = `“${text}”\n\n${location.href.split('#')[0]}\n\n`;
    quote.href = `${tell.getAttribute('href')}&body=${encodeURIComponent(body)}`;
    quote.hidden = false;
  });
  quote.addEventListener('pointerdown', e => e.preventDefault());
})();
