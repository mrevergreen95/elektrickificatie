export const company = {
  name: 'ElektRickificatie',
  clientId: 'elektrickificatie',
  domain: 'https://elektrickificatie.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '0487 234 000',
  phoneLink: 'tel:0487234000',
  whatsapp: 'https://wa.me/31611465338',
  email: 'info@elektrickificatie.nl',
  leadEmail: 'info@elektrickificatie.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://elektrickificatie.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Meester van de Venstraat 22',
  postalCode: '6627 AG',
  city: 'Maasbommel',
  region: 'Gelderland',
  geo: { lat: 51.8208, lng: 5.5347 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '24/7 bereikbaar & spoedservice' },
    { day: 'Dinsdag', hours: '24/7 bereikbaar & spoedservice' },
    { day: 'Woensdag', hours: '24/7 bereikbaar & spoedservice' },
    { day: 'Donderdag', hours: '24/7 bereikbaar & spoedservice' },
    { day: 'Vrijdag', hours: '24/7 bereikbaar & spoedservice' },
    { day: 'Zaterdag', hours: '24/7 bereikbaar & spoedservice' },
    { day: 'Zondag', hours: '24/7 bereikbaar & spoedservice' },
  ],
  defaultKeywords:
    'elektricien Maasbommel, elektricien West Maas en Waal, groepenkast vervangen Maasbommel, laadpaal installeren Gelderland, zonnepanelen Nijmegen, spoed elektricien 24/7',
};

export const videoAdvies = [
  { slug: 'meterkast', label: 'Meterkast vervangen', subtext: 'Veilig & klaar voor de toekomst', video: 'https://example284.com/wp-content/uploads/2026/12/Meterkast-short.mp4' },
  { slug: 'zonnepanelen', label: 'Zonnepanelen plaatsen', subtext: 'Maximaal rendement richting 2027', video: 'https://example284.com/wp-content/uploads/2026/12/Zonnepanelen-short.mp4' },
  { slug: 'thuisbatterij', label: 'Thuisbatterij installeren', subtext: 'Eigen zonnestroom bewaren', video: 'https://example284.com/wp-content/uploads/2026/12/Batterij-Short.mp4' },
  { slug: 'laadpaal', label: 'Laadpaal thuis', subtext: 'Van 3,7 tot 22 kW compleet', video: 'https://example284.com/wp-content/uploads/2026/12/laadpaal-short.mp4' },
];

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'groepenkasten-meterkasten', name: 'Groepenkasten & Meterkasten', icon: 'bolt' },
  { slug: 'elektra-renovatie-nieuwbouw', name: 'Elektra, Renovatie & Nieuwbouw', icon: 'home' },
  { slug: 'storingen-service-onderhoud', name: '24/7 Storingen, Service & Onderhoud', icon: 'alert' },
  { slug: 'zonnepanelen-zonne-energie', name: 'Zonnepanelen & Zonne-energie', icon: 'sun' },
  { slug: 'thuisbatterijen-energieopslag', name: 'Thuisbatterijen & Energieopslag (BESS)', icon: 'battery' },
  { slug: 'laadpalen-laadinfrastructuur', name: 'Laadpalen & Laadinfrastructuur', icon: 'plug' },
  { slug: 'energiemanagement-verduurzaming', name: 'Energiemanagement & Verduurzaming', icon: 'gauge' },
  { slug: 'verlichting-domotica-beveiliging', name: 'Verlichting, Domotica & Beveiliging', icon: 'lightbulb' },
  { slug: 'industriele-zakelijke-elektra', name: 'Industriële & Zakelijke Elektrotechniek (B2B)', icon: 'factory' },
  { slug: 'inspecties-metingen-veiligheid', name: 'Inspecties, Metingen & Veiligheid', icon: 'shield' },
];

