/* A mérőszolgáltatás címe a CSP-hez: csak akkor engedjük, ha az assets/site.js-ben be van állítva a kód. */
const fs = require('fs');
const path = require('path');
const m = /GOATCOUNTER = '([a-z0-9-]*)'/.exec(fs.readFileSync(path.join(__dirname, '..', 'assets', 'site.js'), 'utf8'));
if (!m) throw new Error('Nem található vagy hibás a GOATCOUNTER beállítás az assets/site.js-ben (csak kisbetű, szám, kötőjel).');
exports.goatcounter = m[1];
exports.connectSrc = "connect-src 'self' https://formspree.io" + (m[1] ? ' https://' + m[1] + '.goatcounter.com' : '');
