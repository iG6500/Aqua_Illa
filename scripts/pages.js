#!/usr/bin/env node
/*
 * Szolgáltatásoldalak és sitemap.xml generálása. A szövegek itt, a PAGES listában szerkeszthetők.
 * Új oldal csak valódi, önálló tartalommal készüljön: a csak településnévben eltérő
 * másolatokat a Google spamnek tekinti.
 */
const fs = require('fs');
const path = require('path');
const Icons = require('../assets/icons.js');
const { connectSrc } = require('./csp');
const privacy = require('./privacy');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.aquailla.hu';
const UPDATED = '2026-12-25';
const TEL = '+36 30 844 2694';

const PAGES = [
  {
    slug: 'folias-medence-epites-baja',
    name: 'Fóliás medence építés',
    title: 'Fóliás medence építés Baján és környékén | Aqua Illa',
    description: 'Épített, fóliás medence Baján és 100 km-es körzetében: szerkezet, gépészet és fóliázás egy csapattal. Kérjen visszahívást vagy számoljon árat online!',
    h1: 'Fóliás medence építés Baján és környékén',
    lead: 'Szerkezet, gépészet és fóliázás egy csapattal, a helyszíni felméréstől a beüzemelésig.',
    image: ['munka-foliazas.webp', 'Épített medence kék mozaikmintás fóliával, lépcsővel, feltöltés előtt', 'Saját munkánk a fóliázás után, feltöltés előtt.', 900, 663],
    body: [
      { h: 'Miért válasszon fóliás medencét?', rows: [
        ['liner', 'Szabadon alakítható', 'Az épített szerkezet a kerthez igazodik: a méretet, a mélységet és a lépcső helyét Ön dönti el, a fólia pedig követi a formát.'],
        ['water', 'Összefüggő vízzáró felület', 'A vizet a fólia tartja a medencében. Nincsenek fugák, amelyekben megtelepedne az alga.'],
        ['renew', 'Később is megújítható', 'Ha a fólia évek múltán elhasználódik, a szerkezet megmaradhat, csak a belső felületet kell cserélni.']
      ] },
      { h: 'Így épül fel', intro: 'A sorrend azért fontos, mert ami a fólia és a burkolat alá kerül, ahhoz később már csak bontással lehet hozzáférni.', rows: [
        ['survey', 'Helyszíni felmérés', 'Megnézzük a talajt, a közműveket és azt, hogyan fér hozzá a gép a területhez.'],
        ['plan', 'Gépészeti és kiviteli terv', 'A szűrést, a keringést és a vízkezelést a medence méretéhez számoljuk, és írásban adjuk át.'],
        ['build', 'Szerkezet, csövezés, fóliázás', 'Elkészül a medencetest, bekerülnek a csövek és a beépített elemek, végül a fólia.'],
        ['handover', 'Beüzemelés és átadás', 'A vízkezelést Önnel együtt állítjuk be, hogy tudja, mit hogyan kell kezelni.']
      ] },
      { h: 'Mitől függ az ára?', text: ['Két azonos méretű medence ára is jelentősen eltérhet. A legtöbbet ezek számítanak:'], list: ['a medence mérete, mélysége és formája', 'a talaj és a helyszín megközelíthetősége', 'a vízkezelés módja: kézi, automata vagy sós vizes', 'a fűtés, a világítás és az élményelemek', 'a takarás: solar fólia, biztonsági takaró vagy fedés'], after: 'Az online kalkulátor nyolc lépésben ad egy tájékozódó sávot. A pontos árat helyszíni felmérés után mondjuk meg.' }
    ],
    faq: [
      ['Milyen színű vagy mintájú lehet a fólia?', 'Egyszínű és mintás fóliák közül is lehet választani, például mozaikmintásat is. A szín a víz árnyalatát is befolyásolja, ezért érdemes mintát nézni belőle, mielőtt dönt.'],
      ['Mennyi idő alatt készül el?', 'Ez a mérettől, a helyszíntől és a választott gépészettől függ. A pontos ütemezést a helyszíni felmérés után adjuk meg.'],
      ['Mitől tart tovább a fólia?', 'Elsősorban a helyesen beállított vízkémiától. A tartósan rossz pH és a túladagolt klór hamar kifakítja és merevvé teszi. Az automata adagolás ebben is segít.']
    ]
  },
  {
    slug: 'medence-felujitas-szekszard',
    name: 'Medencefelújítás',
    title: 'Medencefelújítás Szekszárdon és környékén | Aqua Illa',
    description: 'Szökik a víz, elöregedett a fólia vagy a gépészet? Medencefelújítás Szekszárdon és környékén, alapos felméréssel. Kérjen visszahívást!',
    h1: 'Medencefelújítás Szekszárdon és környékén',
    lead: 'Kiderítjük, mi a valódi hiba, és csak azt cseréljük, amit kell: fóliát, gépészetet vagy mindkettőt.',
    image: ['ref-baja-felujitas.webp', 'Felújított fóliás medence, körülötte készülő térburkolattal', 'Felújítás Baján: új fólia, készülő térburkolat.', 1000, 750],
    body: [
      { h: 'Mikor érdemes felújítani?', rows: [
        ['liner', 'Öregszik a fólia', 'Kifakult, ráncos vagy merev, esetleg elvált a hegesztésnél.'],
        ['water', 'Fogy vagy zavaros a víz', 'Többet kell pótolni, mint amennyit a párolgás indokol, vagy a víz a vegyszer ellenére sem tisztul ki.'],
        ['cost', 'Drága az üzemeltetés', 'A régi szivattyú hangos, sokat fogyaszt, vagy túl sokáig kell járnia.']
      ] },
      { h: 'Munkáink a medencetesttől a kész medencéig', shots: [
        ['munka-medencetest.webp', 'Üres medencetest a fóliázás előtt', 'Előkészített medencetest', 1080, 796],
        ['munka-foliazas.webp', 'Kék mozaikmintás fóliával bélelt medence, feltöltés előtt', 'Felkerült a fólia', 900, 663],
        ['munka-kesz.webp', 'A kész, feltöltött medence szürke burkolattal', 'Kész, feltöltött medence', 1080, 796]
      ] },
      { h: 'Mit nézünk meg a helyszínen?', rows: [
        ['build', 'A szerkezetet', 'Van-e repedés vagy elmozdulás. Új fóliát csak ép, sima felületre érdemes tenni.'],
        ['current', 'A csöveket és a beépített elemeket', 'A vízvesztés oka sokszor nem a fólia, hanem egy csatlakozás, egy befúvó vagy a szkimmer.'],
        ['auto', 'A gépészetet', 'Megfelelő méretű-e a szivattyú és a szűrő, és mi az, ami tovább használható.']
      ] },
      { h: 'Szekszárd és környéke', text: ['Bajáról indulunk, Szekszárd bőven a 100 kilométeres kiszállási körzetünkön belül van. Bátaszéken, Decsen, Tolnán, Bonyhádon és Pakson is vállalunk felújítást.', 'Ha előre küld néhány fotót a medencéről és a gépházról, már az első beszélgetésnél többet tudunk mondani.'] }
    ],
    faq: [
      ['Elég csak a fóliát kicserélni?', 'Ha a szerkezet ép és a gépészet jól működik, igen. A felmérésnél ezt nézzük meg először, mert új fólia alatt drágább javítani egy hibás csövet.'],
      ['Mikor a legjobb felújítani?', 'A fóliázáshoz száraz, enyhe idő kell, ezért a tavasz és az ősz a legalkalmasabb. Ha a szezonra szeretné készen, érdemes hónapokkal előtte jelentkezni.'],
      ['Korszerűsíthető a régi vízkezelés?', 'Legtöbbször igen. Automata adagoló vagy sóbontó meglévő rendszerhez is illeszthető, ha a gépházban van hely és megfelelő az elektromos bekötés.']
    ]
  },
  {
    slug: 'medencegepeszet-vizkezeles',
    name: 'Medencegépészet és vízkezelés',
    title: 'Medencegépészet és vízkezelés Baján | Aqua Illa',
    description: 'Méretezett szűrés, automata vagy sós vizes vízkezelés, hőszivattyús fűtés új és meglévő medencéhez Baján és 100 km-es körzetében. Kérjen visszahívást!',
    h1: 'Medencegépészet és vízkezelés Baján és környékén',
    lead: 'A tiszta víz és az alacsonyabb rezsi a gépházban dől el. Új medencéhez tervezünk, meglévőt korszerűsítünk.',
    image: ['munka-kesz.webp', 'Kész, feltöltött medence szürke kőburkolattal', 'Saját munkánk, feltöltés után.', 1080, 796],
    body: [
      { h: 'Mit foglal magában?', rows: [
        ['current', 'Szűrés és keringetés', 'A szivattyút és a szűrőt a medence térfogatához méretezzük. A túl kicsi nem tisztít, a túl nagy feleslegesen fogyaszt.'],
        ['heat', 'Fűtés', 'A hőszivattyú meghosszabbítja a szezont. A hatékonyságához a takarás is hozzátartozik, mert a hő nagy része a vízfelszínen vész el.'],
        ['uvc', 'UV-C víztisztítás', 'Kiegészíti a klórt: fénnyel ártalmatlanítja a kórokozókat, így kevesebb vegyszer is elég lehet.'],
        ['light', 'Világítás és élményelemek', 'LED-es világítás, ellenáramoltató, vízköpő vagy hidromasszázs. A csövezésüket érdemes már az építéskor előkészíteni.']
      ] },
      { h: 'Melyik vízkezelés való Önnek?', table: [['', 'Mit kell tennie?', 'Kinek ajánljuk?'],
        ['Kézi, klóros', 'Rendszeresen mérni és adagolni. Ennek a legalacsonyabb a beruházási költsége.', 'Aki szívesen foglalkozik vele, és gyakran otthon van.'],
        ['Automata klór- és pH-adagolás', 'Időnként ellenőrizni és pótolni a vegyszert. A mérést és az adagolást a gép végzi.', 'Aki egyenletes vízminőséget szeretne kevés munkával.'],
        ['Sós víz, sóbontóval', 'Figyelni a sószintet és a pH-t, tisztán tartani a cellát. A klórt a rendszer sóból állítja elő.', 'Aki lágyabb érzetű vizet szeretne, és nem akar klórt tárolni.']] }
    ],
    faq: [
      ['Meglévő medencéhez is vállalnak gépészetet?', 'Igen. Először felmérjük a jelenlegi rendszert, és megmondjuk, mi használható tovább, és mit érdemes cserélni.'],
      ['A sós vizes medencében nincs klór?', 'De van. A sóbontó a vízben oldott sóból állít elő klórt, ezért nem kell külön adagolni.'],
      ['Mennyi garanciát vállalnak?', 'A garancia a beépített elemektől és a kivitelezés körétől függ. Minden munkánál írásban, a szerződésben rögzítjük.']
    ]
  }
];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = ([f, alt, , w, h], eager) => `<img src="/assets/media/${f}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
const rows = r => '<div class="rows">' + r.map(([i, t, b]) => `<div>${Icons.svg(i, '#5B9CFF', 48)}<div><h3>${esc(t)}</h3><p>${esc(b)}</p></div></div>`).join('') + '</div>';

function block(b) {
  if (b.shots) return `<section><div class="wrap"><h2>${esc(b.h)}</h2><div class="shots">${b.shots.map(s => `<figure>${img(s)}<figcaption>${esc(s[2])}</figcaption></figure>`).join('')}</div></div></section>`;
  if (b.table) return `<section><div class="wrap"><h2>${esc(b.h)}</h2><div class="table" tabindex="0" role="region" aria-label="${esc(b.h)}"><table><thead><tr>${b.table[0].map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></section>`;
  const main = (b.rows ? rows(b.rows) : '') + (b.text || []).map(t => `<p>${esc(t)}</p>`).join('') + (b.list ? `<ul>${b.list.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : '') + (b.after ? `<p>${esc(b.after)}</p>` : '');
  return `<section><div class="wrap cols"><div><h2>${esc(b.h)}</h2>${b.intro ? `<p class="muted">${esc(b.intro)}</p>` : ''}</div><div>${main}</div></div></section>`;
}

