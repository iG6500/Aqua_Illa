/*
 * Az adatkezelési tájékoztató tartalma (/adatkezeles/). A scripts/pages.js építi be az oldalba.
 * A COMPANY üres mezői nem jelennek meg az oldalon — kitöltés után: npm run build.
 * Ha változik, milyen adatot kér vagy hová küld az oldal, ezt is frissíteni kell.
 */
const { goatcounter } = require('./csp');

const COMPANY = {
  seat: '6500 Baja, Érsekcsanádi utca 5.',       // székhely, pl. '6500 Baja, …'
  regNo: '',      // cégjegyzékszám
  taxNo: '29137983-2-03'       // adószám
};
const EFFECTIVE = '2026. december 25.';
const RETENTION = '1 év'; // ajánlatkérés, visszahívás, üzenet megőrzése, ha nem lesz belőle szerződés

const missing = Object.entries(COMPANY).filter(([, v]) => !v).map(([k]) => k);
const li = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
const sec = (h, body) => `<section><div class="wrap cols"><h2>${h}</h2><div>${body}</div></div></section>`;
const MAIL = '<a href="mailto:illaitalia2021@gmail.com">illaitalia2021@gmail.com</a>';
const TEL = '<a href="tel:+36308442694">+36 30 844 2694</a>';

