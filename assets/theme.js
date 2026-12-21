// Colour theme picker: candy buttons in the nav. Graphite is the default; the choice is remembered per browser.
(function () {
  var themes = [
    ['graphite', 'Graphite', '#9aa3ad', '#2b3138'],
    ['aqua', 'Aqua', '#7fd8ff', '#0a64c4'],
    ['lime', 'Lime', '#e4ff8f', '#6fb000'],
    ['tangerine', 'Tangerine', '#ffc98a', '#e86400'],
    ['strawberry', 'Strawberry', '#ffa6d4', '#d4006c']
  ];
  var root = document.documentElement;
  function current() { return root.dataset.theme || 'graphite'; }
  function set(t) {
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
    document.querySelectorAll('.themes button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.t === t));
    });
  }
  document.querySelectorAll('.themes').forEach(function (box) {
    themes.forEach(function (th) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.t = th[0];
      b.title = th[1];
      b.setAttribute('aria-label', th[1] + ' colour theme');
      b.setAttribute('aria-pressed', String(th[0] === current()));
      b.style.setProperty('--c1', th[2]);
      b.style.setProperty('--c2', th[3]);
      b.addEventListener('click', function () { set(th[0]); });
      box.appendChild(b);
    });
  });
})();
