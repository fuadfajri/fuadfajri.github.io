// Skin picker. Graphite is the default; the choice is remembered per browser.
// Renders into any `.themes` box (a row of candy dots) and any `.skin` box (a small dropdown).
(function () {
  var skins = [
    ['graphite', 'Graphite', '#9aa3ad', '#2b3138'],
    ['aqua', 'Aqua', '#7fd8ff', '#0a64c4'],
    ['lime', 'Lime', '#e4ff8f', '#6fb000'],
    ['tangerine', 'Tangerine', '#ffc98a', '#e86400'],
    ['strawberry', 'Strawberry', '#ffa6d4', '#d4006c']
  ];
  var root = document.documentElement;
  var current = function () { return root.dataset.theme || 'graphite'; };
  var find = function (t) { return skins.filter(function (s) { return s[0] === t; })[0] || skins[0]; };
  function paint(el, s) { el.style.setProperty('--c1', s[2]); el.style.setProperty('--c2', s[3]); }
  function dot(s) { var d = document.createElement('span'); d.className = 'dot'; paint(d, s); return d; }

  function set(t) {
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
    document.querySelectorAll('[data-skin]').forEach(function (b) {
      b.setAttribute(b.getAttribute('role') === 'menuitemradio' ? 'aria-checked' : 'aria-pressed', String(b.dataset.skin === t));
    });
    document.querySelectorAll('.skin > button .dot').forEach(function (d) { paint(d, find(t)); });
  }

  document.querySelectorAll('.themes').forEach(function (box) {
    var lbl = document.createElement('span');
    lbl.className = 'lbl';
    lbl.textContent = 'Skin:';
    box.appendChild(lbl);
    skins.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.dataset.skin = s[0];
      b.title = s[1];
      b.setAttribute('aria-label', s[1] + ' skin');
      b.setAttribute('aria-pressed', String(s[0] === current()));
      paint(b, s);
      b.addEventListener('click', function () { set(s[0]); });
      box.appendChild(b);
    });
  });

  document.querySelectorAll('.skin').forEach(function (box) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.appendChild(dot(find(current())));
    btn.appendChild(document.createTextNode('Skin ▾'));
    var menu = document.createElement('ul');
    menu.setAttribute('role', 'menu');
    menu.hidden = true;
    skins.forEach(function (s) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitemradio');
      b.dataset.skin = s[0];
      b.setAttribute('aria-checked', String(s[0] === current()));
      b.appendChild(dot(s));
      b.appendChild(document.createTextNode(s[1]));
      b.addEventListener('click', function () { set(s[0]); close(); btn.focus(); });
      li.appendChild(b);
      menu.appendChild(li);
    });
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) menu.querySelector('[aria-checked=true]').focus();
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); btn.focus(); } });
    box.appendChild(btn);
    box.appendChild(menu);
  });
})();
