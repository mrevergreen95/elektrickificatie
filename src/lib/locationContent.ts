export interface LocationSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LocationFAQ {
  question: string;
  answer: string;
}

export interface LocationSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: LocationSection[];
  faqs: LocationFAQ[];
}

export const locationContent: Record<string, LocationSEOContent> = {
  druten: {
    metaTitle: 'Elektricien Druten | Snelle service | ElektRickificatie',
    metaDescription:
      'Elektricien in Druten en omstreken voor storingen, meterkasten, zonnepanelen en laadpalen. Doorgaans binnen 15 minuten ter plaatse. Bel of app ons direct.',
    keywords:
      'elektricien Druten, meterkast vervangen Druten, spoed elektricien Druten, zonnepanelen Druten, laadpaal Druten, elektricien Afferden Puiflijk Horssen',
    subheading:
      'Druten ligt op een kwartiertje rijden van onze vestiging in Maasbommel, waardoor onze monteurs bij storingen snel ter plaatse zijn. Van het centrum tot Afferden, Puiflijk, Horssen en Deest: wij verzorgen de complete elektrotechniek voor woningen en bedrijven in de gemeente Druten.',
    benefits: [
      'Doorgaans binnen 15 minuten ter plaatse bij spoed',
      'Van drukke huishoudens tot bedrijven aan de N322',
      'Kennis van de woningbouw in Druten-Centrum en Afferden',
      'Verduurzaming: PV, thuisbatterij en laadpaal uit één hand',
      '24/7 storingsdienst, ook in het weekend',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'De woningvoorraad van Druten vraagt om moderne elektra',
        paragraphs: [
          'Druten kent een gevarieerde woningvoorraad: dorpskernen met naoorlogse woonhuizen, uitbreidingswijken met gezinswoningen uit de jaren tachtig en negentig, en nieuwere bouwplannen rond de kern. Vooral de oudere woningen hebben regelmatig een verouderde groepenkast met te weinig groepen voor moderne verbruikers.',
          'Wij moderniseren die installaties vakkundig: nieuwe meterkast met aardlekautomaten en overspanningsbeveiliging, extra groepen voor inductie of airco en voorbereiding op laadpaal of zonnepanelen. Zo is uw woning klaar voor de komende decennia.',
        ],
        bullets: [
          'Vervanging van verouderde groepenkasten in naoorlogse woningen',
          'Extra groepen en Perilex voor moderne keukens',
          'Voorbereiding op laadpaal en zonnepanelen',
          'Aanpakken van oude bedrading zonder aardgeleider',
        ],
      },
      {
        id: 'kernen',
        heading: 'Actief in heel de gemeente: van Afferden tot Deest',
        paragraphs: [
          'Onze monteurs rijden dagelijks door de kernen van de gemeente Druten: het levendige centrum, het landelijke Afferden en Puiflijk, het groene Horssen aan de Waal en het aan de overkant gelegen Deest.',
          'Doordat we kortbij zitten, combineren wij werkzaamheden efficiënt en zijn we bij spoeddoeleinden vaak binnen een kwartier bij u voor de deur.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Meest gevraagde werkzaamheden in Druten',
        paragraphs: [
          'Zonnepanelen zijn in Druten populair: de ruime daken van vrijstaande woningen leenden zich er uitstekend voor. Met de salderingsafschaffing in het vooruitzicht vragen steeds meer inwoners naar thuisbatterijen en slim energiemanagement.',
          'Verder vervangen wij veel groepenkasten, leggen wij laadpalen aan op oprit en carport en lossen wij storingen op in de oudere wijken. Voor bedrijven aan de N322 en in het bedrijventerrein verzorgen wij de elektrotechniek van verdeelkast tot laadinfrastructuur.',
        ],
      },
      {
        id: 'routes',
        heading: 'Snel ter plaatse vanuit Maasbommel',
        paragraphs: [
          'Vanuit onze vestiging in Maasbommel rijden wij via de N322 en de Maasbrug bij Dreumel rechtstreeks naar Druten. Bij normale verkeersdrukte staan wij binnen zo’n vijftien minuten voor uw deur.',
          'Bij spoed buiten kantoortijden is diezelfde route in gebruik; onze storingsdienst is dag en nacht actief in de hele gemeente.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kan een elektricien in Druten zijn bij spoed?',
        answer:
          'Doorgaans binnen 15 minuten. Onze vestiging ligt vlakbij en onze monteurs kennen de regio goed, zodat we snel bij u in Druten, Afferden, Puiflijk of Horssen zijn.',
      },
      {
        question: 'Vervangen jullie ook groepenkasten in oudere woningen?',
        answer:
          'Ja, dat is een van onze meest gevraagde werkzaamheden in Druten. Wij vervangen de volledige meterkast volgens NEN 1010 en zorgen dat alles netjes gelabeld en gedocumenteerd opgeleverd wordt.',
      },
      {
        question: 'Kunnen jullie ook mijn laadpaal koppelen aan zonnepanelen?',
        answer:
          'Zeker, met een geschikte laadpaal en eventueel een EMS kunt u uw auto laden op uw eigen zonnestroom. Wij configureren dit tijdens de installatie.',
      },
      {
        question: 'Werken jullie ook voor bedrijven in Druten?',
        answer:
          'Ja, wij verzorgen de elektrotechniek voor bedrijven aan de N322 en het bedrijventerrein: van verdeelkasten en lichtlijnen tot laadinfrastructuur en periodieke keuringen.',
      },
    ],
  },

  'beneden-leeuwen': {
    metaTitle: 'Elektricien Beneden-Leeuwen | ElektRickificatie',
    metaDescription:
      'Elektricien voor Beneden-Leeuwen, Boven-Leeuwen, Wamel en Dreumel. Snel ter plaatse vanaf Maasbommel. Storingen, meterkasten en verduurzaming. Bel nu.',
    keywords:
      'elektricien Beneden-Leeuwen, elektricien Wamel, elektricien Dreumel, meterkast Beneden-Leeuwen, laadpaal Boven-Leeuwen, spoed elektricien Maas en Waal',
    subheading:
      'Beneden-Leeuwen, Boven-Leeuwen, Wamel en Dreumel vormen samen het hart van Maas en Waal — en liggen letterlijk om de hoek bij onze vestiging in Maasbommel. Wij zijn uw vaste elektricien voor storingen, modernisering en verduurzaming in deze kernen.',
    benefits: [
      'Buren: doorgaans binnen 15 minuten ter plaatse',
      'Breed actief in Beneden- en Boven-Leeuwen, Wamel en Dreumel',
      'Complete dienstverlening van storing tot thuisbatterij',
      'Erkend werk volgens NEN 1010 en NEN 3140',
      '24/7 storingsdienst voor particulieren en bedrijven',
      'Persoonlijk contact, rechtstreeks met de monteur',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Van dijkwoningen tot nieuwbouw in Beneden-Leeuwen',
        paragraphs: [
          'In Beneden-Leeuwen en Wamel staan prachtige dijkwoningen en boerderijen naast naoorlogse gezinswoningen en recente uitbreidingswijken. Elke bouwperiode heeft zijn eigen elektrotechnische uitdagingen: oude bedrading zonder aardgeleider aan de dijk, te weinig groepen in woningen uit de jaren zeventig en verzadigde meterkasten in de jongere bouw.',
          'Wij kennen die verschillen en komen met de juiste oplossing: een complete modernisering, een gerichte uitbreiding of slimme aanpassingen zodat laadpaal, warmtepomp en zonnepanelen samen passen binnen uw aansluiting.',
        ],
        bullets: [
          'Moderniseren van dijkwoningen en voormalige boerderijen',
          'Groepenkastvervanging in naoorlogse wijken',
          'Laadpaal op oprit of carport in de nieuwbouwwijken',
          'Zonnepanelen en thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Eén team voor de hele band van dorpen',
        paragraphs: [
          'Onze monteurs rijden dagelijks tussen Beneden-Leeuwen, Boven-Leeuwen, Wamel, Dreumel en Alphen. Dat betekent korte oplostijden en het gemak van een vaste monteur die de buurt kent.',
          'Voor bedrijven aan de Marcassiniteweg en in de kernen betekent dit bovendien snelle storingshulp: stilstand kost geld, dus wij prioriteren zakelijke spoedgevallen.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar wij hier het vaakst voor gebeld worden',
        paragraphs: [
          'Naast storingen gaat het vaak om groepenkastvervanging, het aanleggen van extra groepen voor inductie en airco, en het voorbereiden van woningen op verduurzaming.',
          'Ook thuisbatterijen zijn in opkomst: met veel zonnepanelen op de daken van Maas en Waal en de salderingsafschaffing voor de deur wordt eigen opslag steeds interessanter. Wij adviseren onafhankelijk over capaciteit en merk.',
        ],
      },
      {
        id: 'routes',
        heading: 'Binnen een kwartier over de dijk',
        paragraphs: [
          'Vanuit Maasbommel rijden wij via de dijk of de N322 rechtstreeks naar Beneden-Leeuwen en Wamel. Bij normale omstandigheden staat onze monteur binnen een kwartier ter plaatse.',
          'Dat maakt ons bij uitstek geschikt voor spoedgevallen: stroomuitval, brandlucht of een uitslaande aardlek lossen we doorgaans dezelfde dag op.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Bent u ook beschikbaar voor dorpen als Dreumel en Alphen?',
        answer:
          'Ja, wij werken in de hele driehoek Beneden-Leeuwen, Boven-Leeuwen, Wamel, Dreumel en Alphen. Onze vestiging in Maasbommel ligt er vlakbij.',
      },
      {
        question: 'Kunnen jullie mijn oude boerderij elektechnisch moderniseren?',
        answer:
          'Ja, wij moderniseren regelmatig dijkwoningen en boerderijen. Vaak combineren wij dat met een nieuwe groepenkast, nieuwe bedrading en voorbereiding op verduurzaming.',
      },
      {
        question: 'Wat kost een spoedoproep in Beneden-Leeuwen?',
        answer:
          'Voor spoed buiten kantoortijden hanteren wij een hoger uurtarief, maar u hoort vooraf precies waar u aan toe bent. Geen verrassingen achteraf.',
      },
      {
        question: 'Kan ik bij jullie ook terecht voor zakelijk onderhoud?',
        answer:
          'Zeker, wij onderhouden installaties van bedrijven en VvE’s in de hele regio, met vaste inspectiemomenten en een snelle storingsdienst.',
      },
    ],
  },

  deest: {
    metaTitle: 'Elektricien Deest | Snel en vakkundig | ElektRickificatie',
    metaDescription:
      'Elektricien voor Deest en omgeving: storingen, groepenkasten, zonnepanelen en laadpalen. Kortbij vanuit Maasbommel. Vraag vandaag een offerte aan.',
    keywords:
      'elektricien Deest, meterkast vervangen Deest, zonnepanelen Deest, laadpaal Deest, spoed elektricien Waal, elektricien Druten Deest',
    subheading:
      'Deest ligt aan de Waal en op een steenworp afstand van onze vestiging. Wij verzorgen de complete elektrotechniek voor woningen en bedrijven in Deest-Kern, langs de Vriezeweg en op de Munnikhofsestraat — van storingshulp tot complete verduurzaming.',
    benefits: [
      'Extreem kortbij: doorgaans binnen 15 minuten',
      'Kennis van de woningbouw in Deest-Kern en langs de Waalbandijk',
      'Van kleine storing tot complete meterkastvervanging',
      'Zonnepanelen, thuisbatterij en laadpaal uit één hand',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Werk volgens NEN 1010 met meetrapport',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Dorpse charme met moderne elektra-eisen',
        paragraphs: [
          'Deest combineert oudere kernwoningen met nieuwere huizen langs de Vriezeweg en de Munnikhofsestraat. In de oudere woningen treffen we regelmatig verouderde bedrading aan zonder aardgeleider; in nieuwere woningen is de meterkast vaak krap bemeten voor verduurzaming.',
          'Wij pakken beide situaties vakkundig aan: bedrading vervangen, meterkasten vernieuwen en installaties klaarmaken voor zonnepanelen, laadpaal of warmtepomp.',
        ],
        bullets: [
          'Bedrading vervangen in oudere kernwoningen',
          'Meterkast moderniseren met ruimte voor uitbreiding',
          'Extra groepen voor inductie en airco',
          'Laadpaal op eigen terrein langs de Waalbandijk',
        ],
      },
      {
        id: 'kernen',
        heading: 'Deest en directe omgeving',
        paragraphs: [
          'Wij werken in de hele kern van Deest, van het dorpscentrum tot de woningen langs de Waalbandijk. Ook het buitengebied richting Druten en Boven-Leeuwen bedienen wij zonder probleem.',
          'Door de korte afstand tot Maasbommel zijn wij bij spoed extreem snel ter plaatse — vaak sneller dan een elektricien uit de stad.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners van Deest ons voor bellen',
        paragraphs: [
          'Veelvraagde werkzaamheden zijn het oplossen van storingen, het vervangen van groepenkasten en het aanleggen van extra groepen. Ook laadpalen op eigen terrein zijn in de laatste jaren sterk toegenomen.',
          'Met de salderingsafschaffing in aantocht zijn inwoners met zonnepanelen steeds vaker op zoek naar een thuisbatterij. Wij adviseren onafhankelijk over de juiste capaciteit en het juiste merk.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Deest in een kwartier',
        paragraphs: [
          'Deest ligt zo’n tien tot vijftien minuten rijden van onze vestiging. Via de N322 en de dorpsweg bent u zo bij ons, en andersom ook.',
          'Ook voor periodiek onderhoud of kleine klussen zijn we hierdoor snel en efficiënt ter plaatse, zonder hoge reistijd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunnen jullie in Deest zijn?',
        answer:
          'Doorgaans binnen 15 minuten, ook bij spoed buiten kantoortijden. Onze vestiging in Maasbommel ligt om de hoek.',
      },
      {
        question: 'Hebben jullie ervaring met woningen langs de Waalbandijk?',
        answer:
          'Ja, wij werken regelmatig in dat gebied. Dijkwoningen vragen vaak extra aandacht voor oude bedrading en beperkte ruimte in de meterkast; daar weten wij raad mee.',
      },
      {
        question: 'Kan ik bij jullie terecht voor een thuisbatterij?',
        answer:
          'Zeker. Wij adviseren onafhankelijk over capaciteit en merk, rekening houdend met uw zonnepanelen, verbruik en eventuele laadpaal of warmtepomp.',
      },
      {
        question: 'Werken jullie ook in het buitengebied van Deest?',
        answer:
          'Ja, ook in het buitengebied richting Druten en Boven-Leeuwen zijn wij actief, zowel voor particulieren als voor bedrijven.',
      },
    ],
  },

  tiel: {
    metaTitle: 'Elektricien Tiel | 24/7 spoedservice | ElektRickificatie',
    metaDescription:
      'Elektricien voor Tiel-Centrum, Passewaaij, Drumpt en Kellen. Van storing tot thuisbatterij, snel ter plaatse vanuit Maas en Waal. Bel of app direct.',
    keywords:
      'elektricien Tiel, meterkast vervangen Tiel, spoed elektricien Tiel, zonnepanelen Tiel, laadpaal Passewaaij, elektricien Betuwe',
    subheading:
      'Tiel is het bruisende hart van de Betuwe en ligt op een kleine twintig minuten rijden van onze vestiging. Wij zijn er voor de complete elektrotechniek van de stad: van de historische binnenstad en Passewaaij tot Drumpt, Kellen en het bedrijfsleven langs de A15.',
    benefits: [
      'Snel ter plaatse, doorgaans binnen 20 minuten',
      'Kennis van centrumwoningen en nieuwbouwwijken',
      'Van kleine klus tot complete meterkastmodernisering',
      'Verduurzaming: PV, BESS en laadinfrastructuur',
      '24/7 storingsdienst voor particulieren en bedrijven',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Van binnenstad tot nieuwbouw in Passewaaij',
        paragraphs: [
          'De binnenstad van Tiel bestaat uit karakteristieke woningen met vaak al wat ouder installatiewerk; Passewaaij en Medel zijn jongere wijken met moderne meterkasten maar soms te weinig reserve voor laadpaal of thuisbatterij.',
          'Wij werken in beide categorieën: installaties van historische woningen zorgvuldig vernieuwen met respect voor het pand, en nieuwbouwwoningen klaarmaken voor verduurzaming zonder dat u te veel betaalt.',
        ],
        bullets: [
          'Installaties in monumentale en oudere woningen moderniseren',
          'Meterkasten uitbreiden in Passewaaij en Medel',
          'Laadpalen in nieuwbouwwijken met carports',
          'Slim energiemanagement voor gezinnen met PV',
        ],
      },
      {
        id: 'kernen',
        heading: 'Tiel en de omliggende Betuwse kernen',
        paragraphs: [
          'Naast de stad zelf bedienen wij ook de directe omgeving: Drumpt, Kellen en het landelijke buitengebied eromheen. Onze monteurs rijden dagelijks deze route, waardoor oplostijden kort blijven.',
          'Voor bedrijven aan de A15 en in de Betuwse bedrijventerreinen zijn wij een vaste partner voor storingen, onderhoud en laadinfrastructuur.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Het meest gevraagd in Tiel',
        paragraphs: [
          'Storingshulp staat hoog in het lijstje: stroomuitval, uitslaande aardlekken en kortsluiting. Daarnaast vervangen wij veel groepenkasten in oudere wijken en leggen wij laadpalen aan in de nieuwbouw.',
          'Met veel dakpanelen in de Betuwe en de salderingsafschaffing voor de deur zien wij ook een sterke groei in thuisbatterij-aanvragen uit Tiel.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Tiel',
        paragraphs: [
          'Via de N322 en de A15 of over de dijk door Maas en Waal bereiken wij Tiel doorgaans binnen twintig minuten. Bij filevorming rond de A15 wijken wij uit over de dijk.',
          'Bij spoed zijn die twintig minuten minuten van belang; daarom houden wij onze dienstenregio bewust compact en leefbaar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel is een elektricien in Tiel bij spoed?',
        answer:
          'Doorgaans binnen 20 minuten. Onze vestiging in Maasbommel ligt vlakbij en onze monteurs rijden dagelijks deze route.',
      },
      {
        question: 'Hebben jullie ervaring met monumentale woningen?',
        answer:
          'Ja, wij moderniseren regelmatig installaties in oudere en karakteristieke woningen in de binnenstad, met respect voor het pand en zo verborgen mogelijke leidingvoering.',
      },
      {
        question: 'Kunnen jullie mijn laadpaal installeren in een parkeerkelder?',
        answer:
          'In sommige parkeerkelders is laden mogelijk met een vaste laadinstallatie en laadbeheer. Wij beoordelen uw situatie ter plaatse en overleggen zo nodig met uw VvE of verhuurder.',
      },
      {
        question: 'Verzorgen jullie ook zakelijk werk langs de A15?',
        answer:
          'Ja, wij werken voor bedrijven in de Tielse bedrijventerreinen: van verdeelkasten en lichtlijnen tot laadinfrastructuur en periodieke NEN 3140-keuringen.',
      },
    ],
  },

  oss: {
    metaTitle: 'Elektricien Oss | Snel en vakkundig | ElektRickificatie',
    metaDescription:
      'Elektricien voor Oss-Centrum, Ruwaard, Ussen en Berghem. Storingen, meterkasten, zonnepanelen en laadpalen. Snel ter plaatse. Bel of app nu.',
    keywords:
      'elektricien Oss, meterkast vervangen Oss, spoed elektricien Oss, zonnepanelen Ruwaard, laadpaal Oss, elektricien Berghem Lith',
    subheading:
      'Oss is een stad met industriële slagkracht en een rijk woningaanbod, van centrum tot Ruwaard, Ussen en het landelijke Berghem en Lith. Wij zijn er voor storingen, modernisering en verduurzaming — bij particulieren en bij het ossse bedrijfsleven.',
    benefits: [
      'Doorgaans binnen 20 minuten ter plaatse',
      'Sterk in zowel woningen als industriële installaties',
      'Complete dienstverlening van storing tot BESS',
      'Erkend werk volgens NEN 1010 en NEN 3140',
      '24/7 storingsdienst voor consument en bedrijf',
      'Persoonlijk contact met de monteur die ook uitvoert',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'De Ossse woningvoorraad: van centrum tot Ruwaard',
        paragraphs: [
          'In het centrum en de oudere wijken treffen we regelmatig installaties aan met verouderde bedrading of een krap bemeten groepenkast. In Ruwaard, Ussen en Mettegeupel zijn de woningen jonger, maar nog niet altijd voorbereid op laadpaal of thuisbatterij.',
          'Wij moderniseren oude installaties met respect voor de woning en bereiden nieuwe woningen slim voor op verduurzaming. Berghem en Lith bedienen wij vanuit dezelfde routes.',
        ],
        bullets: [
          'Meterkastmodernisering in oudere wijken',
          'Extra groepen en Perilex voor moderne keukens',
          'Laadpaal aanleggen in Ruwaard, Ussen en Berghem',
          'Zonnepanelen en thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Oss stad en omliggende kernen',
        paragraphs: [
          'Onze monteurs werken in de hele gemeente Oss: de stad zelf, het landelijke Berghem en het aan de Maas gelegen Lith. Door deze regio’s dagelijks te berijden houden wij onze oplostijden kort.',
          'Voor het industriële hart van Oss — de bedrijventerreinen langs de A50 en A59 — zijn wij bovendien een betrouwbare partner voor storingen, modernisering en periodieke keuringen.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners en bedrijven ons voor inschakelen',
        paragraphs: [
          'Particulieren bellen ons vooral voor storingen, meterkastvervanging en laadpalen. Bedrijven vragen ons om verdeelkasten, lichtlijnen, PLC-ondersteuning en zakelijke laadinfrastructuur.',
          'Met de toenemende netcongestie in Brabant zien wij ook meer vragen over batterijopslag (BESS) en peak shaving bij ossse bedrijven. Wij adviseren en realiseren deze oplossingen volledig.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Oss',
        paragraphs: [
          'Via de N322 en de A50 of over de Maasbrug bij Ravenstein bereiken wij Oss doorgaans binnen twintig minuten. Bij drukte op de A50 wijken wij uit over de Maasdijken.',
          'Voor spoedgevallen in Oss hebben wij een vaste route die onze monteurs blind kennen; dat scheelt waardevolle minuten.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Oss zijn bij een storing?',
        answer:
          'Doorgaans binnen 20 minuten, afhankelijk van de exacte locatie en het verkeer. Bij spoed prioriteren wij storingen in de hele regio.',
      },
      {
        question: 'Werken jullie ook voor industriële bedrijven in Oss?',
        answer:
          'Ja, wij zijn sterk in industriële elektrotechniek: verdeelkasten, lichtlijnen, PLC-techniek en zakelijke laadinfrastructuur. Ook onderhoudscontracten zijn mogelijk.',
      },
      {
        question: 'Kan ik bij jullie terecht voor zakelijke batterijopslag?',
        answer:
          'Zeker, wij ontwerpen en realiseren BESS-systemen voor peak shaving, noodstroom en netcongestie, inclusief EMS-configuratie en monitoring.',
      },
      {
        question: 'Bedienen jullie ook Berghem en Lith?',
        answer:
          'Ja, wij werken in de hele gemeente Oss, dus ook in Berghem, Lith en de omliggende buurtschappen.',
      },
    ],
  },

  wijchen: {
    metaTitle: 'Elektricien Wijchen | Snel ter plaatse | ElektRickificatie',
    metaDescription:
      'Elektricien voor Wijchen-Centrum, Huurlingsedam, Alverna en Bijsterhuizen. Van storing tot laadpaal en thuisbatterij. Snel ter plaatse. Bel nu.',
    keywords:
      'elektricien Wijchen, meterkast vervangen Wijchen, spoed elektricien Wijchen, zonnepanelen Alverna, laadpaal Bijsterhuizen, elektricien Huurlingsedam',
    subheading:
      'Wijchen ligt op een kleine 25 minuten van onze vestiging en kent een gevarieerde woningvoorraad van centrum tot Huurlingsedam, Alverna en het bedrijfsleven op Bijsterhuizen. Wij zijn er voor storingen, modernisering en complete verduurzaming.',
    benefits: [
      'Snel ter plaatse, doorgaans binnen 25 minuten',
      'Van kleine klus tot complete installatievernieuwing',
      'Verduurzaming: PV, BESS, laadpaal en warmtepomp',
      'Kennis van zowel oudere wijken als nieuwbouw',
      '24/7 storingsdienst, ook in het weekend',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Van Wijchen-Centrum tot Huurlingsedam',
        paragraphs: [
          'In het centrum en de oudere buurten van Wijchen komen we regelmatig installaties tegen met te weinig groepen of oude bedrading. In Huurlingsedam en Wijchen-Zuid staan jongere woningen waar de meterkast vaak krap is voor verduurzaming.',
          'Wij maken beide categorieën klaar voor de toekomst: meterkast vervangen of uitbreiden, extra groepen voor inductie en airco, en voorbereiding op laadpaal, thuisbatterij of warmtepomp.',
        ],
        bullets: [
          'Groepenkastvervanging in oudere buurten',
          'Meterkastuitbreiding in Huurlingsedam en Wijchen-Zuid',
          'Laadpaal op oprit of carport',
          'Zonnepanelen en thuisbatterij in Alverna en Kerkeveld',
        ],
      },
      {
        id: 'kernen',
        heading: 'Wijchen en omliggende kernen',
        paragraphs: [
          'Naast Wijchen zelf bedienen wij ook Alverna, Bergharen en het buitengebied richting de Maas. Onze monteurs rijden deze route dagelijks, waardoor oplostijden kort blijven.',
          'Voor het bedrijfsleven op Bijsterhuizen en in de Wijchense bedrijventerreinen verzorgen wij verdeelkasten, lichtlijnen, laadinfrastructuur en periodieke keuringen.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Het meest gevraagd in Wijchen',
        paragraphs: [
          'Storingshulp, meterkastmodernisering en laadpalen zijn de top-drie van aanvragen uit Wijchen. Daarnaast groeit de vraag naar thuisbatterijen snel, mede door de salderingsafschaffing.',
          'Ook slimme energiemanagementsystemen (EMS) zijn in opkomst: met een dynamisch energiecontract en een EMS verlaagt u uw stroomrekening zonder dat u er omkijken naar heeft.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Wijchen',
        paragraphs: [
          'Via de N322 en de A50 richting Nijmegen bereiken wij Wijchen doorgaans binnen 25 minuten. Bij filevorming rond Nijmegen wijken wij uit via Grave of de dijk.',
          'Voor spoedgevallen houden wij die route actief, ook ’s avonds en in het weekend.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Wijchen zijn?',
        answer:
          'Doorgaans binnen 25 minuten, ook bij spoed. Onze vestiging in Maasbommel ligt op een korte rit afstand.',
      },
      {
        question: 'Kunnen jullie mijn woning klaarmaken voor verduurzaming?',
        answer:
          'Ja, wij bereiden installaties voor op warmtepomp, laadpaal en thuisbatterij: verzwaring, extra groepen en slimme aansturing waar nodig.',
      },
      {
        question: 'Werken jullie ook op Bijsterhuizen?',
        answer:
          'Ja, wij zijn actief in de Wijchense bedrijventerreinen, onder andere voor verdeelkasten, lichtlijnen, laadinfrastructuur en NEN 3140-keuringen.',
      },
      {
        question: 'Wat is de meest gevraagde dienst in Wijchen?',
        answer:
          'Momenteel zijn dat storingen, meterkastmodernisering en laadpalen. Thuisbatterijen groeien echter snel, mede door de salderingsafschaffing richting 2027.',
      },
    ],
  },

  beuningen: {
    metaTitle: 'Elektricien Beuningen | Snel | ElektRickificatie',
    metaDescription:
      'Elektricien voor Beuningen, Ewijk, Weurt en Winssen. Van storing tot zonnepanelen en laadpaal. Kortbij vanuit Maas en Waal. Bel of app direct.',
    keywords:
      'elektricien Beuningen, meterkast Ewijk, spoed elektricien Beuningen, zonnepanelen Weurt, laadpaal Winssen, elektricien Beuningen-kern',
    subheading:
      'Beuningen, Ewijk, Weurt en Winssen liggen aan de Waal en op een half uurtje van onze vestiging. Wij verzorgen de complete elektrotechniek voor deze kernen: van storingshulp tot de complete verduurzaming van uw woning.',
    benefits: [
      'Snel ter plaatse, doorgaans binnen 25 minuten',
      'Kennis van dijkwoningen en moderne nieuwbouw',
      'Verduurzaming: PV, thuisbatterij en laadpaal',
      'Van kleine storing tot meterkastmodernisering',
      '24/7 storingsdienst voor particulieren en bedrijven',
      'Werk volgens NEN 1010 met meetrapport',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Dorpswoningen en nieuwbouw aan de Waal',
        paragraphs: [
          'Beuningen-Kern, Ewijk en Winssen kennen een mix van dorpswoningen uit verschillende bouwperioden en recentere uitbreidingen zoals de Schoenaker. In de oudere woningen zien we regelmatig verouderde groepenkasten; in nieuwere woningen ontbreekt vaak reserve voor verduurzaming.',
          'Wij brengen uw installatie in kaart en adviseren wat er nodig is — of dat nu een volledige vervanging is of een gerichte uitbreiding. Weert en Weurt bedienen wij vanuit dezelfde route.',
        ],
        bullets: [
          'Groepenkastvervanging in dorpskernen',
          'Uitbreiding en voorbereiding in nieuwbouwwijken',
          'Extra groepen voor keuken en airco',
          'Laadpaal en zonnepanelen op eigen terrein',
        ],
      },
      {
        id: 'kernen',
        heading: 'Actief in de hele gemeente Beuningen',
        paragraphs: [
          'Onze monteurs rijden dagelijks langs Beuningen-Kern, Ewijk, Weurt, Winssen en de omliggende buurtschappen. Door deze route vast te houden, blijven onze oplostijden kort en onze prijzen eerlijk.',
          'Voor bedrijven aan de Waal en in de Beuningse bedrijventerreinen zijn wij een vaste partner voor storingen, onderhoud en laadinfrastructuur.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners van Beuningen ons voor bellen',
        paragraphs: [
          'Naast storingshulp gaat het vaak om meterkastmodernisering, het aanleggen van extra groepen en het installeren van laadpalen. Ook zonnepanelen en thuisbatterijen zijn hier in opmars.',
          'Voor inwoners met een dynamisch energiecontract adviseren wij over EMS-oplossingen die automatisch laden bij lage uurtarieven en ontlasten bij pieken.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Beuningen',
        paragraphs: [
          'Via de N322 en de A50 richting Nijmegen bereiken wij Beuningen doorgaans binnen 25 minuten. Bij drukte rond Nijmegen wijken wij uit via de dijkrichting Grave.',
          'Ook ’s nachts en in het weekend houden wij deze route actief voor spoedgevallen in de hele gemeente.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Beuningen of Ewijk zijn?',
        answer:
          'Doorgaans binnen 25 minuten. Onze vestiging in Maasbommel ligt op een korte rit afstand via de N322.',
      },
      {
        question: 'Werken jullie ook in Weurt en Winssen?',
        answer:
          'Ja, wij werken in de hele gemeente Beuningen: de kern zelf, Ewijk, Weurt, Winssen en de omliggende buurtschappen.',
      },
      {
        question: 'Kunnen jullie mijn dijkwoning elektechnisch moderniseren?',
        answer:
          'Zeker, wij moderniseren regelmatig dijkwoningen en oude dorpswoningen, inclusief nieuwe bedrading, groepenkast en voorbereiding op verduurzaming.',
      },
      {
        question: 'Is een thuisbatterij in mijn woning zinvol?',
        answer:
          'Dat hangt af van uw zonneproductie, verbruik en energiecontract. Met onze gratis besparingscheck op de website krijgt u direct een eerste indicatie; daarna adviseren wij persoonlijk.',
      },
    ],
  },

  nijmegen: {
    metaTitle: 'Elektricien Nijmegen | Spoedservice | ElektRickificatie',
    metaDescription:
      'Elektricien voor Nijmegen-Centrum, Lent, Lindenholt, Dukenburg en Oost. Van storing tot laadpaal en thuisbatterij. Snel ter plaatse. Bel of app nu.',
    keywords:
      'elektricien Nijmegen, meterkast vervangen Nijmegen, spoed elektricien Nijmegen, zonnepanelen Lent, laadpaal Lindenholt, elektricien Dukenburg',
    subheading:
      'Nijmegen is de grootste stad in onze werkregio en ligt op een kleine 30 minuten van onze vestiging. Wij zijn er voor particulieren en bedrijven in Centrum, Lent, de Waalsprong, Lindenholt, Dukenburg en Nijmegen-Oost.',
    benefits: [
      'Doorgaans binnen 30 minuten ter plaatse',
      'Sterk in stadswoningen, nieuwbouw en monumenten',
      'Complete dienstverlening van storing tot BESS',
      'Erkend werk volgens NEN 1010 en NEN 3140',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Zakelijk: onderhoudscontracten en laadinfrastructuur',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Van Nijmegen-Centrum tot de Waalsprong',
        paragraphs: [
          'De binnenstad en de oudere wijken van Nijmegen bestaan uit karakteristieke woningen met soms wat ouder installatiewerk; in Lent, de Waalsprong en Lindenholt staan jongere woningen waar de meterkast vaak krap bemeten is.',
          'Wij werken in beide categorieën: historische installaties zorgvuldig vernieuwen en nieuwe woningen slim voorbereiden op laadpaal, thuisbatterij of warmtepomp.',
        ],
        bullets: [
          'Installaties in oudere en monumentale woningen moderniseren',
          'Meterkasten uitbreiden in Lent en de Waalsprong',
          'Laadpalen in Lindenholt, Dukenburg en Oost',
          'Zonnepanelen en thuisbatterij in de nieuwbouwwijken',
        ],
      },
      {
        id: 'kernen',
        heading: 'De hele stad, van Centrum tot Oost',
        paragraphs: [
          'Onze monteurs bedienen de hele stad: het centrum, Nijmegen-Oost, Dukenburg, Lindenholt, en aan de overkant van de Waal Lent en de Waalsprong.',
          'Voor de Nijmeegse bedrijventerreinen en de campus verzorgen wij storingen, onderhoud, laadinfrastructuur en periodieke NEN 3140-keuringen.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Het meest gevraagd in Nijmegen',
        paragraphs: [
          'Storingshulp, meterkastmodernisering en laadpalen vormen de top-drie van aanvragen uit Nijmegen. Daarnaast groeit de vraag naar thuisbatterijen en EMS oplossingen sterk.',
          'Ook VvE’s kloppen regelmatig aan onze deur voor trappenhuisverlichting, gemeenschappelijke verdeelkasten en laadvoorzieningen in parkeergarages.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Nijmegen',
        paragraphs: [
          'Via de N322 en de A50 richting Nijmegen bereiken wij de stad doorgaans binnen 30 minuten. Bij filevorming rond de Waalbrug wijken wij uit via de graffiti- of de stadsbrug.',
          'Voor spoedgevallen houden wij deze route actief, dag en nacht, ook in het weekend.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Nijmegen zijn bij een storing?',
        answer:
          'Doorgaans binnen 30 minuten, afhankelijk van de exacte locatie en het verkeer. Bij spoed prioriteren wij storingen in de hele regio.',
      },
      {
        question: 'Werken jullie ook voor VvE’s in Nijmegen?',
        answer:
          'Ja, wij werken regelmatig voor VvE’s: trappenhuisverlichting, gemeenschappelijke verdeelkasten, camerabeveiliging en laadvoorzieningen in parkeergarages.',
      },
      {
        question: 'Kunnen jullie installaties in monumentale woningen moderniseren?',
        answer:
          'Ja, wij doen dit regelmatig in de Nijmeegse binnenstad, met respect voor het pand en zo verborgen mogelijke leidingvoering.',
      },
      {
        question: 'Bedienen jullie ook Lent en de Waalsprong?',
        answer:
          'Zeker, Lent, de Waalsprong en de omliggende wijken horen bij ons werkgebied en worden dagelijks door onze monteurs bezocht.',
      },
    ],
  },

  elst: {
    metaTitle: 'Elektricien Elst | Vakkundig en snel | ElektRickificatie',
    metaDescription:
      'Elektricien voor Elst, Westeraam, De Pas en Oosterhout. Van storing tot meterkast en zonnepanelen. Snel ter plaatse vanuit Maas en Waal. Bel nu.',
    keywords:
      'elektricien Elst, meterkast vervangen Elst, spoed elektricien Elst, zonnepanelen Westeraam, laadpaal Elst, elektricien Oosterhout',
    subheading:
      'Elst ligt tussen Nijmegen en Arnhem en wordt vanuit Maasbommel doorgaans binnen 30 tot 45 minuten bereikt. Wij verzorgen de elektrotechniek voor Elst-Centrum, Westeraam, De Pas, Aam en Oosterhout: van storing tot complete verduurzaming.',
    benefits: [
      'Ter plaatse binnen 30 tot 45 minuten',
      'Kennis van dorpskernen en nieuwbouwplan Westeraam',
      'Van kleine storing tot meterkastmodernisering',
      'Verduurzaming: PV, thuisbatterij en laadpaal',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Elst tussen klassiek en modern',
        paragraphs: [
          'Elst-Centrum en Aam kennen oudere woningen met soms wat verouderde installaties; Westeraam is een jonge wijk met moderne meterkasten die soms krap bemeten zijn voor laadpaal of thuisbatterij.',
          'Wij passen onze aanpak daarop aan: waar nodig een complete vernieuwing, waar mogelijk een gerichte uitbreiding. Oosterhout en De Pas bedienen wij vanuit dezelfde route.',
        ],
        bullets: [
          'Installatievernieuwing in oudere kernwoningen',
          'Uitbreiding van meterkasten in Westeraam en De Pas',
          'Laadpaal op oprit of in carport',
          'Zonnepanelen met thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Elst en omringende kernen',
        paragraphs: [
          'Wij werken in de hele gemeente Overbetuwe rond Elst, inclusief Oosterhout, Aam en de buurtschappen ertussen. Onze monteurs rijden deze route dagelijks in combinatie met Nijmegen en Arnhem.',
          'Voor het bedrijfsleven langs de A15 verzorgen wij storingen, onderhoud en laadinfrastructuur, met korte oplostijden.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners van Elst ons voor inschakelen',
        paragraphs: [
          'Storingen, meterkastmodernisering en laadpalen zijn de meest gevraagde werkzaamheden in Elst. Met veel daken met zonnepanelen groeit ook de vraag naar thuisbatterijen snel.',
          'Ook slimme energiemanagementsystemen zien wij hier in opmars: met een dynamisch energiecontract en een EMS verlaagt u uw stroomrekening zonder dat u er omkijken naar heeft.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Elst',
        paragraphs: [
          'Via de N322, de A50 en de A15 bereiken wij Elst doorgaans binnen 30 tot 45 minuten. Bij drukte rond Nijmegen of de A15 variëert de reistijd; bij spoed communiceren wij altijd direct onze verwachte aankomsttijd.',
          'Voor geplande werkzaamheden plannen wij de reistijd in en werken wij efficiënt meerdere opdrachten in de regio af.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Elst zijn?',
        answer:
          'Doorgaans binnen 30 tot 45 minuten, afhankelijk van het verkeer rond Nijmegen en de A15. Bij spoed krijgt u direct onze verwachte aankomsttijd door.',
      },
      {
        question: 'Werken jullie ook in Westeraam en Oosterhout?',
        answer:
          'Ja, wij werken in de hele regio rond Elst, inclusief Westeraam, De Pas, Aam en Oosterhout.',
      },
      {
        question: 'Kunnen jullie mijn meterkast klaarmaken voor een laadpaal?',
        answer:
          'Ja, wij breiden of verzwaren uw meterkast zodat uw laadpaal veilig kan worden aangesloten, inclusief dynamic load balancing.',
      },
      {
        question: 'Verzorgen jullie ook zakelijk werk langs de A15?',
        answer:
          'Zeker, wij zijn actief voor bedrijven langs de A15 en in de Overbetuwse bedrijventerreinen: verdeelkasten, lichtlijnen, laadinfrastructuur en keuringen.',
      },
    ],
  },

  bemmel: {
    metaTitle: 'Elektricien Bemmel | 24/7 spoedservice | ElektRickificatie',
    metaDescription:
      'Elektricien voor Bemmel, Huissen, Ressen en Essenpas. Van storing tot zonnepanelen en laadpaal. Snel ter plaatse vanuit Maas en Waal. Bel of app nu.',
    keywords:
      'elektricien Bemmel, meterkast vervangen Bemmel, spoed elektricien Huissen, zonnepanelen Bemmel, laadpaal Ressen, elektricien Klein Rome',
    subheading:
      'Bemmel en Huissen liggen in de Over-Betuwe en worden vanuit Maasbommel doorgaans binnen 30 tot 45 minuten bereikt. Wij zijn er voor particulieren en bedrijven in Bemmel-Kern, Huissen, Ressen, Essenpas en Klein Rome.',
    benefits: [
      'Ter plaatse binnen 30 tot 45 minuten',
      'Kennis van zowel dorpskernen als nieuwbouw',
      'Van storingshulp tot complete verduurzaming',
      'Zonnepanelen, thuisbatterij en laadpaal uit één hand',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Betuwse woningen met moderne eisen',
        paragraphs: [
          'Bemmel-Kern en Huissen kennen een mix van oudere woningen en recente uitbreidingen zoals de Essenpas en Klein Rome. In de oudere woningen treffen we regelmatig verouderde groepenkasten aan; in nieuwere woningen ontbreekt vaak reserve voor verduurzaming.',
          'Wij brengen uw installatie in kaart en geven eerlijk advies over wat er nodig is: een volledige vernieuwing, een gerichte uitbreiding of slimme aanpassingen voor laadpaal en thuisbatterij.',
        ],
        bullets: [
          'Meterkastmodernisering in oudere wijken',
          'Uitbreiding in nieuwbouw zoals de Essenpas',
          'Laadpaal op oprit of in carport',
          'Zonnepanelen en thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Bemmel, Huissen en omgeving',
        paragraphs: [
          'Wij werken in de hele gemeente Lingewaard: Bemmel, Huissen, Gendt en de omliggende buurtschappen. Onze monteurs combineren deze route met Nijmegen en Arnhem, waardoor oplostijden kort blijven.',
          'Voor het bedrijfsleven langs de Linge en de N837 verzorgen wij storingen, onderhoud en laadinfrastructuur met korte oplostijden.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Het meest gevraagd in Bemmel en Huissen',
        paragraphs: [
          'Storingshulp, meterkastvervanging en laadpalen vormen de top-drie van aanvragen uit deze regio. Met veel daken met zonnepanelen groeit ook de vraag naar thuisbatterijen sterk.',
          'Ook ouders met jonge kinderen vragen regelmatig om extra aardlekbeveiliging en moderne rookmelders; daar maken wij snel en netjes tijd voor vrij.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Bemmel',
        paragraphs: [
          'Via de N322, de A50 en de A15 bereiken wij Bemmel en Huissen doorgaans binnen 30 tot 45 minuten. Bij drukte rond Nijmegen varieert de reistijd; wij communiceren altijd direct onze verwachte aankomsttijd.',
          'Voor geplande klussen combineren wij meerdere opdrachten in de Over-Betuwe, zodat u niet betaalt voor onnodige reistijd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Bemmel of Huissen zijn?',
        answer:
          'Doorgaans binnen 30 tot 45 minuten, afhankelijk van het verkeer. Bij spoed krijgt u direct onze verwachte aankomsttijd door.',
      },
      {
        question: 'Werken jullie ook in Gendt en omgeving?',
        answer:
          'Ja, wij werken in de hele gemeente Lingewaard, dus ook in Gendt en de omliggende buurtschappen.',
      },
      {
        question: 'Kunnen jullie mijn oude groepenkast vervangen?',
        answer:
          'Ja, dat is een van onze meest gevraagde werkzaamheden. Wij vervangen de complete meterkast volgens NEN 1010 en leveren een meetrapport op.',
      },
      {
        question: 'Is een thuisbatterij in mijn woning zinvol?',
        answer:
          'Dat hangt af van uw zonneproductie, verbruik en energiecontract. Met onze gratis besparingscheck krijgt u direct een eerste indicatie; daarna adviseren wij persoonlijk.',
      },
    ],
  },

  groesbeek: {
    metaTitle: 'Elektricien Groesbeek | Vakkundig | ElektRickificatie',
    metaDescription:
      'Elektricien voor Groesbeek, Breedeweg, Berg en Dal en De Drul. Van storing tot zonnepanelen en laadpaal. Snel ter plaatse. Bel of app direct.',
    keywords:
      'elektricien Groesbeek, meterkast vervangen Groesbeek, spoed elektricien Groesbeek, zonnepanelen Berg en Dal, laadpaal Breedeweg, elektricien De Drul',
    subheading:
      'Groesbeek ligt aan de grens met Duitsland en wordt vanuit Maasbommel doorgaans binnen 30 tot 45 minuten bereikt. Wij verzorgen de complete elektrotechniek voor Groesbeek-Centrum, Breedeweg, Berg en Dal en het landelijke De Drul.',
    benefits: [
      'Ter plaatse binnen 30 tot 45 minuten',
      'Kennis van villawijken en bosrandwoningen',
      'Van kleine storing tot complete installatievernieuwing',
      'Verduurzaming: PV, thuisbatterij en laadpaal',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Werk volgens NEN 1010 met meetrapport',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Villawijken en bosrandwoningen rond Groesbeek',
        paragraphs: [
          'Groesbeek kent een aanzienlijke hoeveelheid vrijstaande woningen en bungalows, vaak op ruime percelen aan de bosrand. Deze woningen hebben doorgaans veel apparatuur: airco, sauna, zwembad of een elektrische auto — en dus behoefte aan extra groepen en een krachtigere meterkast.',
          'Wij moderniseren die installaties met oog voor afwerking en bereiden ze voor op verduurzaming. Breedeweg, Berg en Dal en De Drul bedienen wij vanuit dezelfde route.',
        ],
        bullets: [
          'Meterkastmodernisering bij villawoningen en bungalows',
          'Extra groepen voor airco, sauna of zwembad',
          'Laadpaal op eigen terrein met load balancing',
          'Zonnepanelen en thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Groesbeek, Breedeweg en Berg en Dal',
        paragraphs: [
          'Wij werken in de hele regio: Groesbeek-Centrum, Stekkenberg, De Drul, Breedeweg en het dal richting Nijmegen. Onze monteurs combineren deze route met hun Nijmeegse werk, waardoor oplostijden kort blijven.',
          'Voor bedrijven in de regio — inclusief het grensgebied — zijn wij een vaste partner voor storingen, onderhoud en laadinfrastructuur.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners van Groesbeek ons voor bellen',
        paragraphs: [
          'Naast storingshulp gaat het vaak om extra groepen voor zware verbruikers, het installeren van laadpalen en het moderniseren van meterkasten in de villawijken.',
          'Met veel dakoppervlak en de salderingsafschaffing in aantocht groeit ook hier de vraag naar thuisbatterijen sterk. Wij adviseren onafhankelijk over capaciteit en merk.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Groesbeek',
        paragraphs: [
          'Via de N322, de A50 en de N842 richting Nijmegen bereiken wij Groesbeek doorgaans binnen 30 tot 45 minuten. Bij drukte rond Nijmegen varieert de reistijd; bij spoed krijgt u direct onze verwachte aankomsttijd door.',
          'Voor geplande klussen combineren wij meerdere opdrachten in de regio, zodat u niet betaalt voor onnodige reistijd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Groesbeek zijn?',
        answer:
          'Doorgaans binnen 30 tot 45 minuten, afhankelijk van het verkeer rond Nijmegen. Bij spoed krijgt u direct onze verwachte aankomsttijd door.',
      },
      {
        question: 'Kunnen jullie extra groepen aanleggen voor mijn sauna of zwembad?',
        answer:
          'Ja, zware verbruikers zoals sauna’s, zwembaden en airconditioning vragen een eigen groep of krachtstroomaansluiting. Wij rekenen dat uit en leggen het vakkundig aan.',
      },
      {
        question: 'Werken jullie ook in Berg en Dal en Breedeweg?',
        answer:
          'Ja, wij werken in de hele regio rond Groesbeek, inclusief Berg en Dal, Breedeweg, De Drul en Stekkenberg.',
      },
      {
        question: 'Werken jullie ook over de grens in Duitsland?',
        answer:
          'Onze focus ligt op Nederlandse normen en regelgeving. Voor woningen direct over de grens kunnen we in overleg wel helpen; neem contact op om de mogelijkheden te bespreken.',
      },
    ],
  },

  arnhem: {
    metaTitle: 'Elektricien Arnhem | 24/7 spoedservice | ElektRickificatie',
    metaDescription:
      'Elektricien voor Arnhem-Centrum, Schuytgraaf, Rijkerswoerd en Presikhaaf. Van storing tot laadpaal en thuisbatterij. Snel ter plaatse. Bel of app nu.',
    keywords:
      'elektricien Arnhem, meterkast vervangen Arnhem, spoed elektricien Arnhem, zonnepanelen Schuytgraaf, laadpaal Presikhaaf, elektricien Velperbroek',
    subheading:
      'Arnhem is de grootste stad in onze werkregio en wordt vanuit Maasbommel doorgaans binnen 30 tot 45 minuten bereikt. Wij zijn er voor particulieren en bedrijven in Centrum, Schuytgraaf, Elderveld, Rijkerswoerd, Velperbroek en Presikhaaf.',
    benefits: [
      'Ter plaatse binnen 30 tot 45 minuten',
      'Sterk in stadswoningen, nieuwbouw en na-oorlogse wijken',
      'Complete dienstverlening van storing tot BESS',
      'Erkend werk volgens NEN 1010 en NEN 3140',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Zakelijk: onderhoudscontracten en laadinfrastructuur',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Van Arnhem-Centrum tot Schuytgraaf',
        paragraphs: [
          'Arnhem-Centrum en Velperbroek kennen oudere woningen met soms wat verouderde installaties; Schuytgraaf, Elderveld en Rijkerswoerd zijn jongere wijken waar de meterkast vaak krap bemeten is voor laadpaal of thuisbatterij. Presikhaaf zit met na-oorlogse portiekflats weer anders in elkaar.',
          'Wij werken in al deze woningtypen: historische installaties zorgvuldig vernieuwen, na-oorlogse installaties veilig maken en nieuwe woningen klaarmaken voor verduurzaming.',
        ],
        bullets: [
          'Installaties in oudere en monumentale woningen moderniseren',
          'Veilig maken van na-oorlogse portiekinstallaties',
          'Meterkastuitbreiding in Schuytgraaf en Rijkerswoerd',
          'Laadpalen en thuisbatterijen in de nieuwbouwwijken',
        ],
      },
      {
        id: 'kernen',
        heading: 'De hele stad, van Zuid tot Oost',
        paragraphs: [
          'Onze monteurs bedienen de hele stad: het centrum en Velperbroek in het noorden, Presikhaaf in het oosten, en Schuytgraaf, Elderveld en Rijkerswoerd in het zuiden.',
          'Voor de Arnhemse bedrijventerreinen en het zakelijke middenkunt verzorgen wij storingen, onderhoud, laadinfrastructuur en periodieke NEN 3140-keuringen.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Het meest gevraagd in Arnhem',
        paragraphs: [
          'Storingshulp, meterkastmodernisering en laadpalen vormen de top-drie van aanvragen uit Arnhem. Daarnaast groeit de vraag naar thuisbatterijen en EMS-oplossingen sterk.',
          'Ook VvE’s kloppen regelmatig aan voor trappenhuisverlichting, gemeenschappelijke verdeelkasten en laadvoorzieningen in parkeergarages — een specialiteit van huis.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Arnhem',
        paragraphs: [
          'Via de N322, de A50 en de A15 of de A325 bereiken wij Arnhem doorgaans binnen 30 tot 45 minuten. Bij filevorming rond de Waalbrug of de Grote Koppel wijken wij uit over alternatieve routes.',
          'Voor spoedgevallen houden wij deze route actief, dag en nacht, ook in het weekend en op feestdagen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Arnhem zijn bij een storing?',
        answer:
          'Doorgaans binnen 30 tot 45 minuten, afhankelijk van de exacte locatie en het verkeer. Bij spoed krijgt u direct onze verwachte aankomsttijd door.',
      },
      {
        question: 'Werken jullie ook in de Arnhemse hoogbouw en portiekflats?',
        answer:
          'Ja, wij werken regelmatig in na-oorlogse portiekflats, onder andere voor VvE’s: trappenhuisverlichting, gemeenschappelijke installaties en laadvoorzieningen.',
      },
      {
        question: 'Kunnen jullie mijn meterkast klaarmaken voor een laadpaal?',
        answer:
          'Ja, wij breiden of verzwaren uw installatie zodat uw laadpaal veilig kan worden aangesloten, inclusief dynamic load balancing.',
      },
      {
        question: 'Bedienen jullie ook Schuytgraaf en Rijkerswoerd?',
        answer:
          'Zeker, de zuidelijke wijken Schuytgraaf, Elderveld en Rijkerswoerd horen bij ons werkgebied en worden regelmatig door onze monteurs bezocht.',
      },
    ],
  },

  veenendaal: {
    metaTitle: 'Elektricien Veenendaal | Vakkundig | ElektRickificatie',
    metaDescription:
      'Elektricien voor Veenendaal, Dragonder, Petenbos en De Faktorij. Van storing tot zonnepanelen en laadpaal. Snel ter plaatse. Bel of app direct.',
    keywords:
      'elektricien Veenendaal, meterkast vervangen Veenendaal, spoed elektricien Veenendaal, zonnepanelen Veenendaal, laadpaal Dragonder, elektricien Petenbos',
    subheading:
      'Veenendaal ligt aan de Gelderse Vallei en wordt vanuit Maasbommel doorgaans binnen 30 tot 45 minuten bereikt. Wij verzorgen de elektrotechniek voor het centrum, Veenendaal-Oost, Dragonder, Petenbos en De Faktorij: van storing tot complete verduurzaming.',
    benefits: [
      'Ter plaatse binnen 30 tot 45 minuten',
      'Kennis van de Veenendaalse woningvoorraad',
      'Van kleine storing tot meterkastmodernisering',
      'Verduurzaming: PV, thuisbatterij en laadpaal',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'De Veenendaalse woningvoorraad',
        paragraphs: [
          'Veenendaal kent een compacte, dichtbebouwde woningvoorraad met een mix van oudere wijken en nieuwere uitbreidingen zoals Dragonder en De Faktorij. In de oudere wijken treffen we regelmatig verouderde groepenkasten aan; in nieuwere woningen ontbreekt vaak reserve voor verduurzaming.',
          'Wij brengen uw installatie in kaart en adviseren eerlijk over wat er nodig is: vernieuwen, uitbreiden of slim aanpassen voor laadpaal, warmtepomp of thuisbatterij.',
        ],
        bullets: [
          'Meterkastmodernisering in oudere wijken',
          'Uitbreiding in Dragonder en De Faktorij',
          'Laadpaal op oprit of in de parkeerkelder',
          'Zonnepanelen en thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Veenendaal en directe omgeving',
        paragraphs: [
          'Wij werken in de hele gemeente Veenendaal en de directe omgeving richting Ede, Rhenen en Renkum. Onze monteurs combineren deze route met hun werk in de Gelderse Vallei.',
          'Voor het Veenendaalse bedrijfsleven zijn wij een vaste partner voor storingen, onderhoud en laadinfrastructuur.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners van Veenendaal ons voor bellen',
        paragraphs: [
          'Storingshulp, meterkastvervanging en laadpalen zijn de meest gevraagde werkzaamheden. Met veel daken met zonnepanelen groeit ook hier de vraag naar thuisbatterijen snel.',
          'Ook slimme energiemanagementsystemen zien wij in opmars: met een dynamisch contract en een EMS verlaagt u uw stroomrekening zonder dat u er omkijken naar heeft.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Veenendaal',
        paragraphs: [
          'Via de N322, de A50 en de A12 richting Ede bereiken wij Veenendaal doorgaans binnen 30 tot 45 minuten. Bij drukte rond Ede of de A12 varieert de reistijd.',
          'Voor geplande klussen combineren wij meerdere opdrachten in de Gelderse Vallei, zodat u niet betaalt voor onnodige reistijd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Veenendaal zijn?',
        answer:
          'Doorgaans binnen 30 tot 45 minuten, afhankelijk van het verkeer rond Ede en de A12. Bij spoed krijgt u direct onze verwachte aankomsttijd door.',
      },
      {
        question: 'Werken jullie ook in omliggende dorpen als Ede en Bennekom?',
        answer:
          'Ja, wij werken in de hele regio, inclusief Ede, Bennekom, Rhenen en Renkum. Zie ook onze aparte pagina voor Ede.',
      },
      {
        question: 'Kunnen jullie mijn meterkast klaarmaken voor verduurzaming?',
        answer:
          'Ja, wij bereiden installaties voor op warmtepomp, laadpaal en thuisbatterij: verzwaring, extra groepen en slimme aansturing waar nodig.',
      },
      {
        question: 'Verzorgen jullie ook zakelijk werk in Veenendaal?',
        answer:
          'Zeker, wij zijn actief voor bedrijven in Veenendaal: verdeelkasten, lichtlijnen, laadinfrastructuur en periodieke NEN 3140-keuringen.',
      },
    ],
  },

  ede: {
    metaTitle: 'Elektricien Ede | 24/7 spoedservice | ElektRickificatie',
    metaDescription:
      'Elektricien voor Ede, Kernhem, Veldhuizen, Rietkampen en Bennekom. Van storing tot zonnepanelen en laadpaal. Snel ter plaatse. Bel of app nu.',
    keywords:
      'elektricien Ede, meterkast vervangen Ede, spoed elektricien Ede, zonnepanelen Bennekom, laadpaal Rietkampen, elektricien Kernhem Veldhuizen',
    subheading:
      'Ede ligt aan de Veluwezoom en de Gelderse Vallei en wordt vanuit Maasbommel doorgaans binnen 30 tot 45 minuten bereikt. Wij zijn er voor particulieren en bedrijven in Ede-Centrum, Kernhem, Veldhuizen, Rietkampen en Bennekom.',
    benefits: [
      'Ter plaatse binnen 30 tot 45 minuten',
      'Kennis van na-oorlogse wijken en Veluwse woningen',
      'Van kleine storing tot complete installatievernieuwing',
      'Verduurzaming: PV, thuisbatterij en laadpaal',
      '24/7 storingsdienst, ook weekend en feestdag',
      'Werk volgens NEN 1010 en NEN 3140',
    ],
    sections: [
      {
        id: 'woningvoorraad',
        heading: 'Van Ede-Centrum tot de Veluwezoom',
        paragraphs: [
          'Ede-Centrum en Veldhuizen kennen oudere woningen met soms wat verouderde installaties; Kernhem en Rietkampen zijn na-oorlogse en jongere wijken waar de meterkast vaak krap bemeten is. In Bennekom en aan de Veluwezoom staan ruime woningen met veel apparatuur.',
          'Wij werken in al deze woningtypen en passen onze aanpak daarop aan: waar nodig een complete vernieuwing, waar mogelijk een gerichte uitbreiding voor laadpaal of thuisbatterij.',
        ],
        bullets: [
          'Installatievernieuwing in oudere wijken',
          'Meterkastuitbreiding in Kernhem en Rietkampen',
          'Laadpaal op oprit of in carport',
          'Zonnepanelen en thuisbatterij op ruime daken',
        ],
      },
      {
        id: 'kernen',
        heading: 'Ede en Bennekom',
        paragraphs: [
          'Wij werken in de hele gemeente Ede, inclusief Bennekom, Lunteren, Ederveen en de Veluwse kernen. Onze monteurs combineren deze route met hun werk in Veenendaal en Arnhem.',
          'Voor het Edese bedrijfsleven — van de bedrijventerreinen tot het toerisme aan de Veluwezoom — verzorgen wij storingen, onderhoud en laadinfrastructuur.',
        ],
      },
      {
        id: 'interventies',
        heading: 'Waar inwoners van Ede ons voor inschakelen',
        paragraphs: [
          'Storingshulp, meterkastmodernisering en laadpalen vormen de top-drie van aanvragen uit Ede. Met veel ruime daken groeit ook de vraag naar zonnepanelen en thuisbatterijen snel.',
          'Ook ouders met jonge kinderen vragen regelmatig om extra aardlekbeveiliging en moderne rookmelders; daar maken wij snel en netjes tijd voor vrij.',
        ],
      },
      {
        id: 'routes',
        heading: 'Van Maasbommel naar Ede',
        paragraphs: [
          'Via de N322, de A50 en de A12 richting Ede bereiken wij de stad doorgaans binnen 30 tot 45 minuten. Bij drukte rond de A12 varieert de reistijd; bij spoed krijgt u direct onze verwachte aankomsttijd door.',
          'Voor geplande klussen combineren wij meerdere opdrachten in de regio, zodat u niet betaalt voor onnodige reistijd.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunt u in Ede zijn?',
        answer:
          'Doorgaans binnen 30 tot 45 minuten, afhankelijk van het verkeer rond de A12. Bij spoed krijgt u direct onze verwachte aankomsttijd door.',
      },
      {
        question: 'Werken jullie ook in Bennekom en Lunteren?',
        answer:
          'Ja, wij werken in de hele gemeente Ede, dus ook in Bennekom, Lunteren, Ederveen en de Veluwse kernen.',
      },
      {
        question: 'Kunnen jullie mijn na-oorlogse woning veilig maken?',
        answer:
          'Ja, wij moderniseren regelmatig na-oorlogse installaties: nieuwe bedrading, aardlekbeveiliging en een moderne groepenkast volgens NEN 1010.',
      },
      {
        question: 'Werken jullie ook voor bedrijven aan de Veluwezoom?',
        answer:
          'Zeker, wij zijn actief voor het Edese bedrijfsleven: verdeelkasten, lichtlijnen, laadinfrastructuur en periodieke NEN 3140-keuringen.',
      },
    ],
  },
};
