# Aqua Illa weboldal

Statikus oldal, GitHub Pages-en a `main` ágról szolgálva.

## Fájlok

- `index.src.html` — **a szerkesztendő forrás** (JavaScripttel renderelt oldal).
- `index.html` — **generált** fájl: a forrás + a beágyazott, előre renderelt tartalom. Ezt szolgálja ki a Pages. Ne kézzel szerkeszd.
- `assets/` — runtime, React, betűk, logók, videó, favicon, OG-kép.
- `robots.txt`, `sitemap.xml`, `404.html` — SEO és hibaoldal.

## Módosítás után

```sh
npm install        # egyszer
npx playwright-core install chromium   # egyszer (vagy: CHROMIUM_PATH=/út/a/chromiumhoz)
npm run build      # újragenerálja az index.html-t az index.src.html-ből
```

Az új `index.html`-t commitold is: a Pages közvetlenül azt szolgálja ki.

## Ajánlatkérés (Formspree)

A konfigurátor űrlapja Formspree-n keresztül küld e-mailt. Beállítás: formspree.io → új form (a célcím az `illaitalia2021@gmail.com`), majd a kapott azonosítót (`https://formspree.io/f/<azonosító>` vége) be kell írni az `index.src.html`-ben a `formspreeId = '';` sorba, és újra kell generálni az oldalt. Amíg az azonosító üres, az űrlap e-mail-vázlatot nyit tartalékként. Küldési hibánál is ez a tartalék jelenik meg.

## Automatikus kiadás (GitHub Actions)

A `.github/workflows/pages.yml` minden `main`-re érkező push után legenerálja az `index.html`-t, és kiadja az oldalt a GitHub Pages-re. Pull requestnél csak építi és ellenőrzi, nem ad ki. Ezért a forrás (`index.src.html`) szerkesztése után elég pusholni.

Egyszeri beállítás: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

A repóban lévő `index.html` tartalék: ha a Pages forrása „Deploy from a branch”, azt szolgálja ki. Az Actionsre váltás után a CI mindig friss példányt ad ki, a commitolt fájl frissítése nem kötelező.

## Hogyan működik az előrenderelés

A `scripts/prerender.js` böngészőben megnyitja az `index.src.html`-t, kiolvassa a kirenderelt DOM-ot, és `#prerender` tárolóként beágyazza az `index.html`-be. JavaScript nélkül (keresők, lassú kapcsolat) ez látszik. JavaScripttel a futó alkalmazás átveszi a helyét, és a statikus másolat azonnal eltűnik.

## Biztonság és sebesség

- A build Content-Security-Policy-t tesz az `index.html`-be: csak a saját fájlok futhatnak, adat csak a Formspree felé mehet. Külső szolgáltatás (pl. statisztika, térkép) bekötésekor a `scripts/prerender.js` `addCsp` függvényét is bővíteni kell.
- A sablonban a képek és videók `sc-camel-src`-t használnak `src` helyett, hogy a böngésző ne töltse le őket feleslegesen a nyers sablonból.
- A borítóvideó az oldal teljes betöltése után indul; legyen 2 MB alatt.

## Szolgáltatásoldalak, ikonok, mérés

- **Build:** `npm run build` — a főoldalt (`scripts/prerender.js`), a szolgáltatásoldalakat és a `sitemap.xml`-t (`scripts/pages.js`) is legenerálja. A `*/index.html` fájlokat ne kézzel szerkeszd.
- **Szolgáltatásoldalak:** a szövegek a `scripts/pages.js` `PAGES` listájában vannak. Új oldal csak önálló tartalommal készüljön, ne településnév-cserével.
- **Ikonok:** `assets/icons.js` (közös készlet a főoldalhoz és a szolgáltatásoldalakhoz).
- **Mérés:** `assets/site.js` elején a `GOATCOUNTER` értéke. Amíg üres, a mérés ki van kapcsolva. Bekapcsolás: ingyenes regisztráció a goatcounter.com-on, a kapott kód beírása, majd `npm run build` (a CSP-t is ez engedélyezi).
  Mért események: `hivas-gomb`, `email-link`, `kalkulator-gomb`, `kalkulator-lepes-2…8`, `kalkulator-eredmeny`, `visszahivas-elkuldve`, `ajanlatkeres-elkuldve`, `uzenet-elkuldve`.