const main = `<div class="hero"><div class="wrap legal"><div><nav class="crumb" aria-label="Morzsamenü"><a href="/">Főoldal</a> / Adatkezelési tájékoztató</nav><h1>Adatkezelési tájékoztató</h1><p class="lead">Csak azokat az adatokat kérjük, amelyek a válaszhoz vagy az ajánlathoz kellenek. Nem adjuk el őket, nem küldünk hírlevelet, és az oldal nem használ sütiket.</p><p class="muted">Hatályos: ${EFFECTIVE}</p></div></div></div>
${sec('Ki kezeli az adatait?', `<p><strong>Illa Italia Kft.</strong> (Aqua Illa)${COMPANY.seat ? `<br>Székhely: ${COMPANY.seat}` : '<br>Baja'}${COMPANY.regNo ? `<br>Cégjegyzékszám: ${COMPANY.regNo}` : ''}${COMPANY.taxNo ? `<br>Adószám: ${COMPANY.taxNo}` : ''}<br>Telefon: ${TEL}<br>E-mail: ${MAIL}</p><p>Adatkezelési kérdéssel vagy kéréssel ezeken az elérhetőségeken kereshet minket.</p>`)}
${sec('Milyen adatot, miért és meddig?', `<div class="table"><table class="stack"><thead><tr><th scope="col">Mikor?</th><th scope="col">Milyen adat?</th><th scope="col">Miért és milyen jogalapon?</th><th scope="col">Meddig?</th></tr></thead><tbody>
<tr><th scope="row">Visszahívást kér</th><td data-l="Adat">telefonszám</td><td data-l="Cél és jogalap">Hogy visszahívjuk. Szerződéskötést megelőző lépés az Ön kérésére: GDPR 6. cikk (1) b).</td><td data-l="Megőrzés">${RETENTION}</td></tr>
<tr><th scope="row">Ajánlatot kér</th><td data-l="Adat">név, telefonszám vagy e-mail-cím, irányítószám, település, megjegyzés, a kalkulátorban megadott válaszok és a becsült ár</td><td data-l="Cél és jogalap">Hogy ajánlatot adjunk. Szerződéskötést megelőző lépés az Ön kérésére: GDPR 6. cikk (1) b).</td><td data-l="Megőrzés">${RETENTION}</td></tr>
<tr><th scope="row">Üzenetet ír</th><td data-l="Adat">név, e-mail-cím, az üzenet szövege</td><td data-l="Cél és jogalap">Hogy válaszoljunk. Jogos érdekünk a megkeresések megválaszolása: GDPR 6. cikk (1) f).</td><td data-l="Megőrzés">${RETENTION}</td></tr>
<tr><th scope="row">Bármelyik űrlapot elküldi</th><td data-l="Adat">melyik oldalról vagy kampányból érkezett</td><td data-l="Cél és jogalap">Hogy tudjuk, hol találnak ránk az ügyfelek. Jogos érdekünk a hirdetéseink értékelése: GDPR 6. cikk (1) f).</td><td data-l="Megőrzés">${RETENTION}</td></tr>
<tr><th scope="row">Megnyitja az oldalt</th><td data-l="Adat">IP-cím és technikai naplóadatok</td><td data-l="Cél és jogalap">A tárhelyszolgáltató naplózza biztonsági okból. Jogos érdek az oldal biztonságos működtetése: GDPR 6. cikk (1) f).</td><td data-l="Megőrzés">a tárhelyszolgáltató szabályai szerint</td></tr>
</tbody></table></div>
<p>Az egyéves határidő az utolsó kapcsolatfelvételtől számít. Ha szerződést kötünk, a teljesítéshez szükséges adatokat az igények elévüléséig, általában 5 évig, a számlákat a számviteli törvény szerint 8 évig őrizzük meg.</p>
<p>Az adatok megadása önkéntes. Elérhetőség nélkül viszont nem tudunk válaszolni vagy ajánlatot adni. A kalkulátor válaszai a böngészőjében maradnak, amíg el nem küldi az ajánlatkérést.</p>`)}
${sec('Kihez kerülnek az adatok?', `<p>Az adatokat a cégünk munkatársai látják. A működéshez ezeket a szolgáltatókat vesszük igénybe:</p>${li([
  '<strong>Formspree, Inc.</strong> (USA): az űrlapokat továbbítja nekünk e-mailben, és a beküldött adatokat is tárolja. <a href="https://formspree.io/legal/privacy-policy/" rel="noopener">Adatkezelési szabályzata</a>',
  '<strong>GitHub</strong> (GitHub B.V., Hollandia, és GitHub, Inc., USA): a weboldal tárhelye. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">Adatkezelési szabályzata</a>',
  '<strong>Google</strong> (Google Ireland Ltd., Írország, és Google LLC, USA): az e-mail-fiókunk szolgáltatója. <a href="https://policies.google.com/privacy?hl=hu" rel="noopener">Adatkezelési szabályzata</a>'
].concat(goatcounter ? ['<strong>GoatCounter</strong>: látogatottságmérés. <a href="https://www.goatcounter.com/help/privacy" rel="noopener">Adatkezelési szabályzata</a>'] : []))}
<p>Más félnek csak akkor adunk át adatot, ha jogszabály kötelez rá.</p>
<h3>Adattovábbítás az Egyesült Államokba</h3>
<p>Az űrlapokon megadott adatok az Egyesült Államokba kerülnek, mert a Formspree ott működik. A továbbításra azért van szükség, hogy az Ön kérésére ajánlatot adhassunk vagy válaszolhassunk (GDPR 49. cikk (1) b)). Az ottani adatvédelmi szint eltérhet az uniótól. Ha ezt nem szeretné, hívjon minket telefonon: ${TEL}.</p>
<p>A GitHub és a Google részt vesz az EU–USA adatvédelmi keretrendszerben.</p>`)}
${sec('Sütik és mérés', goatcounter
  ? '<p>Az oldal nem használ sütiket. A látogatottságot a GoatCounterrel mérjük: azt számoljuk, melyik oldalt és gombot hányszor használják, honnan érkeznek a látogatók, és milyen képernyőt használnak. A mérés jogalapja a jogos érdekünk, hogy az oldalt javítsuk: GDPR 6. cikk (1) f).</p>'
  : '<p>Az oldal nem használ sütiket, nem ment adatot a böngészőjébe, és nem mér látogatottságot. Ezért nem lát nálunk sütikre figyelmeztető ablakot sem.</p>')}
${sec('Milyen jogai vannak?', `<p>Bármikor kérheti, hogy:</p>${li(['megmondjuk, milyen adatát kezeljük, és másolatot adjunk róla,', 'javítsuk a hibás adatot,', 'töröljük az adatait vagy korlátozzuk a kezelésüket,', 'a szerződéskötéshez megadott adatait géppel olvasható formában átadjuk.'])}
<p><strong>Tiltakozhat</strong> a jogos érdeken alapuló adatkezelés ellen. Ilyenkor abbahagyjuk, hacsak nincs rá kényszerítő jogos okunk.</p>
<p>Írjon az ${MAIL} címre vagy hívjon minket. Legkésőbb egy hónapon belül válaszolunk, díjmentesen. Automatizált döntéshozatalt és profilalkotást nem végzünk, a kalkulátor becslése csak tájékoztató.</p>`)}
${sec('Hol tehet panaszt?', `<p>Kérjük, először nekünk szóljon, hogy gyorsan megoldhassuk. Emellett panaszt tehet a felügyeleti hatóságnál:</p>
<p><strong>Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)</strong><br>1055 Budapest, Falk Miksa utca 9–11.<br>Levélcím: 1363 Budapest, Pf. 9.<br>Telefon: <a href="tel:+3613911400">+36 1 391 1400</a><br>E-mail: <a href="mailto:ugyfelszolgalat@naih.hu">ugyfelszolgalat@naih.hu</a><br><a href="https://www.naih.hu/" rel="noopener">naih.hu</a></p>
<p>Bírósághoz is fordulhat, akár a lakóhelye szerinti törvényszéken.</p>`)}
${sec('Ha változik a tájékoztató', '<p>A módosított szöveget ezen az oldalon tesszük közzé, új hatálybalépési dátummal.</p>')}`;

module.exports = { slug: 'adatkezeles', title: 'Adatkezelési tájékoztató | Aqua Illa', description: 'Milyen adatokat kér az Aqua Illa weboldala, mire használjuk, meddig őrizzük meg őket, és milyen jogai vannak Önnek.', main, missing };
