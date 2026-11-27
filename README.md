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
    page.tsx            /sr               početna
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
