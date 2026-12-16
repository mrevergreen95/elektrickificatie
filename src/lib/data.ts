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
  // Groepenkasten & Meterkasten (6)
  { slug: 'groepenkast-meterkast-vervangen', name: 'Groepenkasten & meterkasten vervangen of moderniseren', icon: 'bolt', category: 'groepenkasten-meterkasten', shortDesc: 'Compleet vernieuwen volgens NEN 1010 met hoofdschakelaar, aardlekautomaten en overspanningsbeveiliging.' },
  { slug: 'extra-groepen-aanleggen', name: 'Extra groepen aanleggen', icon: 'bolt', category: 'groepenkasten-meterkasten', shortDesc: 'Extra groepen voor inductie, airco, warmtepomp of werkplaats, netjes aangesloten op uw meterkast.' },
  { slug: '1-fase-naar-3-fase-ombouwen', name: '1-fase naar 3-fase aansluiting ombouwen', icon: 'gauge', category: 'groepenkasten-meterkasten', shortDesc: 'Meterkast vakkundig verzwaren naar 3-fase voor zware verbruikers, laadpaal en verduurzaming.' },
  { slug: 'hoofdschakelaar-aardlek-installatieautomaten', name: 'Hoofdschakelaar, aardlek- en installatieautomaten plaatsen', icon: 'bolt', category: 'groepenkasten-meterkasten', shortDesc: 'Moderne beveiliging: hoofdschakelaar, aardlekschakelaars en installatieautomaten vakkundig vervangen.' },
  { slug: 'overspanningsbeveiliging-installeren', name: 'Overspanningsbeveiliging installeren', icon: 'shield', category: 'groepenkasten-meterkasten', shortDesc: 'Bescherm uw elektronica tegen blikseminslag en netschommelingen met type 1+2 overspanningsbeveiliging.' },
  { slug: 'perilex-krachtstroom-aanleggen', name: 'Perilex- en krachtstroomaansluitingen aanleggen', icon: 'plug', category: 'groepenkasten-meterkasten', shortDesc: 'Perilex en krachtstroom voor inductiekookplaat, oven, sauna, laadbox of zware machines.' },
  // Elektra, Renovatie & Nieuwbouw (4)
  { slug: 'elektra-renovatie-nieuwbouw', name: 'Complete elektra bij nieuwbouw, renovatie & verbouwing', icon: 'home', category: 'elektra-renovatie-nieuwbouw', shortDesc: 'Volledige elektrotechnische aanleg voor woningen, keukens, badkamers en aanbouwen.' },
  { slug: 'stopcontacten-schakelaars-plaatsen', name: 'Stopcontacten en lichtschakelaars plaatsen & verplaatsen', icon: 'wrench', category: 'elektra-renovatie-nieuwbouw', shortDesc: 'Nieuwe wandcontactdozen en schakelmateriaal op de juiste plek, strak afgewerkt.' },
  { slug: 'bedrading-leidingwerk-vervangen', name: 'Bedrading en leidingwerk aanleggen & vervangen', icon: 'wrench', category: 'elektra-renovatie-nieuwbouw', shortDesc: 'Verouderde bedrading veilig vervangen en nieuw leidingwerk strak aangelegd, ook insumeerwerk.' },
  { slug: 'elektra-keuken-badkamer-aanbouw', name: 'Elektra voor keukens, badkamers & aanbouwen', icon: 'home', category: 'elektra-renovatie-nieuwbouw', shortDesc: 'Vochtige-ruimte-veilige groepen, Perilex en verlichting voor keuken, badkamer en aanbouw.' },
  // 24/7 Storingen, Service & Onderhoud (5)
  { slug: 'spoed-storingsdienst-24-7', name: '24/7 spoedservice bij stroomstoring & kortsluiting', icon: 'alert', category: 'storingen-service-onderhoud', shortDesc: 'Dag en nacht directe hulp bij stroomuitval, kortsluiting en aardlekstoringen.' },
  { slug: 'kortsluiting-isolatie-aardlekstoring-opsporen', name: 'Kortsluiting, isolatie- & aardlekstoringen opsporen', icon: 'alert', category: 'storingen-service-onderhoud', shortDesc: 'Gericht zoeken naar de oorzaak met meetapparatuur — geen gokwerk, wel een oplossing.' },
  { slug: 'overbelasting-installatie-oplossen', name: 'Overbelasting van elektrische installaties oplossen', icon: 'gauge', category: 'storingen-service-onderhoud', shortDesc: 'Afwarmende leidingen, uitslaande groepen en capacitieve belasting vakkundig opgelost.' },
  { slug: 'storingsdiagnose-reparatie', name: 'Technische storingsdiagnose & reparatie', icon: 'wrench', category: 'storingen-service-onderhoud', shortDesc: 'Isolatie-, aansluit- en componentstoringen gemeten, gediagnosticeerd en hersteld.' },
  { slug: 'preventief-correctief-onderhoud', name: 'Preventief & correctief onderhoud installaties', icon: 'shield', category: 'storingen-service-onderhoud', shortDesc: 'Periodieke inspectie en onderhoud zodat uw installatie betrouwbaar blijft presteren.' },
  // Zonnepanelen & Zonne-energie (5)
  { slug: 'zonnepanelen-installeren', name: 'Zonnepanelen leveren & installeren (particulier en zakelijk)', icon: 'sun', category: 'zonnepanelen-zonne-energie', shortDesc: 'Maatwerk PV-systemen voor woningen en bedrijfsdaken, van ontwerp tot oplevering.' },
  { slug: 'pv-installatie-uitbreiden', name: 'Bestaande PV-installatie uitbreiden', icon: 'sun', category: 'zonnepanelen-zonne-energie', shortDesc: 'Meer panelen op uw bestaand systeem: aansluiting, omvormercapaciteit en dakruimte goed geregeld.' },
  { slug: 'omvormer-installeren-vervangen', name: 'Omvormers installeren & vervangen', icon: 'refresh', category: 'zonnepanelen-zonne-energie', shortDesc: 'Nieuwe of hybride omvormer vakkundig geplaatst, ingesteld en afgestemd op uw panelen.' },
  { slug: 'pv-monitoring-configureren', name: 'Monitoring installeren & configureren', icon: 'gauge', category: 'zonnepanelen-zonne-energie', shortDesc: 'Live inzicht in opbrengst en verbruik via monitoringsoftware en slimme meterkoppeling.' },
  { slug: 'pv-onderhoud-storingen-oplossen', name: 'Onderhoud, inspectie & storingen aan PV-installaties', icon: 'wrench', category: 'zonnepanelen-zonne-energie', shortDesc: 'Periodieke inspectie, reiniging en snel herstel van storingen aan uw zonnesysteem.' },
  // Thuisbatterijen & Energieopslag (BESS) (6)
  { slug: 'thuisbatterij-installeren', name: 'Thuisbatterijen & zakelijke batterijopslag (BESS) realiseren', icon: 'battery', category: 'thuisbatterijen-energieopslag', shortDesc: 'Thuisopslag en zakelijke BESS geleverd, geïnstalleerd en gekoppeld aan PV, laadpaal en EMS.' },
  { slug: 'batterijsystemen-configureren-integreren', name: 'Batterijsystemen configureren, in bedrijf stellen & integreren', icon: 'cpu', category: 'thuisbatterijen-energieopslag', shortDesc: 'Koppeling met zonnepanelen, laadpaal en EMS vakkundig ingesteld en getest.' },
  { slug: 'ems-energiemanagementsystemen-installeren', name: 'Energiemanagementsystemen (EMS) installeren', icon: 'gauge', category: 'thuisbatterijen-energieopslag', shortDesc: 'Slim systeem dat uw batterij, laadpaal en verbruikers aanstuurt op kosten en opwek.' },
  { slug: 'noodstroom-backup-voorzieningen', name: 'Noodstroom- en back-upvoorzieningen installeren', icon: 'bolt', category: 'thuisbatterijen-energieopslag', shortDesc: 'Automatische omschakeling en betrouwbare back-upstroom voor woning of bedrijf.' },
  { slug: 'peak-shaving-vermogensmanagement', name: 'Peak shaving & vermogensmanagement', icon: 'gauge', category: 'thuisbatterijen-energieopslag', shortDesc: 'Piekbelasting afvlakken en transportkosten verlagen met slimme batterijaansturing.' },
  { slug: 'batterij-onderhoud-storingsdiagnose', name: 'Onderhoud & storingsdiagnose aan batterijsystemen', icon: 'wrench', category: 'thuisbatterijen-energieopslag', shortDesc: 'Periodiek batterijonderhoud en snelle diagnose bij vermogensverlies of foutmeldingen.' },
  // Laadpalen & Laadinfrastructuur (5)
  { slug: 'laadpaal-thuis-installeren', name: 'Particuliere laadpalen leveren & installeren', icon: 'plug', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Complete thuislaadpaal van 3,7 tot 22 kW met dynamic load balancing en zonnestroomkoppeling.' },
  { slug: 'zakelijke-laadinfrastructuur-realiseren', name: 'Zakelijke laadinfrastructuur realiseren, uitbreiden & optimaliseren', icon: 'plug', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Laadpleinen voor bedrijven en VvE\'s: van ontwerp en netberekening tot beheer en uitbreiding.' },
  { slug: 'ac-dc-snellaadstations-installeren', name: 'AC-, DC- en snellaadstations installeren & in bedrijf stellen', icon: 'gauge', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Snellaadstations van 25 tot 350 kW geplaatst, aangesloten en volledig in bedrijf gesteld.' },
  { slug: 'dynamic-load-balancing-configureren', name: 'Dynamic load balancing configureren', icon: 'cpu', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Slim laden binnen uw aansluitcapaciteit, automatisch afgestemd op uw verbruik en opwek.' },
  { slug: 'laadstation-onderhoud-reparatie', name: 'Onderhoud, storingsdiagnose & reparatie van laadstations', icon: 'wrench', category: 'laadpalen-laadinfrastructuur', shortDesc: 'Snel herstel bij laadfouten, firmware- en laadkaartproblemen bij elk merk laadstation.' },
  // Energiemanagement & Verduurzaming (6)
  { slug: 'energieverbruik-analyseren-optimaliseren', name: 'Energieverbruik analyseren & eigen verbruik optimaliseren', icon: 'gauge', category: 'energiemanagement-verduurzaming', shortDesc: 'Inzicht in uw verbruik met een concrete aanpak om meer eigen zonnestroom te benutten.' },
  { slug: 'slimme-energiemeters-meetapparatuur', name: 'Slimme energiemeters & meetapparatuur installeren', icon: 'bolt', category: 'energiemanagement-verduurzaming', shortDesc: 'Submeters, midmeters en slimme meetsets voor nauwkeurig verbruik per groep of machine.' },
  { slug: 'dynamische-energieaansturing', name: 'Dynamische energieaansturing op basis van dynamische tarieven', icon: 'cpu', category: 'energiemanagement-verduurzaming', shortDesc: 'Automatisch verbruiken wanneer stroom het goedkoopst is, afgestemd op uw prijzen.' },
  { slug: 'installatie-voorbereiden-warmtepomp', name: 'Elektrische installaties voorbereiden op warmtepomp & elektrificatie', icon: 'flame', category: 'energiemanagement-verduurzaming', shortDesc: 'Groepen, bedrading en beveiliging klaargemaakt voor warmtepomp, inductie en elektrische auto.' },
  { slug: 'aansluitcapaciteit-netcongestie', name: 'Aansluitcapaciteit optimaliseren & oplossingen bij netcongestie', icon: 'alert', category: 'energiemanagement-verduurzaming', shortDesc: 'Meer uit uw bestaande aansluiting halen met load balancing, opslag en slimme aansturing.' },
  { slug: 'advies-elektrificatie-verduurzaming', name: 'Advies over elektrificatie & verduurzaming', icon: 'clipboard', category: 'energiemanagement-verduurzaming', shortDesc: 'Onafhankelijk maatwerkadvies over verduurzamen, elektrificeren en investeren.' },
  // Verlichting, Domotica & Beveiliging (7)
  { slug: 'binnen-buitenverlichting-led', name: 'Binnen- & buitenverlichting installeren (LED, spots, tuin)', icon: 'lightbulb', category: 'verlichting-domotica-beveiliging', shortDesc: 'Sfeervolle LED-inbouwspots, gevel- en tuinverlichting strak geïnstalleerd en ingesteld.' },
  { slug: 'buitenstopcontacten-aanleggen', name: 'Buitenstopcontacten aanleggen', icon: 'plug', category: 'verlichting-domotica-beveiliging', shortDesc: 'Waterdichte wandcontactdozen voor terras, tuin, sfeerverlichting of elektrisch tuintoebehoren.' },
  { slug: 'smart-home-domotica-home-assistant', name: 'Smart home, domotica & Home Assistant-integraties realiseren', icon: 'cpu', category: 'verlichting-domotica-beveiliging', shortDesc: 'Lokaal draaiende home automation met slimme schakelingen en automatiseringen op maat.' },
  { slug: 'slimme-schakelingen-automatiseringen', name: 'Slimme schakelingen & automatiseringen configureren', icon: 'cpu', category: 'verlichting-domotica-beveiliging', shortDesc: 'Scènes, aanwezigheidsdetectie en slimme regels die uw woning of bedrijf comfortabeler maken.' },
  { slug: 'rook-koolmonoxidemelders-installeren', name: 'Bedrade rook- en koolmonoxidemelders installeren', icon: 'alert', category: 'verlichting-domotica-beveiliging', shortDesc: 'Betrouwbare, bedrade melders die elkaar koppelen en gekalibreerd worden geplaatst.' },
  { slug: 'camerabeveiliging-intercom-deurbel', name: 'Camerabeveiliging, intercoms & slimme deurbellen installeren', icon: 'camera', category: 'verlichting-domotica-beveiliging', shortDesc: 'PoE-camera\'s, intercom en slimme deurbellen netjes gemonteerd en geconfigureerd.' },
  { slug: 'utp-bekabeling-netwerkaansluitingen', name: 'UTP-bekabeling & netwerkaansluitingen realiseren', icon: 'wrench', category: 'verlichting-domotica-beveiliging', shortDesc: 'Stabiele bekabeling en netwerkpunten voor wifi, werkplekken, camera\'s en domotica.' },
  // Industriële & Zakelijke Elektrotechniek (B2B) (8)
  { slug: 'montage-bedrijfshal-industriele-elektra', name: 'Industriële & bedrijfsmatige elektrotechnische installaties', icon: 'factory', category: 'industriele-zakelijke-elektra', shortDesc: 'Complete installaties voor bedrijfspanden: verdeelkasten, lichtlijnen en krachtvoedingen.' },
  { slug: 'besturingskasten-installeren-aanpassen', name: 'Besturingskasten installeren & aanpassen', icon: 'bolt', category: 'industriele-zakelijke-elektra', shortDesc: 'Besturingskasten gebouwd, aangepast en gekeurd volgens uw specificaties en normen.' },
  { slug: 'plc-besturingstechniek', name: 'PLC- en besturingstechniek', icon: 'cpu', category: 'industriele-zakelijke-elektra', shortDesc: 'PLC-programmering, besturingen koppelen en processen betrouwbaar automatiseren.' },
  { slug: 'industriele-communicatie-bussystemen', name: 'Industriële communicatie- en bussystemen', icon: 'cpu', category: 'industriele-zakelijke-elektra', shortDesc: 'Modbus, Profibus en industriële bussystemen aangelegd, gediagnosticeerd en geoptimaliseerd.' },
  { slug: 'ac-dc-installaties-industrieel', name: 'AC- en DC-installaties', icon: 'bolt', category: 'industriele-zakelijke-elektra', shortDesc: 'AC- en DC-installaties ontworpen, gebouwd en veilig opgeleverd voor uw productieomgeving.' },
  { slug: 'technische-modificaties-inbedrijfstelling', name: 'Technische modificaties, optimalisaties & inbedrijfstelling', icon: 'wrench', category: 'industriele-zakelijke-elektra', shortDesc: 'Bestaande installaties aangepast, geoptimaliseerd en vakkundig in bedrijf gesteld.' },
  { slug: 'industriele-storingsdiagnose-onderhoud', name: 'Industriële storingsdiagnose & onderhoud', icon: 'alert', category: 'industriele-zakelijke-elektra', shortDesc: 'Snel herstel en structureel onderhoud van industriële installaties en productielijnen.' },
  { slug: 'freelance-elektricien-projectondersteuning', name: 'Freelance elektricien inhuur & zakelijke projectondersteuning', icon: 'user', category: 'industriele-zakelijke-elektra', shortDesc: 'Flexibele zakelijke inzet voor industriële projecten, DC-techniek, BESS, PV en laadinfrastructuur.' },
  // Inspecties, Metingen & Veiligheid (6)
  { slug: 'scope-10-nen-1010-nen-3140-inspecties', name: 'Scope 10, NEN 1010 & NEN 3140 inspecties', icon: 'shield', category: 'inspecties-metingen-veiligheid', shortDesc: 'Opleverings- en veiligheidskeuringen met officieel rapport en herstel van afkeurpunten.' },
  { slug: 'isolatie-weerstand-impedantie-metingen', name: 'Isolatieweerstands-, aardverspreidings- & impedantiemetingen', icon: 'gauge', category: 'inspecties-metingen-veiligheid', shortDesc: 'Dieptemetingen volgens NEN 3140 met nauwkeurige apparatuur en complete documentatie.' },
  { slug: 'aardlekschakelaar-testen', name: 'Aardlekschakelaartesten', icon: 'bolt', category: 'inspecties-metingen-veiligheid', shortDesc: 'Betrouwbare aardlekschakelaars getest op uitschakeltijd en werking, met meetrapport.' },
  { slug: 'aardpennen-slaan-aardingsvoorzieningen', name: 'Aardpennen slaan & aardingsvoorzieningen realiseren', icon: 'bolt', category: 'inspecties-metingen-veiligheid', shortDesc: 'Aardpennen geslagen, aardingsvoorzieningen gerealiseerd en weerstand gedocumenteerd.' },
  { slug: 'vermogensmetingen-netkwaliteitsanalyses', name: 'Vermogensmetingen, belastingsmetingen & netkwaliteitsanalyses', icon: 'gauge', category: 'inspecties-metingen-veiligheid', shortDesc: 'Harmonischen, cos-phi en piekbelasting gemeten met concrete verbetervoorstellen.' },
  { slug: 'elektrotechnische-meetrapportages', name: 'Elektrotechnische meetrapportages', icon: 'clipboard', category: 'inspecties-metingen-veiligheid', shortDesc: 'Volledige meetrapportages die voldoen aan verzekeraar- en inspectie-eisen.' },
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
  { src: '/3f633dd5-4be0-4b54-9684-f1bd6fedb491.jpg', alt: 'Elektrische bussen aan een verlichte laadinstallatie tijdens een avondproject', width: 1600, height: 1200 },
  { src: '/7eb7df17-20e2-44a3-8bb4-6d159bd97c16.jpg', alt: 'Elektrotechnicus die een elektrisch voertuig en de bijbehorende installatie controleert', width: 2048, height: 1536 },
  { src: '/8c2b689f-c7d8-4d6c-a64a-33b9ab059da6.jpg', alt: 'Elektrotechnicus die bedrading en aansluitingen in een groepenkast afwerkt', width: 1200, height: 1600 },
  { src: '/8d82620b-3391-4019-a454-9956a406b3b3.jpg', alt: 'Strak gemonteerde groepenkast met overzichtelijke bekabeling en gelabelde groepen', width: 1200, height: 1600 },
  { src: '/85dec9d4-b9ac-4deb-8f05-cfe2c39869ea.jpg', alt: 'Elektricien die metingen en aansluitingen uitvoert aan een moderne groepenkast', width: 1200, height: 1600 },
  { src: '/252b3ce9-297a-453b-b219-6b7fe5987104.jpg', alt: 'Ruime zwarte groepenkast met overzichtelijk verdeelde installatieautomaten', width: 1536, height: 2048 },
  { src: '/0392ae61-4b91-421d-a066-87885a6b8f24.jpg', alt: 'Bestaande elektrische installatie met groepenkast, meter en beschermde leidinginvoer', width: 1536, height: 2048 },
  { src: '/543c5760-7d49-4cee-8809-90aec5a81906.jpg', alt: 'Open aansluitkast met krachtstroomkabels en gemarkeerde fasen voor een veilige aansluiting', width: 1536, height: 2048 },
  { src: '/8427e244-020b-44e5-b5df-fac428d1bc83.jpg', alt: 'Zwarte laadpaal netjes gemonteerd aan een gemetselde buitenmuur bij een garage', width: 1200, height: 1600 },
  { src: '/30893dbb-b8b2-4fd6-82f4-32d746f57d9b.jpg', alt: 'Aanleg van laadpunten in een openbare parkeervoorziening met afgewerkte bestrating', width: 2048, height: 1536 },
  { src: '/93848da5-25c8-4653-833b-a5be21f6582a.jpg', alt: 'Moderne groepenkast met aardlekbeveiliging, slimme meter en overzichtelijke kabels', width: 1600, height: 1200 },
  { src: '/adf20e74-8dd5-47b1-8cc6-edf52c993cea.jpg', alt: 'Technische elektrische installatie met verdeelkasten en aansluitingen in een bedrijfsruimte', width: 1535, height: 2048 },
  { src: '/be566535-6e3a-45a2-bd82-ac8b43c6d105.jpg', alt: 'Ruime bedrijfshal met aangelegde verlichting, kabelgoten en elektrische voorzieningen', width: 2048, height: 1535 },
  { src: '/e35bddac-c0cf-45ae-8905-5302df8d5283.jpg', alt: 'Detail van Schneider installatieautomaten en zorgvuldig afgewerkte bedrading', width: 1600, height: 1200 },
  { src: '/3b7183bf-8898-4741-b24a-6c08c176b8c2.jpg', alt: 'Uitgebreide elektrische verdeelinrichting met meerdere groepen en beschermde bekabeling', width: 1600, height: 1200 },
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
