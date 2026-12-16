# Project memory

## Product intent & audience

- Bedrijfswebsite voor **ElektRickificatie** (elektrickificatie.nl), elektriciensbedrijf in **Maasbommel** (hoofdvestiging), werkgebied Gelderland/Nijmegen-regio. Site-taal: Nederlands; doel is leads via aanvraagformulier, bellen en WhatsApp + lokale SEO en 24/7 spoedservice.
- Vaste pagina's: `/over-ons`, `/contact`, `/blog`, `/review`, `/privacy`, `/algemene-voorwaarden`, `/bedankt`.
- Contact: telefoon `0487 234 000`, e-mail `info@elektrickificatie.nl`, adres Meester van de Venstraat 22, 6627 AG Maasbommel.

## Brand personality & voice

- Vakmanschap, betrouwbaarheid, 24/7 bereikbaarheid; zakelijk maar benaderbaar, Nederlands.
- "Elektricien Maasbommel" als lokale zoekwoord-accent in hero-kop.
- **Officieel logo aangeleverd en overal in gebruik**: breed formaat (1713×357), toegepast in header, footer, reviewpagina en als favicon (met vaste, proportionele afmetingen). Oude logo wordt nergens meer geladen.

## Visual design & UX direction

- Hero met langzaam inzoomende vakwerkfoto; meerstaps aanvraagformulier in de hero (desktop rechts, mobiel onder tekst).
- Vaste mobiele actiebalk (Bellen + Offerte) na hero-scroll; zwevende contactbel op desktop; donkere USP-strip over de hero.
- Werkgebied-sectie: interactieve Leaflet-kaart (OpenStreetMap/CartoDB-tiles, geen API-keys), merkspeld + spelden op 14 omliggende kernen; plaatskaarten met aanrijtijd-badges; klik op speld opent plaatspagina. **Geen postcode-invoerveld of formulier bij de kaart.** Kaart lazy-load.
- WhatsApp-interceptor: WhatsApp-knoppen leggen eerst naam + 06-nummer vast als lead; na formulierverzending één-tik WhatsApp-bevestiging.
- Dienstpagina's: sticky aanvraagformulier (desktop), formulier in content (mobiel), inhoudsopgave, FAQ-accordion.
- LeadForm stap 1: alle diensten gegroepeerd per categorie in scrollbare lijst (58 diensten); per-categorie vervolgvragen ingesteld.
- **Footer (donkerblauwe achtergrond)**: iconen, categorie-iconen, teller-badge en accentlinks in helder limoen (#a9d92e) voor leesbaarheid; pijltjes bij uitklapbare categorieën in licht grijs; logo in wit kader en witte/grijze teksten ongewijzigd. Principe: geen navy op navy — iconen/links op donkere vlakken krijgen een heldere accentkleur.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; UI via Lucide-iconen; `@/`-alias per .bolt/prompt (niet herhaald).
- **58 diensten in 10 categorieën**, elk met unieke contentpagina. Zakelijke BESS opgegaan in `thuisbatterij-installeren`.
- **Kleurovergang naar donkerblauw als hoofdkleur** (met limoen als accentkleur) — richting afkomstig van het logo. Footer-iconen contrastfix doorgevoerd na deze overgang.
- Leads via bestaande Webdash webhook-router naar portal + notificaties; formulier comprimeert foto's in de browser, met offline-herstel en foutafhandeling.
- SEO: unieke pagina per dienst en plaats; kruisverwijzingen; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap, robots.txt, canonicals, redirects gesynchroniseerd in drie bestanden.
- **Kwaliteitscontroles per build**: 87 pagina's, 0 titel/meta-overtredingen (SERP-budgetten), redirect-doelen gevalideerd, tekstoverlap tussen dienstpagina's gemeten met **woord**-4-grammen (grens 20%, actueel max ~3,4%). Meetmethode vastgelegd als woord-gebaseerd.

## Open questions & assumptions

- Openingstijden onbekend; assumptie "24/7 bereikbaar" tot gebruiker iets anders meldt.
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames; wachten op correcte tijden van monteurs per plaats.
- SEO-afbeelding (og-image) nog niet op het nieuwe logo of merkbeeld gezet; te controleren.