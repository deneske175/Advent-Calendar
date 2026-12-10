# 24 Days for Dalma

Személyes, offline-képes adventi PWA React + TypeScript + Vite alapon.

## Fejlesztés

```bash
npm install
npm run dev
```

A fejlesztői szerverben mind a 24 nap tesztelhető. Éles módban december 1–24. között a telefon helyi dátuma oldja fel a napokat. A megnyitott napokat a böngésző LocalStorage-a őrzi.

## GitHub Pages publikálás

1. Hozz létre egy GitHub repositoryt `24-days-for-dalma` néven, majd töltsd fel a projekt teljes tartalmát.
2. GitHubon: **Settings → Pages → Source: GitHub Actions**.
3. Futtasd a `npm run build` parancsot, és a létrejött `dist` mappát publikáld Pages artifactként; a Vite base útvonala GitHub Actions alatt automatikusan a repository útvonalára áll.
4. A cím jellemzően: `https://FELHASZNALONEV.github.io/24-days-for-dalma/`.

## iPhone telepítés

Nyisd meg a linket Safariban → Megosztás → **Főképernyőhöz adás** → Hozzáadás. Az első betöltés után a gyorsítótárazott fájlokkal kapcsolat nélkül is használható.
