# Oslonac

Besplatni razgovori sa psiholozima volonterima u Kragujevcu — demo koncept (svi podaci su izmišljeni, nema backenda).

Osoba pošalje zahtev (teme, kada joj odgovara, nadimak + kontakt) → psiholozi čije se teme poklapaju prihvate i predlože termine → osoba bira psihologa i termin. Postoje i **grupni razgovori**: korisnici predlažu teme, a grupa se formira kada se skupi dovoljno zainteresovanih.

## Pokretanje

Potrebno: Node.js 20+ (testirano na 22).

```bash
npm install
cp .env.example .env.local   # opciono
npm run dev
```

Otvori http://localhost:3000 (preusmerava na `/sr`).

Ostale komande: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

> Fontovi (Fraunces, Geist) se preuzimaju preko `next/font/google`, pa je za prvo pokretanje potreban internet.

## Stack

Isti kao u referentnom projektu *pixel-by-pixel*: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, next-intl (sr/en, `localePrefix: "always"`), ua-parser-js (mobile/desktop prikaz), lucide-react.

U Next 16 se `middleware.ts` zove `proxy.ts`. Pored i18n rutiranja, upisuje user-agent u cookie koji čita `getDeviceDetector()`.

## Arhitektura: Feature-Sliced Design + Atomic Design

```
app/                    Next rute (tanke: učitavaju podatke, renderuju stranicu iz src/2-pages)
  [locale]/
    page.tsx            /sr               početna = feed (objave, događaji, grupe, vežbe, podsetnici)
    zakazi/             /sr/zakazi        izbor: besplatna / plaćena / poklon seansa
    placena-seansa/     /sr/placena-seansa  lista terapeuta sa cenom + izbor termina
    pokloni-seansu/     /sr/pokloni-seansu  izbor terapeuta bez termina → /uplata?kod= → /vaucer?kod=
    obavestenja/        /sr/obavestenja   obaveštenja (+ potvrda dolaska dan ranije)
    profil/             /sr/profil        aktivan zahtev, predlozi termina, termini, vaučeri, prijave
    psiholozi/          /sr/psiholozi     katalog + /[slug] profil
    zatrazi-seansu/     /sr/zatrazi-seansu?teme=anxiety,stress
    grupe/              /sr/grupe
    volontiraj/         /sr/volontiraj    prijava za psihologe
messages/               sr.json, en.json
proxy.ts                i18n + device cookie
src/
  1-app/                kompozicija aplikacije (PageShell: header, footer, mobilni meni)
  2-pages/              stranice: home, psychologists, psychologist-detail, request-session, group-therapy, volunteer
  3-widgets/            samostalni blokovi: site-header, site-footer, bottom-navigation, hero,
                        community-stats, psychologist-catalog, session-request-flow, group-therapy-board
  4-features/           korisničke akcije: session-request-form, choose-offer, filter-psychologists,
                        propose-group-topic, join-group-topic, volunteer-signup, crisis-help,
                        language-switcher, how-it-works
  5-entities/           domen: psychologist, topic, session-request, offer, group-topic
                        (model/ tipovi i selektori, mock/ demo podaci, ui/ prikaz)
  6-shared/
    ui/atoms            button, badge, input, textarea, avatar, chip, spinner, icon (logo)
    ui/molecules        form-field, chip-group, segmented-control, section-heading, info-row
    ui/organisms        bottom-sheet, dialog, responsive-dialog, empty-state
    ui/templates        page-container
    ui/device-composite DeviceClientComposite / DeviceServerComposite (iz referentnog projekta)
    lib/ hooks/ config/ utils/
  i18n/                 routing, request, navigation
```

Pravila:

- Sloj sme da uvozi samo slojeve **ispod** sebe (`pages → widgets → features → entities → shared`).
- Svaki slice ima javni API u `index.ts`; spolja se uvozi samo odatle.
- Unutar slice-a: `facade/` (glavna komponenta, kao u referentnom projektu), `ui/`, `hooks/`, `model/`, `mock/`, `types/`.
- U `shared/ui` važi atomic design: atom ne zna za molekul, molekul ne zna za organizam.

## Redizajn (novembar 2026)

