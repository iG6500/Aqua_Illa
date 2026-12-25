/*
 * Közös kód a főoldalhoz és a szolgáltatásoldalakhoz: űrlapküldés és látogatottságmérés.
 *
 * GOATCOUNTER: a goatcounter.com-on regisztrált oldal kódja (a <kód>.goatcounter.com eleje).
 * Amíg üres, a mérés ki van kapcsolva, és semmilyen kérés nem megy ki.
 */
(function () {
  var GOATCOUNTER = '';
  var FORMSPREE = 'maeoalvo';
  var LIVE_HOST = 'www.aquailla.hu';

  var params = new URLSearchParams(location.search);
  var sent = {};

  // Honnan jött az érdeklődő: ez bekerül az ajánlatkérő levélbe is.
  function source() {
    var out = [];
    var from = params.get('forras'), utm = params.get('utm_source'), camp = params.get('utm_campaign');
    if (from) out.push('szolgáltatásoldal: ' + from);
    if (utm) out.push('kampány: ' + utm + (camp ? ' / ' + camp : ''));
    try {
      var h = document.referrer ? new URL(document.referrer).hostname : '';
      if (h && h !== location.hostname) out.push('hivatkozó: ' + h);
    } catch (e) { /* nincs értelmezhető hivatkozó */ }
    if (location.pathname !== '/' && location.pathname !== '/index.html') out.push('oldal: ' + location.pathname);
    return (out.join(', ') || 'közvetlen látogatás').slice(0, 300);
  }

  function count(path, title, isEvent) {
    if (!GOATCOUNTER || location.hostname !== LIVE_HOST || navigator.webdriver) return;
    var q = new URLSearchParams({ p: path, t: title, s: [screen.width, screen.height, devicePixelRatio || 1].join(','), rnd: Math.random().toString(36).slice(2) });
    if (isEvent) q.set('e', 'true');
    else { q.set('r', document.referrer); if (location.search) q.set('q', location.search); }
    try { fetch('https://' + GOATCOUNTER + '.goatcounter.com/count?' + q, { mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(function () {}); } catch (e) { /* a mérés sosem akaszthatja meg az oldalt */ }
  }
  // Egy esemény oldalbetöltésenként egyszer számít.
  function track(name) { if (sent[name]) return; sent[name] = 1; count(name, name, true); }

  function send(payload) {
    var body = Object.assign({}, payload, { source: source() });
    return fetch('https://formspree.io/f/' + FORMSPREE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); });
  }

  function validPhone(s) { var d = String(s).replace(/\D/g, ''); return d.length >= 8 && d.length <= 15; }
  function sendCallback(phone, trap) {
    phone = String(phone).trim();
    return send({ _subject: 'Visszahívást kér — ' + phone, phone: phone, message: 'Visszahívást kér az oldalról. Telefonszám: ' + phone, _gotcha: trap || '' })
      .then(function () { track('visszahivas-elkuldve'); });
  }

  window.AquaSite = { track: track, send: send, validPhone: validPhone, sendCallback: sendCallback };

  count(location.pathname, document.title, false);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('tel:') === 0) track('hivas-gomb');
    else if (h.indexOf('mailto:') === 0) track('email-link');
    else if (/#configurator$/.test(h)) track('kalkulator-gomb');
  });

  // Visszahívás-űrlap a statikus szolgáltatásoldalakon.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.matches('[data-callback]')) return;
    e.preventDefault();
    var tel = f.elements.tel, msg = f.querySelector('[data-msg]'), btn = f.querySelector('button');
    if (!validPhone(tel.value)) { msg.textContent = 'Kérjük, adjon meg egy érvényes telefonszámot.'; msg.className = 'err'; tel.focus(); return; }
    btn.disabled = true; msg.className = ''; msg.textContent = 'Küldés…';
    sendCallback(tel.value, f.elements._gotcha.value).then(function () {
      f.querySelector('[data-row]').hidden = true;
      msg.className = 'ok'; msg.textContent = '✓ Köszönjük! Hamarosan hívjuk a megadott számon.';
    }).catch(function () {
      btn.disabled = false; msg.className = 'err'; msg.textContent = 'Most nem sikerült elküldeni. Kérjük, hívjon minket: +36 30 844 2694.';
    });
  });
})();