export const services: Service[] = [
  // Groepenkasten & Meterkasten
  { slug: 'groepenkast-meterkast-vervangen', name: 'Groepenkasten & meterkasten vervangen of moderniseren', icon: 'bolt', category: 'groepenkasten-meterkasten', shortDesc: 'Compleet vernieuwen volgens NEN 1010 met hoofdschakelaar, aardlekautomaten en overspanningsbeveiliging.' },
  { slug: 'extra-groep-perilex-krachtstroom', name: 'Extra groepen, Perilex & krachtstroom aanleggen', icon: 'plug', category: 'groepenkasten-meterkasten', shortDesc: 'Aparte groepen en Perilex-aansluitingen voor inductiekookplaat, airco, oven en warmtepomp.' },
  { slug: '1-fase-naar-3-fase-ombouwen', name: '1-fase naar 3-fase aansluiting ombouwen', icon: 'gauge', category: 'groepenkasten-meterkasten', shortDesc: 'Meterkast vakkundig verzwaren naar 3-fase voor zware verbruikers, laadpaal en verduurzaming.' },
  // Elektra, Renovatie & Nieuwbouw
  { slug: 'elektra-renovatie-nieuwbouw', name: 'Complete elektra bij nieuwbouw, renovatie & verbouwing', icon: 'home', category: 'elektra-renovatie-nieuwbouw', shortDesc: 'Volledige elektrotechnische aanleg voor woningen, keukens, badkamers en aanbouwen.' },
  { slug: 'stopcontacten-schakelaars-bedrading', name: 'Stopcontacten, schakelaars & bedrading aanleggen', icon: 'wrench', category: 'elektra-renovatie-nieuwbouw', shortDesc: 'Nieuwe wandcontactdozen, schakelmateriaal, leidingwerk en veilige vervanging van verouderde bedrading.' },
  // 24/7 Storingen, Service & Onderhoud
  { slug: 'spoed-storingsdienst-24-7', name: '24/7 spoedservice bij stroomstoring & kortsluiting', icon: 'alert', category: 'storingen-service-onderhoud', shortDesc: 'Dag en nacht directe hulp bij stroomuitval, kortsluiting, aardlekstoringen en overbelasting.' },
  { slug: 'elektrotechnisch-onderhoud-diagnose', name: 'Technische storingsdiagnose, reparatie & onderhoud', icon: 'wrench', category: 'storingen-service-onderhoud', shortDesc: 'Isolatiestoringen gericht doormeten, vakkundig herstellen en preventief installatie-onderhoud.' },
  // Zonnepanelen & Zonne-energie
  { slug: 'zonnepanelen-installeren', name: 'Zonnepanelen leveren, plaatsen & uitbreiden', icon: 'sun', category: 'zonnepanelen-zonne-energie', shortDesc: 'Maatwerk PV-systemen voor schuin en plat dak inclusief omvormer, monitoring en meterkastaansluiting.' },
  { slug: 'zonnepanelen-zakelijk-b2b', name: 'Zakelijke zonnepanelen (B2B), omvormers & PV-service', icon: 'sun', category: 'zonnepanelen-zonne-energie', shortDesc: 'Grootschalige B2B zonnedaken, omvormervervanging, monitoringconfiguratie en PV-storingsdienst.' },
  // Thuisbatterijen & Energieopslag (BESS)
  { slug: 'thuisbatterij-installeren', name: 'Thuisbatterij leveren, installeren & koppelen', icon: 'battery', category: 'thuisbatterijen-energieopslag', shortDesc: 'Slimme thuisopslag gekoppeld aan zonnepanelen, laadpaal en dynamische energietarieven.' },
  { slug: 'zakelijke-energieopslag-bess-noodstroom', name: 'Zakelijke batterijopslag (BESS), peak shaving & noodstroom', icon: 'battery', category: 'thuisbatterijen-energieopslag', shortDesc: 'B2B energieopslag, EMS-vermogensmanagement, peak shaving en betrouwbare back-upvoorzieningen.' },
  // Laadpalen & Laadinfrastructuur
  { slug: 'laadpaal-thuis-installeren', name: 'Laadpaal thuis leveren & installeren', icon: 'plug', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Complete thuislaadpaal van 3,7 tot 22 kW met dynamic load balancing en zonnestroomkoppeling.' },
  { slug: 'zakelijke-laadinfrastructuur-snelladers', name: 'Zakelijke laadinfrastructuur & AC/DC-snellaadstations', icon: 'plug', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Laadpleinen voor bedrijven, AC- en DC-snelladers, slim laadbeheer en storingsonderhoud.' },
  // Energiemanagement & Verduurzaming
  { slug: 'energiemanagement-ems-dynamische-tarieven', name: 'Energiemanagement (EMS) & slimme energiemeters', icon: 'gauge', category: 'energiemanagement-verduurzaming', shortDesc: 'Eigen zonne-verbruik maximaliseren en slim aansturen op dynamische uurtarieven.' },
  { slug: 'installatie-voorbereiden-warmtepomp', name: 'Installatie voorbereiden op warmtepomp & netcongestie', icon: 'flame', category: 'energiemanagement-verduurzaming', shortDesc: 'Aansluitcapaciteit optimaliseren, warmtepomp-voedingen aanleggen en slimme oplossingen bij netcongestie.' },
  // Verlichting, Domotica & Beveiliging
  { slug: 'binnen-buitenverlichting-led', name: 'Binnen- & buitenverlichting, LED-spots & tuinverlichting', icon: 'lightbulb', category: 'verlichting-domotica-beveiliging', shortDesc: 'Sfeervolle LED-inbouwspots, gevel- en tuinverlichting en waterdichte buitenstopcontacten.' },
  { slug: 'smart-home-domotica-home-assistant', name: 'Smart home, domotica & Home Assistant-integraties', icon: 'cpu', category: 'verlichting-domotica-beveiliging', shortDesc: 'Slimme schakelingen, geautomatiseerde scènes en lokale Home Assistant-koppelingen op maat.' },
  { slug: 'beveiliging-camera-utp-rookmelders', name: "Camerabeveiliging, intercom, UTP-netwerk & rookmelders", icon: 'camera', category: 'verlichting-domotica-beveiliging', shortDesc: "PoE-camera's, slimme deurbellen, bedrade rook-/CO-melders en stabiele UTP-databekabeling." },
  // Industriële & Zakelijke Elektrotechniek (B2B)
  { slug: 'montage-bedrijfshal-industriele-elektra', name: 'Elektrotechniek bedrijfshallen & industriële installaties', icon: 'factory', category: 'industriele-zakelijke-elektra', shortDesc: 'Complete AC/DC-installaties, lichtlijnen, verdeelinrichtingen en inbedrijfstelling voor bedrijfspanden.' },
  { slug: 'besturingskasten-plc-techniek', name: 'Besturingskasten, PLC-techniek & industriële bussystemen', icon: 'cpu', category: 'industriele-zakelijke-elektra', shortDesc: 'Ontwerp, aanpassing, PLC-automatisering, bussystemen en industriële storingsdiagnose.' },
  { slug: 'freelance-elektricien-projectondersteuning', name: 'Freelance elektricien inhuur & B2B projectondersteuning', icon: 'user', category: 'industriele-zakelijke-elektra', shortDesc: 'Flexibele zakelijke inzet voor industriële projecten, DC-techniek, BESS, PV en laadinfrastructuur.' },
  // Inspecties, Metingen & Veiligheid
  { slug: 'scope-10-nen-1010-nen-3140-inspecties', name: 'Scope 10, NEN 1010 & NEN 3140 inspecties en herstel', icon: 'shield', category: 'inspecties-metingen-veiligheid', shortDesc: 'Opleverings- en veiligheidskeuringen, afgekeurde Scope 10-punten vakkundig oplossen en meetrapportages.' },
  { slug: 'aardpen-slaan-elektrotechnische-metingen', name: 'Aardpennen slaan, aardingsvoorzieningen & netkwaliteit', icon: 'bolt', category: 'inspecties-metingen-veiligheid', shortDesc: 'Aardverspreidings-, isolatie- en circuitimpedantiemetingen, aardlekschakelaartesten en vermogensanalyse.' },
];

export const specializations = [
  {
    slug: 'groepenkast-meterkast-vervangen',
    name: 'Groepenkasten & Meterkasten',
    image: '/spec-meterkast.webp',
    imageAlt: 'Moderne 3-fase groepenkast met overzichtelijk gelabelde aardlekautomaten en hoofdschakelaar',
    desc: 'Vervangen, uitbreiden en verzwaren naar 3-fase volgens NEN 1010. Direct klaar voor inductie, warmtepomp, laadpaal en zonnepanelen.',
  },
  {
    slug: 'spoed-storingsdienst-24-7',
    name: '24/7 Storingen & Spoedservice',
    image: '/spec-storingen.webp',
    imageAlt: 'Professioneel digitaal NEN-meetinstrument bij het doormeten van een elektrische verdeelkast',
    desc: 'Dag en nacht bereikbaar bij plotselinge stroomstoring, kortsluiting of uitslaande aardlekschakelaars in Maas en Waal, Nijmegen en Arnhem.',
  },
  {
    slug: 'laadpaal-thuis-installeren',
    name: 'Laadpalen & Laadinfrastructuur',
    image: '/spec-laadpalen.webp',
    imageAlt: 'Strak gemonteerde moderne laadpaal aan een woninggevel met laadkabel en opritverlichting',
    desc: 'Particuliere laadpalen en zakelijke laadpleinen van 3,7 kW tot AC/DC-snelladers met dynamic load balancing en zonnestroomkoppeling.',
  },
  {
    slug: 'thuisbatterij-installeren',
    name: 'Zonnepanelen & Thuisbatterijen (BESS)',
    image: '/spec-thuisbatterij.webp',
    imageAlt: 'Moderne modulaire thuisbatterij met hybride omvormer en nette bekabeling in een technische ruimte',
    desc: 'Maximaal rendement uit eigen zonnestroom richting 2027 met slimme thuisbatterijen, zakelijke BESS-opslag en EMS-aansturing.',
  },
  {
    slug: 'elektra-renovatie-nieuwbouw',
    name: 'Elektra, Renovatie & Nieuwbouw',
    image: '/spec-renovatie.webp',
    imageAlt: 'Strak ingefreesde elektraleidingen, inbouwdozen en modern schakelmateriaal in een gerenoveerde woning',
    desc: 'Complete elektrotechnische installaties voor verbouwingen, keukens, badkamers, nieuwbouwwoningen en slimme domotica.',
  },
  {
    slug: 'scope-10-nen-1010-nen-3140-inspecties',
    name: 'Scope 10, NEN 1010 & NEN 3140',
    image: '/spec-inspecties.webp',
    imageAlt: 'Thermografische en elektrotechnische meetopstelling bij een zakelijke hoofdverdeelkast',
    desc: 'Gecertificeerde veiligheidsmetingen, aardpennen slaan, netkwaliteitsanalyses en snel herstel van Scope 10-afkeurpunten.',
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  arrivalTime: string;
  neighborhoods: string[];
}

export const locations: Location[] = [
  { slug: 'druten', name: 'Druten', lat: 51.8883, lng: 5.6067, arrivalTime: '± 15 min', neighborhoods: ['Druten-Centrum', 'Afferden', 'Puiflijk', 'Horssen', 'Deest'] },
  { slug: 'beneden-leeuwen', name: 'Beneden-Leeuwen', lat: 51.8814, lng: 5.5169, arrivalTime: '± 15 min', neighborhoods: ['Beneden-Leeuwen', 'Boven-Leeuwen', 'Wamel', 'Dreumel', 'Alphen'] },
  { slug: 'deest', name: 'Deest', lat: 51.8878, lng: 5.6653, arrivalTime: '± 15 min', neighborhoods: ['Deest-Kern', 'Vriezeweg', 'Munnikhofsestraat', 'Waalbandijk'] },
  { slug: 'tiel', name: 'Tiel', lat: 51.8867, lng: 5.4272, arrivalTime: '± 20 min', neighborhoods: ['Tiel-Centrum', 'Passewaaij', 'Drumpt', 'Kellen', 'Medel'] },
  { slug: 'oss', name: 'Oss', lat: 51.765, lng: 5.5183, arrivalTime: '± 20 min', neighborhoods: ['Oss-Centrum', 'Ruwaard', 'Ussen', 'Mettegeupel', 'Berghem', 'Lith'] },
  { slug: 'wijchen', name: 'Wijchen', lat: 51.8075, lng: 5.7214, arrivalTime: '± 25 min', neighborhoods: ['Wijchen-Centrum', 'Huurlingsedam', 'Wijchen-Zuid', 'Kerkeveld', 'Alverna', 'Bijsterhuizen'] },
  { slug: 'beuningen', name: 'Beuningen', lat: 51.8608, lng: 5.7675, arrivalTime: '± 25 min', neighborhoods: ['Beuningen-Kern', 'Ewijk', 'Weurt', 'Winssen', 'Schoenaker'] },
  { slug: 'nijmegen', name: 'Nijmegen', lat: 51.8426, lng: 5.8546, arrivalTime: '± 30 min', neighborhoods: ['Nijmegen-Centrum', 'Lent', 'Waalsprong', 'Lindenholt', 'Dukenburg', 'Nijmegen-Oost'] },
  { slug: 'elst', name: 'Elst', lat: 51.9189, lng: 5.8397, arrivalTime: '30 – 45 min', neighborhoods: ['Elst-Centrum', 'Westeraam', 'De Pas', 'Aam', 'Oosterhout'] },
  { slug: 'bemmel', name: 'Bemmel', lat: 51.8922, lng: 5.8967, arrivalTime: '30 – 45 min', neighborhoods: ['Bemmel-Kern', 'Essenpas', 'Klein Rome', 'Ressen', 'Huissen'] },
  { slug: 'groesbeek', name: 'Groesbeek', lat: 51.7772, lng: 5.9325, arrivalTime: '30 – 45 min', neighborhoods: ['Groesbeek-Centrum', 'Stekkenberg', 'De Drul', 'Breedeweg', 'Berg en Dal'] },
  { slug: 'arnhem', name: 'Arnhem', lat: 51.9851, lng: 5.8987, arrivalTime: '30 – 45 min', neighborhoods: ['Schuytgraaf', 'Elderveld', 'Rijkerswoerd', 'Arnhem-Centrum', 'Velperbroek', 'Presikhaaf'] },
  { slug: 'veenendaal', name: 'Veenendaal', lat: 52.0286, lng: 5.5586, arrivalTime: '30 – 45 min', neighborhoods: ['Veenendaal-Centrum', 'Veenendaal-Oost', 'Dragonder', 'Petenbos', 'De Faktorij'] },
  { slug: 'ede', name: 'Ede', lat: 52.0402, lng: 5.6649, arrivalTime: '30 – 45 min', neighborhoods: ['Ede-Centrum', 'Kernhem', 'Veldhuizen', 'Rietkampen', 'Bennekom', 'Frankeneng'] },
];

export const galleryImages = [
  { src: '/gallery-1.webp', alt: 'Nieuw aangelegde 3-fase groepenkast met gelabelde aardlekautomaten, hoofdschakelaar en overspanningsbeveiliging', width: 800, height: 450 },
  { src: '/gallery-2.webp', alt: 'Strak gemonteerde 11 kW thuislaadpaal aan een moderne bakstenen oprit met nette leidinginvoer', width: 800, height: 450 },
  { src: '/gallery-3.webp', alt: 'Volledig zwart zonnepanelenarray netjes gemonteerd op hellende dakrails met geconcealeerde leidinginvoer', width: 800, height: 450 },
  { src: '/gallery-4.webp', alt: 'Modulaire lithium thuisbatterij gekoppeld aan een hybride omvormer en EMS-meter in een technische ruimte', width: 800, height: 450 },
  { src: '/gallery-5.webp', alt: 'Industriële PLC-besturingskast met strak gerande DIN-railklemmen en kabelgoten in een bedrijfshal', width: 800, height: 450 },
  { src: '/gallery-6.webp', alt: 'Architecturale LED-inbouwspots en warme tuinpadverlichting in de schemering', width: 800, height: 450 },
];

export const usps = [
  { icon: 'shield', title: 'NEN 1010 & NEN 3140 Erkend', subtext: 'Veilige montage, keuringen en oplevering volgens de geldende normen.' },
  { icon: 'clock', title: '24/7 Storingsdienst', subtext: 'Dag en nacht direct bereikbaar bij stroomuitval of kortsluiting.' },
  { icon: 'battery', title: 'Duurzame Energiespecialist', subtext: 'Zonnepanelen, thuisbatterijen (BESS), EMS en slimme laadpalen uit één hand.' },
  { icon: 'clipboard', title: 'Heldere Offerte Vooraf', subtext: 'Persoonlijk advies van Rick en transparante maatwerkafspraken.' },
];

export const reviews = [
  { author: 'Timo Bosch', rating: 5, date: 'augustus 2025', text: 'Persoonlijke benadering en hele goede service! Zelfs vanaf zijn vakantieadres mij op afstand geholpen en geadviseerd. Echt super!' },
  { author: 'Laura van Mook', rating: 5, date: 'augustus 2025', text: 'Meer dan tevreden over de verrichte werkzaamheden, het contact en de uitstekende service!!' },
  { author: 'Mari de Greef', rating: 5, date: 'juli 2025', text: 'Rick werkt vakkundig, netjes en snel. Hij kon ons snel helpen met een laadstation en was een fijn persoon om zaken mee te regelen.' },
  { author: 'Twan', rating: 5, date: 'maart 2025', text: 'Zonnepanelen laten plaatsen en groepenkast laten vervangen door Rick, goed contact en werkzaamheden netjes volgens afspraak afgeleverd.' },
  { author: 'Mitch Huguenin', rating: 5, date: 'maart 2025', text: "Wij hebben Rick ingeschakeld voor een slimme thermostaat. Kwam stipt op tijd, had alles bij zich en had binnen korte tijd alles vakkundig werkend. 's Avonds zelfs nog een berichtje of alles goed werkte. Aanbevolen!" },
];