- Na vrhu je traka sponzora koja se ne skroluje (`5-entities/sponsor`, bira se preko `NEXT_PUBLIC_SPONSOR`). U headeru su brzo dugme „Zakaži“ i zvonce za obaveštenja.
- Donji meni ima tri stavke: Početna · Zakaži · Profil.
- Na početnoj je feed (`5-entities/feed-item`, `3-widgets/home-feed`), sa filterom Sve / Objave / Događaji / Grupe / Vežbe. Opis objave se otvara na „… više“.
- **Besplatna seansa:** posle slanja zahteva prikazuje se potvrda „zahtev je poslat“. Aktivan zahtev i predlozi termina prate se na profilu; u demo verziji predlozi stižu posle oko 12 s.
- **Plaćena seansa:** lista terapeuta sa cenom i izbor termina u bottom sheet-u (`4-features/book-paid-session`).
- **Pokloni seansu:** biraš terapeuta (bez termina), broj seansi i posvetu, zatim dobijaš podatke za uplatu. Posle uplate dobijaš vaučer dizajniran kao papirna karta (`5-entities/voucher`).
- **Verifikacija i rang:** `verified` i `sessionsHeld` (broj besplatnih seansi) prikazuju se pored svake objave. Rang je Bronza 10+, Srebro 25+, Zlato 50+, Platina 100+ (`5-entities/psychologist/model/rank.ts`). Na profilu terapeuta je stiker pehara sa napretkom do sledećeg ranga.
- Demo stanje (zahtev, termini, vaučeri, prijave, urađene vežbe) čuva se u `localStorage` (`6-shared/lib/storage.ts`).

**Pre objave popuniti:** `PAYMENT_DETAILS` u `6-shared/config/site.ts` (pravno lice, račun), telefone i adrese terapeuta u mock podacima, pravi IPS QR kod. Za sponzora su potrebni ugovor i logo.

## Brend v3

Izgled je napravljen tako da se Oslonac prepozna bez čitanja imena.

- **Znak:** lopta koja se oslanja na polukrug (`LogoMark`). Isti znak stoji na aktivnoj stavci donjeg menija, na medaljama ranga i na vaučeru.
- **Paleta** (`app/globals.css`):
  - Noć `#1C1840`: tekst i tamne površine.
  - Žar `#FF5B35`: jedna glavna akcija po ekranu; tekst na njoj je uvek Noć.
  - Lipa `#D8F36A`: besplatno i pečati.
  - Jorgovan `#CFC4F7`: grupe i mir.
  - Kreč `#F4EFE6`: podloga.
  - Stari nazivi promenljivih (`--teal`, `--clay`, `--sage`) su zadržani i pokazuju na nove boje.
- **Oblici:**
  - `.shape-arch`: luk za avatare i slike.
  - `.shape-arch-wide`: naslovne slike objava.
  - `.shape-bowl`: „činija“, kartice sa zaobljenim dnom.
  - `.stamp`: zakošeni pečat.
- **Pismo:** Bricolage Grotesque 800 za naslove i Instrument Sans za tekst. Oba se učitavaju preko `next/font/google`, sa latin-ext za č, ć, š, đ i ž.
- **Mobilni prikaz:** provereno na 320, 360 i 390 px, bez horizontalnog skrola i bez preklapanja. Dugmad na dnu (izbor termina, „Na uplatu“) su `sticky`, a ne `fixed`, pa ne prekrivaju ostatak stranice.

## Gde ide backend

Sva mesta su označena komentarima `Kad BE bude gotov` / `TODO(BE)`:

| Mesto | Sada | Kasnije |
| --- | --- | --- |
| `5-entities/psychologist/mock` | `MOCK_PSYCHOLOGISTS` | `GET /psychologists` |
| `5-entities/group-topic/mock` | `getMockGroupTopics()` | `GET /group-topics` |
| `3-widgets/session-request-flow/hooks/useSessionRequestFlow.ts` | `sleep` + `generateMockOffers` | `POST /requests`, ponude preko polling-a ili websocket-a |
| `3-widgets/group-therapy-board/hooks/useGroupBoard.ts` | lokalni state | `POST /group-topics`, `POST /group-topics/:id/interest` |
| `4-features/volunteer-signup` | `sleep` | `POST /volunteers` + ručna verifikacija licence |

## Linije za hitnu podršku

U `src/6-shared/config/site.ts` (provereno novembra 2026): Nacionalna linija za prevenciju samoubistva 0800 309 309 (24/7, opcija 1), Centar Srce 0800 300 303 (14–23h), Hitna pomoć 194. Proveri ih ponovo pre objave.
