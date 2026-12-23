/* NIKA, AI Chief of Staff at SOLOMON TEKNIKA. Live answers from /api/ask when it is switched on; prepared answers otherwise.
   Portrait: images/nika.jpg. */
(function () {
  'use strict';
  if (document.getElementById('nika')) return;
  var MAIL = 'blas@solomonteknika.com', HOME = document.getElementById('contactForm') ? '' : '/';
  // k: words to match. a: answer, taken from the live site. l: links. n: next topics.
  var A = {
    what: { t: 'What do you do?', k: 'what do does company about solomon teknika studio venture engine delivery services service offer', a: 'SOLOMON TEKNIKA is the delivery engine behind the 8 live platforms of TAVARA HOLDINGS. We build platforms and run them.', l: [['See the platforms', '#portfolio']], n: ['build', 'mandates', 'acquire'] },
    platforms: { t: 'The 8 platforms', k: 'platform platforms app apps portfolio products product saas live list ventures', a: 'HANAPDOK, 8 CYCLES, KOMUNITI, KONEKBID, AIRA, BLUEWHALE, SpeakABell and CITYKO. 8 live platforms in 8 months, with zero outside investors.', l: [['Explore them', '#portfolio']], n: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'] },
    p1: { t: 'HANAPDOK', k: 'hanapdok hanap dok doctor doctors healthcare health hospital clinic patients', a: 'HANAPDOK helps Filipino patients find trusted doctors and health services, without the guesswork.', l: [['hanapdok.com', 'https://hanapdok.com']], n: ['platforms'] },
    p2: { t: '8 CYCLES', k: '8 cycles cycle self discovery clarity', a: '8 CYCLES is self-discovery: eight steps that bring clarity.', l: [['8cycles.health', 'https://8cycles.health']], n: ['platforms'] },
    p3: { t: 'KOMUNITI', k: 'komuniti community governance hoa homeowners condo village property developer', a: 'KOMUNITI is a community governance platform for property developers, managers and HOA officers.', l: [['komuniti.cloud', 'https://komuniti.cloud']], n: ['platforms'] },
    p4: { t: 'KONEKBID', k: 'konekbid bid bids bidding procurement philgeps supplier suppliers buyers tender', a: 'KONEKBID is a two-sided bidding platform for government and private bids. Suppliers find bids that fit; buyers post their own requirements.', l: [['konekbid.com', 'https://konekbid.com']], n: ['platforms'] },
    p5: { t: 'AIRA', k: 'aira governance risk compliance regulator certify certification assessment', a: 'AIRA is an AI governance, risk and compliance assessment platform, anchored to primary-source regulators. AIRA does not certify.', l: [['airagov.com', 'https://airagov.com']], n: ['platforms'] },
    p6: { t: 'BLUEWHALE', k: 'bluewhale whale monitoring sre infrastructure uptime', a: 'BLUEWHALE is autonomous monitoring for engineering teams, so systems stay healthy and engineers stay building.', l: [['bluewhaleops.com', 'https://bluewhaleops.com']], n: ['platforms'] },
    p7: { t: 'SpeakABell', k: 'speakabell speaker speakers trainer trainers venue venues event events quotes', a: 'SpeakABell is where clients post an event brief, compare quotes and book.', l: [['speakabell.com', 'https://speakabell.com']], n: ['platforms'] },
    p8: { t: 'CITYKO', k: 'cityko city lgu lgus citizen citizens municipality', a: 'CITYKO: LGU on your palm. A white-label citizen services app for Philippine LGUs.', l: [['cityko.app', 'https://cityko.app']], n: ['platforms'] },
    build: { t: 'Have something built', k: 'build built develop development developer create make software website hire project mvp', a: 'We take a product from zero to deployed, with full-stack engineering. Tell us what you want built.', l: [['Tell us about it', '#contact', 'build']], n: ['blasx', 'cost'] },
    partner: { t: 'Partner with us', k: 'partner partners partnership collaborate collaboration joint', a: 'We are open to exploring partnership opportunities. Tell us what you have in mind.', l: [['Start a conversation', '#contact', 'partnership']], n: ['platforms', 'meeting'] },
    invest: { t: 'Investment', k: 'invest investor investors investment funding fund capital equity', a: 'TAVARA HOLDINGS built its 8 live platforms with zero outside investors. For an investment inquiry, please write to us.', l: [['Write to us', '#contact', 'investment']], n: ['platforms', 'who'] },
    acquire: { t: 'Acquire an app', k: 'acquire acquiring acquisition acquirer acquirers buy sell sale sold purchase exit handover codebase', a: 'The 8 live platforms are not for sale. Separately, we can build marketplace apps for acquisition when an acquirer-aligned opportunity emerges. An acquirer gets a clean, documented codebase, transferable architecture and full handover support.', l: [['Talk about acquiring', '#contact', 'acquiring'], ['What an acquirer gets', '#acquirers']], n: ['mandates', 'cost'] },
    mandates: { t: 'The two mandates', k: 'mandate mandates keep two reasons own owns owned', a: 'Build to Keep: the 8 live platforms. Built and operated by SOLOMON TEKNIKA. Owned by TAVARA HOLDINGS.\nBuild to Sell: a selective capability for separate marketplace apps, designed to be handed over.', l: [['See both', '#mandates']], n: ['acquire', 'platforms'] },
    blasx: { t: 'The BLAS X Framework', k: 'framework blasx x model method methodology process how sprint lift accelerate scale multiply', a: 'BLAS X is our sprint cycle: Build, Lift, Accelerate, Scale, then Exit or Multiply.', l: [['Step through it', '#model']], n: ['build', 'mandates'] },
    cost: { t: 'Cost and timing', k: 'cost costs price prices pricing much rate rates budget fee fees quote timeline long weeks valuation magkano', a: 'I do not have prices or timelines to give you. Send us what you need and we will reply to your email.', l: [['Send your request', '#contact', 'build']], n: ['meeting'] },
    meeting: { t: 'Book a meeting', k: 'meeting meet call book schedule appointment contact email talk reach touch', a: 'Send the form with your preferred time and we will reply to your email, or call +63 968 157 7288. I cannot confirm dates.', l: [['Book a Meeting', '#contact', 'meeting'], ['Email ' + MAIL, 'mailto:' + MAIL]], n: ['what', 'platforms'] },
    who: { t: 'Who is the founder?', k: 'who founder blas ramos owner ceo leader experience', a: 'BLAS RAMOS, Founder & Chief Visionary Officer of TAVARA HOLDINGS, with 20+ years of global experience across 12 industries.', l: [['blasramos.com', 'https://blasramos.com/']], n: ['values', 'what'] },
    values: { t: 'Beliefs and values', k: 'values value believe beliefs greats faith principles culture', a: 'GREATS is what we believe: Grace-Centered Giving, Resolute Resilience, Extraordinary Excellence, Authentic Action, Transformational Impact and Sense of Humor.\nFAITH is our values: Fidelity, Accountability, Integrity, Tenacity and Humility.', l: [['Read them', '#beliefs']], n: ['who'] },
    group: { t: 'The group', k: 'tavara holdings optima praxis group parent sister', a: 'SOLOMON TEKNIKA is a TAVARA HOLDINGS delivery engine. OPTIMA PRAXIS is the consulting practice in the same group.', l: [['tavaraholdings.com', 'https://tavaraholdings.com/'], ['optimapraxis.com', 'https://optimapraxis.com/']], n: ['who', 'what'] },
    privacy: { k: 'privacy data personal delete', a: 'Our Privacy Policy explains what this site collects and who handles it.', l: [['Privacy Policy', '/privacy.html']] },
    me: { t: 'Who is NIKA?', k: 'nika you your robot bot human real ai assistant name', a: 'I am NIKA, the AI Chief of Staff at SOLOMON TEKNIKA. I am not a person. I answer from what is on this website.', n: ['what', 'meeting'] },
    hello: { k: 'hi hello hey kumusta kamusta morning afternoon evening', a: 'Hello. How can I help you today?', n: ['build', 'partner', 'acquire', 'platforms'] },
    crisis: { k: '', a: 'I am an AI and not able to give the help you deserve right now. Please contact local emergency services or someone you trust now.' },
    thanks: { k: 'thanks thank salamat', a: 'You are welcome. Anything else?', n: ['meeting', 'platforms'] }
  };
  var css = '#nika{position:fixed;right:20px;bottom:20px;z-index:90;font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:#0A1A35;line-height:1.5}' +
    '#nika *{box-sizing:border-box}#nika p{margin:0}#nika button{font:inherit;color:inherit;cursor:pointer}' +
    '#nika-open{display:flex;align-items:center;gap:.65rem;background:#FFFDF8;border:1px solid #0A1A35;border-radius:40px;padding:.4rem 1.2rem .4rem .45rem;text-align:left;transition:transform .3s}#nika-open:hover{transform:translateY(-3px)}' +
    '#nika-open b{display:block;font-size:.95rem;line-height:1.2}#nika-open small{display:block;font-size:.8rem;color:#4C566A;line-height:1.25}' +
    '#nika .nika-av{width:48px;height:48px;border-radius:50%;object-fit:cover;flex-shrink:0;display:block;background:#FBF0DA}' +
    '#nika-box{display:none;flex-direction:column;width:390px;max-width:calc(100vw - 24px);height:min(600px,calc(100vh - 110px));height:min(600px,calc(100dvh - 110px));background:#FFFDF8;border:1px solid #0A1A35;border-radius:0;overflow:hidden}' +
    '#nika.on #nika-box{display:flex}#nika.on #nika-open{display:none}' +
    '#nika-head{display:flex;align-items:center;gap:.75rem;border-bottom:1px solid #DDD5C4;padding:.8rem .6rem .8rem 1rem}#nika-head b{display:block;font-size:1.05rem;line-height:1.2}#nika-head small{font-size:.875rem;color:#4C566A}' +
    '#nika-x{margin-left:auto;width:44px;height:44px;border:0;background:none;font-size:1.7rem!important;line-height:1}' +
    '#nika-log{flex:1;overflow-y:auto;padding:1.1rem 1rem;background:#F8F4ED}' +
    '#nika .nika-m{max-width:90%;padding:.1rem 0 .1rem .9rem;border-left:2px solid #F97316;margin:0 0 1rem;font-size:1rem;line-height:1.55;white-space:pre-line}' +
    '#nika .nika-u{margin-left:auto;width:fit-content;background:#FFFDF8;border:1px solid #DDD5C4;border-radius:0;padding:.55rem .85rem;font-weight:600}' +
    '#nika .nika-l{display:flex;flex-direction:column;align-items:flex-start;gap:.2rem;margin-top:.5rem}#nika .nika-l a{font-weight:700;text-decoration:underline;text-decoration-color:#F97316;text-decoration-thickness:2px;text-underline-offset:4px;padding:.25rem 0}' +
    '#nika .nika-n{display:flex;flex-wrap:wrap;gap:.45rem;margin:0 0 1.2rem}#nika .nika-n button{background:#FFFDF8;border:1px solid #7A8394;border-radius:0;padding:.55rem .85rem;font-size:.9375rem;font-weight:500;text-align:left;transition:border-color .2s}#nika .nika-n button:hover{border-color:#F97316}' +
    '#nika-f{display:flex;gap:.5rem;padding:.75rem .8rem .5rem;border-top:1px solid #DDD5C4}#nika-i{flex:1;min-width:0;border:1px solid #7A8394;border-radius:0;padding:.65rem .8rem;font:inherit;font-size:1rem;color:inherit;background:#FFFDF8}' +
    '#nika-f button{border:0;border-radius:0;background:#0A1A35;color:#F8F4ED!important;font-weight:600;padding:0 1.1rem;min-height:46px}#nika-p{font-size:.8125rem;color:#4C566A;padding:0 .9rem .75rem}' +
    '.nika-m a{color:#0A1A35;font-weight:600;text-decoration:underline;text-underline-offset:3px}.nika-w{color:#5C6070}#nika :focus-visible{outline:2px solid #0A1A35;outline-offset:2px}@media(max-width:600px){#nika{right:12px;bottom:12px}#nika-open span{display:none}#nika-open{padding:4px}#nika-open .nika-av{width:52px;height:52px;border:0;background:#FFFDF8}.hero-in #nika:not(.on){opacity:0;visibility:hidden}#nika-box{height:min(640px,calc(100dvh - 24px))}}@media(prefers-reduced-motion:reduce){#nika-open{transition:none}}.menu-on #nika{visibility:hidden}@media print{#nika{display:none}}';
  function el(tag, props, kids) {
    var e = document.createElement(tag);
    for (var p in props || {}) p in e ? e[p] = props[p] : e.setAttribute(p, props[p]);
    (kids || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  var av = function () { return el('img', { className: 'nika-av', src: '/images/nika.jpg', alt: '', width: 48, height: 48 }); };
  var log = el('div', { id: 'nika-log', role: 'log', 'aria-live': 'polite' });
  var inp = el('input', { id: 'nika-i', type: 'text', maxLength: 600, autocomplete: 'off', placeholder: 'Type a question', 'aria-label': 'Ask NIKA a question' });
  var opener = el('button', { id: 'nika-open', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'nika-box', 'aria-label': 'Ask NIKA, AI Chief of Staff' }, [av(), el('span', {}, [el('b', {}, ['Ask NIKA']), el('small', {}, ['AI Chief of Staff'])])]);
  var close = el('button', { id: 'nika-x', type: 'button', 'aria-label': 'Close NIKA' }, ['\u00d7']);
  var form = el('form', { id: 'nika-f' }, [inp, el('button', { type: 'submit' }, ['Ask'])]);
  var note = el('p', { id: 'nika-p' }, ['Prepared answers from this site. Nothing you type is saved or sent.']);
  var live = false, busy = false, turns = [];
  var box = el('div', { id: 'nika-box', role: 'dialog', 'aria-label': 'NIKA, AI Chief of Staff' }, [
    el('div', { id: 'nika-head' }, [av(), el('div', {}, [el('b', {}, ['NIKA']), el('small', {}, ['AI Chief of Staff'])]), close]), log, form,
    note]);
  var root = el('div', { id: 'nika' }, [opener, box]);
  function say(a, extra) {
    var m = el('div', { className: 'nika-m' }, [a]);
    if (extra && extra.l) m.appendChild(el('div', { className: 'nika-l' }, extra.l.map(function (x) {
      var o = { href: x[1].charAt(0) === '#' ? HOME + (x[2] && HOME ? '?interest=' + x[2] : '') + x[1] : x[1] }; if (/^https:/.test(x[1])) { o.target = '_blank'; o.rel = 'noopener noreferrer'; }
      var k = el('a', o, [x[0]]); if (x[2]) k.setAttribute('data-interest', x[2]); k.addEventListener('click', function () { if (x[1].charAt(0) !== 'm' && !o.target) set(false); }); return k;
    })));
    log.appendChild(m);
    if (extra && extra.n) log.appendChild(el('div', { className: 'nika-n' }, extra.n.map(function (id) {
      var b = el('button', { type: 'button' }, [A[id].t]); b.addEventListener('click', function () { if (busy) return; me(A[id].t); say(A[id].a, A[id]); turns.push({ role: 'user', content: A[id].t }, { role: 'assistant', content: A[id].a }); }); return b;
    })));
    log.scrollTop = Math.max(0, m.offsetTop - log.offsetTop - 60);
  }
  // Turns [name](link) into real links; only this site, the group, its platforms and our email are allowed
  var ALLOW = /^(www\.)?(blasramos\.com|optimapraxis\.com|tavaraholdings\.com|solomonteknika\.com|hanapdok\.com|8cycles\.health|komuniti\.cloud|konekbid\.com|airagov\.com|bluewhaleops\.com|speakabell\.com|cityko\.app)$/;
  function rich(node, t) {
    node.textContent = '';
    t.replace(/\u2014/g, ',').split(/(\[[^\]]+\]\([^)\s]+\))/).forEach(function (p) {
      var m = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (!m) { node.appendChild(document.createTextNode(p.replace(/\*\*/g, ''))); return; }
      var u = null, o = null;
      try { u = new URL(m[2], location.origin); } catch (e) {}
      if (u && u.origin === location.origin) o = { href: u.pathname + u.search + u.hash };
      else if (m[2] === 'mailto:' + MAIL) o = { href: m[2] };
      else if (u && u.protocol === 'https:' && ALLOW.test(u.hostname)) o = { href: u.href, target: '_blank', rel: 'noopener' };
      node.appendChild(o ? el('a', o, [m[1]]) : document.createTextNode(m[1]));
    });
  }
  function prepared(q) {
    var id = find(q);
    if (id) { say(A[id].a, A[id]); return A[id].a; }
    say('I do not have an answer ready for that. Please write to us directly.', { l: [['Send a message', '#contact', 'other'], ['Email ' + MAIL, 'mailto:' + MAIL]], n: ['what', 'platforms'] }); return '';
  }
  function ask(q) {
    turns.push({ role: 'user', content: q });
    // someone in danger always gets the same careful answer at once
    if (!live || find(q) === 'crisis') { var a = prepared(q); if (a) turns.push({ role: 'assistant', content: a }); return; }
    busy = true; var got = '', m = el('div', { className: 'nika-m nika-w' }, ['One moment...']); log.appendChild(m); log.scrollTop = log.scrollHeight;
    fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: turns.slice(-11) }) }).then(function (r) {
      if (!r.ok || !r.body) throw new Error(r.status);
      var rd = r.body.getReader(), d = new TextDecoder();
      return (function next() { return rd.read().then(function (x) {
        if (x.done) return; got += d.decode(x.value, { stream: true }); m.classList.remove('nika-w');
        rich(m, got.replace(/\[[^\]]*(\]\([^)]*)?$/, '')); log.scrollTop = m.offsetTop - log.offsetTop - 60; return next(); }); })();
    }).then(function () { if (!got.trim()) throw new Error('empty'); rich(m, got); turns.push({ role: 'assistant', content: got }); })
      .catch(function () { m.remove(); turns.pop(); prepared(q); }).then(function () { busy = false; });
  }
  function me(t) { log.appendChild(el('div', { className: 'nika-m nika-u' }, [t])); }
  function find(q) {
    if (/suicid|kill myself|end my life|hurt myself|want to die|magpakamatay|ayoko na mabuhay/i.test(q)) return 'crisis';
    if (/\b(who|what) are you\b|\bare you (an? )?(ai|bot|robot|human|person|real)\b/i.test(q)) return 'me';
    var w = q.toLowerCase().replace(/[^a-z0-9\u00f1 ]/g, ' ').split(/\s+/), best = null, top = 0;
    var weak = /^(what|who|you|your|about|do|does|how|app|apps|service|services|ai|name|live|x|two|8|make|project|talk|call|experience|about)$/;
    var strong = /^(cost|costs|price|prices|pricing|much|budget|fee|fees|quote|timeline|magkano|acquire|acquiring|acquisition|buy|meeting|founder|nika|robot|bot|privacy|hanapdok|cycles|komuniti|konekbid|aira|bluewhale|speakabell|cityko|mandates|framework|partner|partnership|invest|investment|tavara|optima)$/;
    for (var id in A) { var s = 0, k = ' ' + A[id].k + ' '; w.forEach(function (x) { if (x && k.indexOf(' ' + x + ' ') > -1) s += /^(buy|acquire|acquiring|acquisition|owns|owned)$/.test(x) ? 6 : strong.test(x) ? 4 : weak.test(x) ? 1 : 2; }); if (s > top) { top = s; best = id; } }
    return best;
  }
  var checked = false;
  function check() {
    if (checked) return; checked = true;
    fetch('/api/ask').then(function (r) { return r.ok ? r.json() : {}; }).then(function (x) {
      if (!x.live) return; live = true; inp.placeholder = 'Tell me what you need'; rich(note, 'NIKA is an AI and can make mistakes. Your messages go to our AI provider. Please do not share private details. [Privacy](/privacy.html)');
    }).catch(function () {});
  }
  function set(on) {
    if (on) check();
    root.classList.toggle('on', on); opener.setAttribute('aria-expanded', on);
    if (on && !log.children.length) say('Hello. I am NIKA, the AI Chief of Staff at SOLOMON TEKNIKA. What brings you here today?', { n: ['build', 'partner', 'acquire', 'platforms'] });
    if (on) { if (window.innerWidth > 480) inp.focus(); else close.focus(); }
  }
  opener.addEventListener('click', function () { set(true); });
  close.addEventListener('click', function () { set(false); opener.focus(); });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); opener.focus(); } });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var q = inp.value.trim(); if (!q || busy) return; inp.value = ''; me(q); ask(q);
  });
  document.head.appendChild(el('style', {}, [css])); document.body.appendChild(root);
  window.__nika = { find: find, A: A };
})();
