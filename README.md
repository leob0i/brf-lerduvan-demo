# BRF Lerduvan, demosivu

Next.js 16, React 19, Tailwind 4, TypeScript. Kielet: ruotsi (`/sv`) ja englanti (`/en`).

## Käynnistys

Kaksoisnapsauta `Kaynnista-demo.command`, tai VS Coden terminaalissa:

```
npm install
npm run dev
```

Sivu aukeaa osoitteessa http://localhost:3000

## Missä mikäkin on

| Mitä | Missä |
|---|---|
| Ilmoitukset ja kalenteri | `content/notices.ts` |
| Sivujen tekstit, puhelinnumerot, valikko | `content/pages.ts` |
| Painikkeet ja pienet tekstit | `content/ui.ts` |
| Talot ja niiden paikat kuvassa | `content/houses.ts` |
| Kuvat | `public/bilder` |
| Värit ja fontit | `app/globals.css` |

Tekstin perässä oleva `§` näkyy sivulla muodossa "(exempel)" tai "(example)". Poista merkki, kun oikea tieto on saatu.
Kaikki merkinnät ja keltainen demorivi piilotetaan kerralla: `SHOW_EXAMPLES = false` tiedostossa `lib/site.ts`.

## Ennen julkaisua

1. Asiakkaan oikeat tekstit, puhelinnumerot, sähköposti, hallitus ja PDF-dokumentit. Nykyiset numerot (08-465 004 xx) ovat Ruotsin virallisia keksittyjä numeroita.
2. Asiakas tarkistaa taloyhtiön tiedot (150 asuntoa, 1993, org.nr 716420-4740). Ne ovat julkisista lähteistä.
3. Vercelin ympäristömuuttujat: `NEXT_PUBLIC_SITE_URL=https://domain.se` ja `NEXT_PUBLIC_LIVE=1`. Ilman jälkimmäistä sivu on piilossa hakukoneilta.

## Laajennus

- **Hallintapaneeli (Payload):** kaikki ilmoitukset haetaan tiedoston `lib/cms.ts` kautta. Vaihda sen funktiot hakemaan Payloadista, komponentteihin ei tarvitse koskea.
- **Asukasportaali:** oma reitti, esim. `app/[lang]/mina-sidor`. Valittu talo tallentuu nyt vain selaimeen (`components/useHouse.ts`), myöhemmin se tulee kirjautuneen asukkaan tiedoista.

## Fontit

Bitter ja Source Sans 3, SIL Open Font License. Kuvat on tehty tätä sivua varten.