function page(p) {
  const url = `${SITE}/${p.slug}/`, calc = `/?forras=${p.slug}#configurator`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: p.h1, serviceType: p.name, url, description: p.description, areaServed: { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: 46.18, longitude: 18.95 }, geoRadius: 100000 },
      provider: { '@type': 'HomeAndConstructionBusiness', '@id': SITE + '/#business', name: 'Aqua Illa', telephone: '+36308442694', url: SITE + '/', address: { '@type': 'PostalAddress', addressLocality: 'Baja', addressCountry: 'HU' } } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Főoldal', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: url }] },
    { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ] };
  return shell({ ...p, url, calc, ld, robots: 'index, follow, max-image-preview:large' }, `<div class="hero"><div class="wrap"><div><nav class="crumb" aria-label="Morzsamenü"><a href="/">Főoldal</a> / ${esc(p.name)}</nav><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p><div class="cta"><a class="btn" href="#visszahivas">Kérek visszahívást</a><a class="btn line" href="${calc}">Mennyibe kerülne?</a></div></div><figure>${img(p.image, true)}<figcaption>${esc(p.image[2])}</figcaption></figure></div></div>
${p.body.map(block).join('\n')}
<section class="call" id="visszahivas"><div class="wrap cols"><div><h2>Beszéljük meg</h2><p class="muted">Adja meg a telefonszámát, és visszahívjuk. Ha most is ráér, hívjon minket: <a href="tel:+36308442694">${TEL}</a></p></div>
<form data-callback novalidate><div data-row><input class="hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"><input type="tel" name="tel" aria-label="Telefonszám" placeholder="+36 30 123 4567" autocomplete="tel" maxlength="40"><button class="btn" type="submit">Kérek visszahívást</button></div><p data-msg role="status">A számot csak a visszahíváshoz használjuk.</p><p class="note"><a href="/adatkezeles/">Adatkezelési tájékoztató</a></p><noscript><p>Az űrlaphoz JavaScript kell. Kérjük, hívjon minket telefonon.</p></noscript></form></div></section>
<section><div class="wrap cols"><h2>Gyakori kérdések</h2><div>${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
<section><div class="wrap"><h3>További szolgáltatásaink</h3><div class="links">${PAGES.filter(o => o !== p).map(o => `<a href="/${o.slug}/">${esc(o.name)}</a>`).join('')}<a href="/#referenciak">Referenciák</a></div></div></section>`);
}

