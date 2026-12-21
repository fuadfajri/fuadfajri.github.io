// Types out elements marked [data-type] with a blinking caret. Skipped under Reduce Motion.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-type]').forEach(function (el) {
    var text = el.textContent, i = 0;
    var out = document.createElement('span');
    var caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');
    el.setAttribute('aria-label', text);
    el.textContent = '';
    el.appendChild(out);
    el.appendChild(caret);
    (function tick() {
      out.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 28 + Math.random() * 40);
    })();
  });
})();
