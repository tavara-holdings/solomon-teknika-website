/* Page behaviour. Nothing here is needed to read the page. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 961px)');

  /* Phone menu */
  var nav = $('#nav'), mb = $('#menuBtn'), rest = [$('main'), $('footer')];
  function menu(on, back) {
    nav.classList.toggle('open', on); document.body.classList.toggle('menu-on', on); mb.setAttribute('aria-expanded', on);
    $('.menu-word').textContent = on ? 'Close' : 'Menu'; rest.forEach(function (e) { e.inert = on; });
    if (!on && back) mb.focus();
  }
  mb.addEventListener('click', function () { menu(mb.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) menu(false, true); });
  wide.addEventListener('change', function () { menu(false); });

  /* Where you are, in the menu */
  var links = $$('#nav a[href^="#"]:not(.btn)');
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { links.forEach(function (l) { if (l.hash === '#' + e.target.id) l.classList.toggle('here', e.isIntersecting); }); }); }, { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(function (l) { var t = $(l.hash); if (t) seen.observe(t); });

  /* Contact choices: go to the form with the choice filled in */
  var sel = $('#cfInterest');
  function choose(v, focus) { if (![].some.call(sel.options, function (o) { return o.value === v; })) return; sel.value = v; if (focus) setTimeout(function () { $('#cfName').focus({ preventScroll: true }); }, calm.matches ? 0 : 700); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-interest]'); if (!a) return;
    e.preventDefault(); choose(a.getAttribute('data-interest'), true);
    (wide.matches ? $('#contact') : $('#contactForm')).scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
  });
  var q = new URLSearchParams(location.search).get('interest'); if (q) choose(q);

  /* Platform explorer */
  var ex = $('#explorer'), stage = $('#stage'), plats = $$('.plat', ex), btns = $$('.plat-btn', ex), panels = $$('.plat-panel', ex), cur = 0, hold = 0;
  function show(i, still) {
    cur = i;
    btns.forEach(function (b, n) { if (wide.matches) { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; } else b.setAttribute('aria-expanded', n === i); });
    panels.forEach(function (p, n) { p.classList.toggle('on', n === i); p.classList.toggle('shut', !wide.matches && n !== i); });
    if (!still) hold = Date.now() + 500;
  }
  function layout() {
    var w = wide.matches, list = $('.plats', ex);
    stage.hidden = !w; document.documentElement.classList.toggle('xp', w);
    if (w) { list.setAttribute('role', 'tablist'); list.setAttribute('aria-orientation', 'vertical'); list.setAttribute('aria-label', 'Platforms'); } else ['role', 'aria-orientation', 'aria-label'].forEach(function (a) { list.removeAttribute(a); });
    btns.forEach(function (b, n) {
      var h = b.parentNode, p = panels[n];
      if (w) { plats[n].setAttribute('role', 'presentation'); h.setAttribute('role', 'presentation'); b.setAttribute('role', 'tab'); b.removeAttribute('aria-expanded'); p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); stage.appendChild(p); }
      else { [plats[n], h, b, p].forEach(function (e) { e.removeAttribute('role'); }); b.removeAttribute('aria-selected'); b.tabIndex = 0; p.removeAttribute('aria-labelledby'); plats[n].appendChild(p); }
    });
    show(cur, true);
  }
  btns.forEach(function (b, n) {
    b.addEventListener('click', function () {
      if (wide.matches) return show(n);
      var y = b.getBoundingClientRect().top;
      if (n === cur && b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', 'false'); panels[n].classList.add('shut'); return; }
      show(n); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
    });
    b.addEventListener('pointermove', function (e) { if (wide.matches && e.pointerType === 'mouse' && (e.movementX || e.movementY) && n !== cur) show(n); });
    b.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key], t = d ? (n + d + 8) % 8 : e.key === 'Home' ? 0 : e.key === 'End' ? 7 : -1;
      if (!wide.matches || t < 0) return; e.preventDefault(); show(t); btns[t].focus();
    });
  });
  wide.addEventListener('change', layout); layout();

  /* Framework stepper */
  var tabs = $$('.fw-tabs button'), steps = $$('.step'), bar = $('.fw-bar'), prev = $('#fwPrev'), next = $('#fwNext'), st = 0;
  function step(i, focus) {
    st = i;
    tabs.forEach(function (t, n) { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; }); steps.forEach(function (p, n) { p.classList.toggle('on', n === i); });
    bar.style.transform = 'translateX(' + i * 100 + '%)'; prev.disabled = i === 0; next.disabled = i === 4; if (focus) tabs[i].focus();
  }
  $('.fw-ctl').hidden = false;
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { step(n); });
    t.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && n !== st) step(n); });
    t.addEventListener('keydown', function (e) { var i = { ArrowRight: (n + 1) % 5, ArrowLeft: (n + 4) % 5, Home: 0, End: 4 }[e.key]; if (i === undefined) return; e.preventDefault(); step(i, true); });
  });
  prev.addEventListener('click', function () { step(Math.max(0, st - 1)); }); next.addEventListener('click', function () { step(Math.min(4, st + 1)); });
  step(0);

  /* Scroll: layered images drift, the platform list follows the page */
  var movers = $$('[data-move]').map(function (e) { return { e: e, k: +e.getAttribute('data-move'), p: e.parentNode }; }), due = false;
  function tick() {
    due = false; var h = innerHeight;
    document.documentElement.classList.toggle('hero-in', $('.stack').getBoundingClientRect().bottom > h * .8); /* phones: NIKA waits until the first picture has passed */
    if (!calm.matches) movers.forEach(function (m) {
      var r = m.p.getBoundingClientRect(); if (r.bottom < -200 || r.top > h + 200) return;
      var d = m.p.className === 'stack' ? Math.min(900, Math.max(0, scrollY)) : r.height * .5 + (r.top - h / 2 + r.height / 2) * -1;
      if (m.p.className !== 'stack') d = Math.max(0, Math.min(r.height * 2.2, d));
      m.e.style.transform = 'translate3d(0,' + (d * m.k).toFixed(1) + 'px,0)';
    });
    if (wide.matches && Date.now() > hold) {
      var l = $('.plats', ex).getBoundingClientRect(), run = l.height - stage.offsetHeight, p = (108 - l.top) / run;
      if (p > -.6 && p < 1.4) { var i = Math.max(0, Math.min(7, Math.floor(p * 8))); if (i !== cur) show(i, true); }
    }
  }
  addEventListener('scroll', function () { if (!due) { due = true; requestAnimationFrame(tick); } }, { passive: true }); tick();

  /* Quiet entry for the parts that carry pictures and headings */
  if (!calm.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.head, .fw-tabs, .mand article, .acq-l, .rows, .portrait, .founder-t, .creed, .contact-l').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('rise'); io.observe(e); } });
  }
})();
