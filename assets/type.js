// Small motion, all skipped under Reduce Motion: types out [data-type] elements with a
// blinking caret, and gives the ticker a pause button.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-type]').forEach(function (el) {
    var text = el.textContent, i = 0;
    var out = document.createElement('span');
    var rest = document.createElement('span'); // untyped text, invisible, holds the line height
    rest.style.visibility = 'hidden';
    var caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');
    el.setAttribute('aria-label', text);
    el.textContent = '';
    el.appendChild(out);
    el.appendChild(caret);
    el.appendChild(rest);
    (function tick() {
      out.textContent = text.slice(0, ++i);
      rest.textContent = text.slice(i);
      if (i < text.length) setTimeout(tick, 28 + Math.random() * 40);
    })();
  });
  document.querySelectorAll('.ticker').forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    function label(p) { b.textContent = p ? '▶\uFE0E' : '❚❚'; b.setAttribute('aria-label', p ? 'Play ticker' : 'Pause ticker'); }
    label(false);
    b.addEventListener('click', function () { label(t.classList.toggle('paused')); });
    t.appendChild(b);
  });
})();
