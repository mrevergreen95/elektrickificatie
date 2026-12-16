# Project memory

## Product intent & audience

- Bedrijfswebsite voor **ElektRickificatie** (elektrickificatie.nl), elektriciensbedrijf in **Maasbommel** (hoofdvestiging), werkgebied Gelderland/Nijmegen-regio. Site-taal: Nederlands; doel is leads via aanvraagformulier, bellen en WhatsApp + lokale SEO en 24/7 spoedservice.
- Verplaatst/refactored van eerdere ABC Loodgieter-plumberproject naar volledig ElektRickificatie-platform: 23 diensten in 10 categorieën, 6 flagship-specialisaties, 14 omliggende plaatsen, 3 blogartikelen.
- Vaste vaste pagina's: `/over-ons`, `/contact`, `/blog`, `/review`, `/privacy`, `/algemene-voorwaarden`, `/bedankt`.
- Contact: telefoon `0487 234 000`, e-mail `info@elektrickificatie.nl`, adres Meester van de Venstraat 22, 6627 AG Maasbommel. Review-pagina op `/review`.

## Brand personality & voice

- Vakmanschap, betrouwbaarheid, 24/7 bereikbaarheid; zakelijk maar benaderbaar, Nederlands.
- "Elektricien Maasbommel" als lokale zoekwoord-accent in hero-kop.
- Typografisch merklogo + favicon (geen logo aangeleverd).

## Visual design & UX direction

- Hero met langzaam inzoomende vakwerkfoto; meerstaps aanvraagformulier in de hero (desktop rechts, mobiel onder tekst).
- Vaste mobiele actiebalk (Bellen + Offerte) na hero-scroll; zwevende contactbel op desktop; donkere USP-strip over de hero.
- Specialisatiekaarten, bento-dienstenraster (inklapbare categorieën), galerij-carrousel, blogoverzicht.
- Werkgebied-sectie: interactieve Leaflet-kaart (OpenStreetMap/CartoDB-tiles, geen API-keys of accounts), merkspeld op hoofdvestiging + spelden op 14 omliggende kernen; plaatskaarten met aanrijtijd-badges; klik op speld opent plaatspagina. **Geen postcode-invoerveld of formulier bij de kaart** (expliciet verwijderd). Kaart lazy-load bij scroll.
- WhatsApp-interceptor: WhatsApp-knoppen leggen eerst naam + 06-nummer vast als lead; na formulierverzending één-tik WhatsApp-bevestiging.
- Dienstpagina's: sticky aanvraagformulier (desktop), formulier in content (mobiel), inhoudsopgave, FAQ-accordion.
- Plaatspagina's met hyperlokale content, buurten, aankomsttijd, ingebedde kaart.

## Decisions, constraints & rationale

- Stack: **Astro v5 + Tailwind v4**, volledig statisch, geen database; gebruiker vroeg webdash-template-v17. UI via Lucide-iconen; `@/`-alias per .bolt/prompt (niet herhaald).
- Leads via bestaande Webdash webhook-router naar portal + notificaties; formulier comprimeert foto's in de browser, met offline-herstel en foutafhandeling.
- SEO: unieke pagina per dienst en plaats; kruisverwijzingen diensten ↔ plaatsen ↔ blog; structured data (LocalBusiness, BreadcrumbList, FAQPage); dynamische sitemap, robots.txt, canonicals, sociale deel-tags, LCP-preload hero.
- Blog-engine met automatisch bijwerkend overzicht/sitemap; 3-4 seed-artikelen.
- Build van alle 49 pagina's geslaagd; kaartversie geïmplementeerd zonder externe API's behalve openbare kaarttiles.

## Open questions & assumptions

- Merkkleurrichting nog niet gekozen (bijv. donkerblauw + oranje vs. klassiek blauw).
- Openingstijden onbekend; assumptie "24/7 bereikbaar" tot gebruiker iets anders meldt.
- Google-review-URL en Telegram-ID ontbreken; velden blijven leeg tot aangeleverd.
- Aanrijtijden op kaart zijn zone-aannames; wachten op correcte tijden van monteurs per plaats.