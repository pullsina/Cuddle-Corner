# Cuddly Corner

## Kort beskrivning

Cuddle Corner är en responsiv e-handelsapplikation för mjuka plushies med birthday-tema.  
Användaren kan:

- besöka startsidan och se kampanjer och utvalda produkter
- bläddra bland produkter och filtrera på kategori eller sökning
- öppna en produkts detaljsida
- lägga produkter i varukorgen
- genomföra checkout
- se en bekräftelsesida efter beställning

Projektet är byggt med React i frontend och `json-server` som mock-backend.

## Teknik som används

- React
- React Router
- Vite
- json-server
- localStorage för varukorg, checkout-utkast och senaste order

## Innan du startar projektet

Du behöver ha installerat:

- Node.js
- npm

Projektet körs i två delar:

1. frontend i mappen `client`
2. backend i mappen `server`

## Så startar du frontend

Öppna en terminal i projektets rotmapp och kör:

```bash
cd client
npm install
npm run dev
```

När frontend startar visas en lokal adress i terminalen, vanligtvis:

```txt
http://localhost:5173
```

## Så startar du backend

Öppna en ny terminal i projektets rotmapp och kör:

```bash
cd server
npm install
npm run dev
```

Backend körs med `json-server` och startar vanligtvis på:

```txt
http://localhost:3001
```

Produkter hämtas från:

```txt
http://localhost:3001/products
```

Ordrar sparas till:

```txt
http://localhost:3001/orders
```

## Viktigt för att projektet ska fungera

Frontend och backend måste vara igång samtidigt.

Använd alltså:

- en terminal för `client`
- en terminal för `server`

## Standardanvändare / testkonto

Det finns inget inloggningssystem i den här versionen av projektet.

Det betyder att:

- inget testkonto behövs
- inga inloggningsuppgifter krävs
- `My Account` är en placeholder-sida för att visa hur en riktig e-handelsapp skulle kunna byggas vidare senare

Om du vill testa checkout-flödet kan du fylla i egna testuppgifter direkt i formuläret.

Exempel:

- Namn: `Test User`
- Email: `test@example.com`
- Telefon: `0701234567`
- Betalningsmetod: `Card` eller `Swish`

## Projektets mappstruktur

Här är en förenklad översikt över projektet:

```txt
cuddle-corner/
│
├── client/                  # Frontend byggd med React + Vite
│   ├── public/              # Statiska filer som bilder och logo
│   └── src/
│       ├── assets/          # Ikoner och importerade resurser
│       ├── components/      # Återanvändbara UI-komponenter
│       ├── context/         # Global state, - CartContext
│       ├── pages/           # Sidkomponenter
│       ├── utils/           # Hjälpfunktioner, - pricing och storage
│       ├── App.jsx          # Appens huvudstruktur och routes
│       └── main.jsx         # Appens startpunkt
│
├── server/                  # Mock-backend
│   ├── db.json              # Produktdata och ordrar
│   └── package.json         # Backend-scripts och beroenden
│
├── docs/                    # Dokumentation - figma-länk
└── README.md                # Projektbeskrivning och startinstruktioner
```

## Kort förklaring av viktiga mappar i frontend

### `components`

Innehåller återanvändbara komponenter som till exempel:

- `Header`
- `Footer`
- `HeroSection`
- `ProductCard`
- `CategorySection`

### `pages`

Innehåller appens olika sidor:

- `Home`
- `Products`
- `ProductDetail`
- `Cart`
- `Checkout`
- `Confirmation`

### `context`

Innehåller global state.

I det här projektet används:

- `CartContext` för varukorgens innehåll, antal produkter och totalsummor

### `utils`

Innehåller små hjälpfunktioner som används på flera ställen.

Exempel:

- `pricing.js` för rabatt- och prislogik
- `storage.js` för localStorage

## Hur användarflödet fungerar

Ett vanligt testflöde i appen är:

1. Gå till startsidan
2. Klicka vidare till produkter
3. Filtrera eller sök efter en plushie
4. Öppna produktdetaljer
5. Lägg till i varukorg
6. Gå till checkout
7. Fyll i formuläret och genomför ordern
8. Se bekräftelsesidan

## Om API-anrop i projektet

Projektet använder en lokal mock-backend via `json-server`.

Exempel på API-anrop:

- `GET /products` för att hämta alla produkter
- `GET /products/:id` för att hämta en specifik produkt
- `POST /orders` för att spara en beställning

Filtrering sker i frontend efter att produktdatan har hämtats.

## localStorage i projektet

Projektet använder `localStorage` för att förbättra användarupplevelsen.

Det används för att spara:

- varukorgen
- checkout-formulärets utkast
- senaste ordern

Det gör att viktig information inte försvinner direkt vid refresh.

## .env-fil

Den här versionen av projektet använder ingen `.env`-fil.

Det betyder att:

- inga miljövariabler krävs för att starta appen
- inga API-nycklar eller databasuppgifter behöver fyllas i

## MongoDB Atlas

Det här projektet använder inte MongoDB Atlas.

Istället används:

- `json-server`
- lokal filbaserad data i `server/db.json`

Det behövs alltså ingen Network Access-inställning i Atlas för att köra just det här projektet.

## Felsökning

### Om port 3001 redan används

Om backend inte startar och du får felmeddelandet `EADDRINUSE`, betyder det att port `3001` redan används av en annan process.

Du kan då:

- stänga den gamla processen
- eller starta om terminalen och köra backend igen

### Om produkter inte visas

Kontrollera att:

- backend verkligen körs på `localhost:3001`
- frontend verkligen körs på `localhost:5173`
- båda terminalerna är igång samtidigt

## Förslag på hur projektet testas

1. Starta backend
2. Starta frontend
3. Öppna startsidan
4. Kontrollera att produkter hämtas korrekt
5. Lägg till produkter i varukorgen
6. Testa checkout
7. Kontrollera att ordern sparas i `db.json`
