/* Loads the "I am human" box, and keeps trying when the connection is slow. */
(function () {
  var box = document.querySelector('.h-captcha'); if (!box) return;
  var hosts = ['https://js.hcaptcha.com', 'https://hcaptcha.com'], tries = 0, done = false, timer;
  var note = document.createElement('p'); note.setAttribute('role', 'status'); note.style.cssText = 'margin:0 0 8px;font-size:.9375rem'; note.hidden = true;
  box.parentNode.insertBefore(note, box);
  function say(t) { note.textContent = t; note.hidden = !t; }
  window.robotReady = function () {
    if (done || !window.hcaptcha) return; done = true; clearTimeout(timer); say('');
    hcaptcha.render(box, { sitekey: box.dataset.sitekey });
  };
  function load() {
    if (done) return; clearTimeout(timer);
    if (tries >= 8) { say('The "I am human" check is not loading on this connection. Please try again, or write to us directly.'); return; }
    var s = document.createElement('script'); s.async = true;
    s.src = hosts[tries % 2] + '/1/api.js?render=explicit&onload=robotReady&recaptchacompat=off&try=' + tries; tries++;
    s.onerror = function () { clearTimeout(timer); timer = setTimeout(load, 800); };
    document.head.appendChild(s); timer = setTimeout(load, 4000);
    if (tries > 1) say('Loading the "I am human" check…');
  }
  /* what the form shows when someone presses send too early; empty when the box is ticked */
  window.robotProblem = function () {
    var t = box.querySelector('[name="h-captcha-response"]');
    if (t && t.value) return '';
    if (done) return 'Please tick the box to show you are human.';
    if (tries >= 8) tries = 0; load();
    return 'The "I am human" check is still loading. Your message is safe. Please wait a few seconds, tick the box, then press send again.';
  };
  load();
})();

/* Clear thank-you in place of the form, brought into view. */
window.thankYou = function (form, name) {
  var p = document.createElement('div'), h = document.createElement('h3'), t = document.createElement('p'), g = document.createElement('p'), b = document.createElement('button');
  p.className = 'thanks'; p.tabIndex = -1; p.setAttribute('role', 'status');
  h.textContent = name ? 'Thank you, ' + name + '.' : 'Thank you.';
  t.textContent = 'We have received your message and will reply to your email soon.';
  g.className = 'day'; g.textContent = 'Have a nice day ahead!';
  b.type = 'button'; b.textContent = 'Send another message';
  b.addEventListener('click', function () { p.remove(); form.hidden = false; form.style.display = ''; form.scrollIntoView({ block: 'center' }); });
  p.append(h, t, g, b); form.parentNode.insertBefore(p, form); form.reset(); if (window.hcaptcha) hcaptcha.reset();
  form.hidden = true; form.style.display = 'none';
  p.scrollIntoView({ block: 'center' }); p.focus({ preventScroll: true });
};
