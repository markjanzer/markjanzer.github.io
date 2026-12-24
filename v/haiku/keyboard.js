(function () {
  // Each key plays one note from a pentatonic scale, so any mix sounds right.
  // Semitone offsets from middle C are set on each key as data-semi.
  var BASE_HZ = 261.63;
  var audio = null;
  var soundOn = true;
  var soundBtn = document.getElementById('sound');

  // Computer keys A to L map to the same scale.
  var typeMap = { a: 0, s: 2, d: 4, f: 7, g: 9, h: 12, j: 14, k: 16, l: 19 };

  function context() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio = new AC();
    }
    if (audio.state === 'suspended') audio.resume();
    return audio;
  }

  function play(semi) {
    if (!soundOn) return;
    var ctx = context();
    if (!ctx) return;
    var t = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = BASE_HZ * Math.pow(2, semi / 12);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.25, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 1.25);
  }

  function keyFor(semi) {
    return document.querySelector('.key[data-semi="' + semi + '"]');
  }

  function flash(semi) {
    var key = keyFor(semi);
    if (!key) return;
    key.classList.add('is-down');
    setTimeout(function () { key.classList.remove('is-down'); }, 140);
  }

  document.querySelectorAll('.key').forEach(function (key) {
    key.addEventListener('click', function () {
      play(Number(key.getAttribute('data-semi')));
      // The link still navigates to the project's details.
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var semi = typeMap[String(e.key).toLowerCase()];
    if (semi === undefined) return;
    play(semi);
    flash(semi);
  });

  if (soundBtn) {
    soundBtn.addEventListener('click', function () {
      soundOn = !soundOn;
      soundBtn.setAttribute('aria-pressed', String(soundOn));
      soundBtn.textContent = soundOn ? 'Sound on' : 'Sound off';
    });
  }
})();