function shell(p, main) {
  const { url, calc, ld, robots } = p;
  const csp = `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; ${connectSrc}; base-uri 'none'; form-action 'none'`;
  return `<!DOCTYPE html>
<!-- Generált fájl: a scripts/pages.js-ben (adatkezelés: scripts/privacy.js) szerkeszd. -->
<html lang="hu"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="${robots}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0B0B0C">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Aqua Illa"><meta property="og:locale" content="hu_HU">
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${SITE}/assets/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg"><link rel="apple-touch-icon" href="/assets/favicon-192.png">
<link rel="stylesheet" href="/assets/site.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
` : ''}<script src="/assets/site.js" defer></script>
</head><body>
<header class="top"><div class="wrap"><a href="/"><img src="/assets/media/aquailla-lockup-negativ.svg" alt="Aqua Illa főoldal" width="88" height="27"></a><nav aria-label="Gyors elérés"><a class="btn sm line" href="tel:+36308442694">Hívás</a><a class="btn sm" href="${calc}">Árkalkulátor</a></nav></div></header>
<main>
${main}
</main>
<footer><div class="wrap"><span>© Aqua Illa — Illa Italia Kft., Baja</span><span><a href="tel:+36308442694">${TEL}</a> · <a href="mailto:illaitalia2021@gmail.com">illaitalia2021@gmail.com</a> · <a href="/adatkezeles/">Adatkezelés</a></span></div></footer>
</body></html>
`;
}

for (const p of PAGES) {
  if (p.title.length > 62 || p.description.length > 160) throw new Error('Túl hosszú cím vagy leírás: ' + p.slug);
  for (const i of [p.image, ...p.body.flatMap(b => b.shots || [])]) if (!fs.existsSync(path.join(ROOT, 'assets/media', i[0]))) throw new Error('Hiányzó kép: ' + i[0]);
  fs.mkdirSync(path.join(ROOT, p.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, p.slug, 'index.html'), page(p));
}
fs.mkdirSync(path.join(ROOT, privacy.slug), { recursive: true });
fs.writeFileSync(path.join(ROOT, privacy.slug, 'index.html'), shell({ ...privacy, url: `${SITE}/${privacy.slug}/`, calc: '/#configurator', robots: 'noindex, follow' }, privacy.main));
if (privacy.missing.length) console.warn('FIGYELEM: az adatkezelési tájékoztatóból hiányzik (scripts/privacy.js): ' + privacy.missing.join(', '));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...PAGES.map(p => p.slug + '/')].map(u => `  <url><loc>${SITE}/${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(PAGES.length + ' szolgáltatásoldal és a sitemap.xml legenerálva');
