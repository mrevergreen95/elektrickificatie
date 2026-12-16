export interface ServiceSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceSEOContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  subheading: string;
  benefits: string[];
  sections: ServiceSection[];
  faqs: ServiceFAQ[];
}

export const serviceContent: Record<string, ServiceSEOContent> = {
  'groepenkast-meterkast-vervangen': {
    metaTitle: 'Meterkast vervangen Maasbommel | ElektRickificatie',
    metaDescription:
      'Uw oude groepenkast vervangen door een moderne, veilige installatie volgens NEN 1010. Van advies tot strakke oplevering. Vraag vandaag nog uw offerte aan.',
    keywords:
      'meterkast vervangen Maasbommel, groepenkast vervangen, nieuwe meterkast kosten, groepenkast moderniseren, NEN 1010 groepenkast, elektricien meterkast Gelderland',
    subheading:
      'Een verouderde groepenkast met losse zekeringen of smeltveiligheden is vaak het zwakke punt in uw installatie. Wij vervangen uw meterkast volledig volgens NEN 1010, met hoofdschakelaar, aardlekautomaten en overspanningsbeveiliging — klaar voor inductie, warmtepomp, laadpaal en zonnepanelen.',
    benefits: [
      'Volledige vervanging volgens de actuele NEN 1010-norm',
      'Altijd inclusief overspanningsbeveiliging type 1+2',
      'Overzichtelijk gelabelde groepen en nette kabelgoten',
      'Direct geschikt voor 3-fase verbruikers en laadinfrastructuur',
      'Eén aanspreekpunt van inventarisatie tot oplevering',
      'Werkrapport en installatiecertificaat bij oplevering',
    ],
    sections: [
      {
        id: 'signalen',
        heading: 'Wanneer uw groepenkast aan vervanging toe is',
        paragraphs: [
          'Herkenbaar aan smeltveiligheden in plaats van automaten, een kast zonder aardlekbeveiliging, of warme geleidingen bij het koken met meerdere apparaten tegelijk. Ook een kast die geen ruimte meer biedt voor extra groepen is een duidelijk signaal dat moderniseren slimmer is dan uitbreiden.',
          'In veel oudere woningen in Maas en Waal treft nog een 1-fase installatie aan uit de jaren zestig en zeventig. Die installaties zijn berekend op een fractie van het huidige verbruik en zijn praktisch onmogelijk uit te breiden naar 3-fase zonder volledige vervanging.',
        ],
        bullets: [
          'Smeltveiligheden of keramische zekeringen',
          'Geen of verouderde aardlekbeveiliging',
          'Kast zonder overspanningsbeveiliging',
          'Ruimtegebrek voor extra groepen of krachtstroom',
        ],
      },
      {
        id: 'werkwijze',
        heading: 'Onze vervangingsprocedure stap voor stap',
        paragraphs: [
          'We starten met een inventarisatie van uw huidige installatie en gewenste verbruikers. Vervolgens berekenen wij het juiste aantal groepen, de juiste aardlekverdeling en de benodigde aansluitcapaciteit bij de netbeheerder. Alleen als die berekening klopt, bestellen wij de kast.',
          'Op de werkdag zelf wordt de stroom planmatig afgekoppeld, wordt de oude installatie ontmanteld en wordt de nieuwe kast aangesloten met splijtbuis, nieuwe zekeringenkabels en correcte labelvoorziening. Wij testen elke groep met een installatiemeter en leveren uw kast op met een werkrapport.',
        ],
        bullets: [
          'Adviesgesprek en groepenberekening vooraf',
          'Aanvraag aansluitingswijziging bij de netbeheerder',
          'Vakkundige ontmanteling en nieuwe aansluiting',
          'Meetrapport en labelvoorziening bij oplevering',
        ],
      },
      {
        id: 'na-vervangen',
        heading: 'Wat u na de vervanging allemaal kunt',
        paragraphs: [
          'Met een moderne 3-fase groepenkast schakelt u probleemloos een inductiekookplaat, warmtepomp, laadpaal of thuisbatterij in. De overspanningsbeveiliging beschermt bovendien al uw elektronica bij blikseminslag of netstoringen.',
          'Wij documenteren elke groep overzichtelijk, zodat latere uitbreidingen of een keuring eenvoudig en snel kunnen plaatsvinden. Dat bespaart op termijn aanzienlijk op servicebezoeken.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe lang duurt het vervangen van een complete meterkast?',
        answer:
          'Een standaard vervanging doet onze monteur doorgaans binnen één werkdag, inclusief testen en oplevering. Bij een complexere situatie, bijvoorbeeld met krachtstroom of een verzwaring door de netbeheerder, rekenen wij twee dagen.',
      },
      {
        question: 'Kan ik zelf de netbeheerder bellen voor een verzwaring?',
        answer:
          'Dat kan, maar het is handiger als wij dit regelen. Wij weten precies welke documentatie de netbeheerder nodig heeft en kunnen de verzwaring combineren met de vervanging, zodat u één keer zonder stroom zit.',
      },
      {
        question: 'Welke norm geldt er voor een nieuwe groepenkast?',
        answer:
          'Wij werken uitsluitend volgens NEN 1010, de Nederlandse veiligheidsnorm voor laagspanningsinstallaties. Uw installatie krijgt aardlekautomaten, een hoofdschakelaar en overspanningsbeveiliging conform deze norm.',
      },
      {
        question: 'Moet de stroom de hele dag uit tijdens de vervanging?',
        answer:
          'Nee, wij plannen de uitschakeling zorgvuldig. In de meeste gevallen is de stroom slechts enkele uren afgekoppeld, zodat u aan het eind van de dag weer volledig kunt beschikken over uw installatie.',
      },
    ],
  },

  'extra-groep-perilex-krachtstroom': {
    metaTitle: 'Extra groep en krachtstroom aanleggen | ElektRickificatie',
    metaDescription:
      'Perilex-aansluiting of aparte groep nodig voor inductie, airco, oven of warmtepomp? Vakkundig aangelegd volgens NEN 1010. Vraag vandaag een offerte aan.',
    keywords:
      'extra groep aanleggen, Perilex aansluiting, krachtstroom woning, groep uitbreiden inductiekookplaat, krachtstroom airco, elektricien Maasbommel',
    subheading:
      'Zware verbruikers zoals een inductiekookplaat, airconditioning, separate oven of warmtepomp vragen een eigen groep of zelfs een Perilex- of krachtstroomaansluiting. Wij berekenen de benodigde belasting, leggen de groep aan en sluiten uw apparaat vakkundig en veilig aan.',
    benefits: [
      'Juiste groepenberekening vooraf, geen verrassingen achteraf',
      'Perilex-, 1-fase- of 3-fase aansluiting op maat',
      'Nette leidingvoering in splijtbuis of kabelgoot',
      'Directe aansluiting op uw bestaande aardlekautomaten',
      'Geschikt voor inductie, airco, oven, wasdroger en warmtepomp',
      'Inclusief keuring en meetrapport na oplevering',
    ],
    sections: [
      {
        id: 'wanneer-extra-groep',
        heading: 'Wanneer een extra groep nodig is',
        paragraphs: [
          'Een inductiekookplaat trekt in de praktijk meer dan 7 kW piekvermogen, een airconditioner blijft langdurig continu belast en een wasdroger heeft een aanzienlijke aanloopstroom. Deel deze apparaten één groep, dan slaat uw aardlekbeveiliging vaker uit dan u lief is.',
          'De norm schrijft voor dat bepaalde verbruikers op een eigen groep worden aangesloten. Wij toetsen uw installatie op deze eisen en leggen de groepen aan waar ze horen — met de juiste kabeldikte en beveiliging.',
        ],
        bullets: [
          'Inductiekookplaat: 1- of 2-fase eigen groep of Perilex',
          'Airconditioning: aparte aardlekgroep volgens fabrikantvoorschrift',
          'Oven of vaatwasser: eigen groep bij hoge belasting',
          'Warmtepomp: eigen krachtstroomgroep met correcte beveiliging',
        ],
      },
      {
        id: 'perilex-uitgelegd',
        heading: 'Perilex en krachtstroom in de woning',
        paragraphs: [
          'Perilex is de vijfpolige aansluiting waarmee u 3-fase 400 V in huis haalt, standaard bij de meeste hedendaagse inductiekookplaten. Krachtstroom gaat verder dan Perilex en wordt toegepast bij zware motoren, laadpalen met hogere laadstroom en zakelijke installaties.',
          'Wij leggen de leiding vanaf de groepenkast zorgvuldig aan, monteren de juiste wandcontactdoos of Perilexcontactdoos en testen de installatie met een installatiemeter. U ontvangt een meetrapport waarmee u bij een latere verkoop of keuring goed zit.',
        ],
      },
      {
        id: 'kosten-en-planning',
        heading: 'Wat u van ons mag verwachten',
        paragraphs: [
          'Wij plannen de werkzaamheden op een moment dat de storing voor u het minst hinderlijk is en geven vooraf een heldere offerte. De aanleg van één extra groep met leidingvoering is doorgaans binnen een halve dag afgerond.',
          'Na oplevering testen we samen met u alle aangesloten apparaten. Eventuele vragen over het gebruik van uw nieuwe aansluiting beantwoorden wij direct ter plaatse.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat is het verschil tussen een Perilex-aansluiting en krachtstroom?',
        answer:
          'Perilex is de standaard vijfpolige aansluiting in woningen voor 3-fase 400 V, bijvoorbeeld voor een inductiekookplaat. Krachtstroom is de bredere term voor driefasige voeding en wordt toegepast bij zwaardere aansluitingen zoals laadpalen en industriële apparatuur.',
      },
      {
        question: 'Kan ik zelf een groep in de kast toevoegen?',
        answer:
          'Wij raden dit ten sterkste af. Een groep correct berekenen, beveiligen en labelen is precisiewerk volgens NEN 1010 en vereist een installatiemeter voor de controle. Zelf aanpassen is bovendien niet toegestaan zonder vakkennis.',
      },
      {
        question: 'Hoeveel extra groepen passen er in mijn kast?',
        answer:
          'Dat hangt af van het merk, het formaat en de aansluitcapaciteit van uw huidige kast. Tijdens een korte inventarisatie zien wij direct wat er nog in past en adviseren wij desnoods over een modernisering of verzwaring.',
      },
      {
        question: 'Werkt u ook in de avonduren of weekenden?',
        answer:
          'Ja, onze storingsdienst is 24/7 bereikbaar. Voor geplande uitbreidingen plannen wij doorgaans een rustig moment op werkdagen, zodat de overlast voor u zo klein mogelijk is.',
      },
    ],
  },

  '1-fase-naar-3-fase-ombouwen': {
    metaTitle: 'Verzwaren naar 3-fase aansluiting | ElektRickificatie',
    metaDescription:
      'Van 1-fase naar 3-fase: uw meterkast vakkundig verzwaard voor laadpaal, warmtepomp of zonnepanelen. Regeling met netbeheerder mogelijk. Offerte aanvragen.',
    keywords:
      '1-fase naar 3-fase, aansluiting verzwaren, krachtstroom aanvragen, 3-fase meterkast, verzwaring aanvragen netbeheerder, elektricien Gelderland',
    subheading:
      'Een 1-fase aansluiting levert maximaal zo’n 3,7 kW, terwijl een moderne huishouding met laadpaal, warmtepomp en zonnepanelen ruim daarboven zit. Wij verzwaren uw installatie naar 3-fase, regelen de netbeheerder en bouwen uw meterkast vakkundig om.',
    benefits: [
      'Volledige regeling met de netbeheerder door ons',
      'Nieuwe 3-fase meter en omgebouwde groepenkast',
      'Klaar voor laadpaal, warmtepomp, thuisbatterij en PV',
      'Minimale stroomonderbreking tijdens de ombouw',
      'Conforme installatie volgens NEN 1010',
      'Meetrapport en certificaat bij oplevering',
    ],
    sections: [
      {
        id: 'waarom-3-fase',
        heading: 'Waarom verzwaren naar 3-fase?',
        paragraphs: [
          'Met een 3-fase aansluiting verdeelt u uw verbruik over drie fasen, waardoor u aanzienlijk meer vermogen kunt afnemen zonder overbelasting. Dat is essentieel zodra u een laadpaal met meer dan 11 kW, een all-electric warmtepomp of een groter zonnepanelenarray met omvormer wilt plaatsen.',
          'Ook voor een thuisbatterij met 3-fase omvormer of een zakelijke installatie is 3-fase vrijwel altijd de juiste keuze. Zonder verzwaring loopt u tegen netcongestie en veelvuldig uitslaande automaten aan.',
        ],
        bullets: [
          'Laadpaal boven 3,7 kW vraagt vaak 3-fase',
          'Warmtepomp all-electric vraagt krachtstroom',
          'PV-installatie met 3-fase omvormer',
          'Toekomstbestendigheid voor extra verbruikers',
        ],
      },
      {
        id: 'procedure',
        heading: 'Van aanvraag tot 3-fase installatie',
        paragraphs: [
          'Wij starten met een aansluitingscontrole en dienen namens u de verzwaring in bij de netbeheerder. De netbeheerder plaatst een nieuwe 3-fase meter, waarna wij uw groepenkast ombouwen met de juiste hoofdschakelaar, aardlekverdeling en labelvoorziening.',
          'De totale doorlooptijd hangt af van de planning van de netbeheerder, vaak enkele weken. Wij coördineren beide partijen zodat de ombouw van uw kast zo kort mogelijk na de meterwissel plaatsvindt en u zonder dubbele kosten zit.',
        ],
      },
      {
        id: 'na-verzwaring',
        heading: 'Wat verzwaring u verder oplevert',
        paragraphs: [
          'Na de verzwaring kunt u alle elektrische plannen uitvoeren zonder nóg een keer te hoeven verzwaren. Dat maakt de investering op termijn aantrekkelijk, zeker wanneer u in stappen verduurzaamt.',
          'Wij leveren een complete documentatie op, zodat latere installateurs, keurders of kopers van uw woning direct zien wat er aangelegd is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel kost een verzwaring naar 3-fase?',
        answer:
          'De netbeheerder hanteert een eigen tarief voor de verzwaring en de meterwissel. Onze offerte omvat de ombouw van uw groepenkast en de elektrotechnische aanpassingen. Wij lichten vooraf precies toe wat van wie komt, zodat u nooit voor verrassingen komt te staan.',
      },
      {
        question: 'Hoe lang duurt het voordat de verzwaring gereed is?',
        answer:
          'De netbeheerder heeft doorgaans enkele weken nodig voor de meterwissel. Onze ombouw van uw groepenkast plannen wij direct na die meterwissel in, zodat alles in één keer klopt.',
      },
      {
        question: 'Kan ik ook tijdelijk 3-fase aanvragen, bijvoorbeeld voor een bouwplaats?',
        answer:
          'Ja, wij verzorgen ook tijdelijke krachtstroomaansluitingen voor bouwplaatsen of evenementen. Neem contact op zodat wij uw situatie kunnen inventariseren.',
      },
      {
        question: 'Moet mijn hele woning opnieuw bekabeld worden?',
        answer:
          'Nee, in de meeste gevallen volstaat het ombouwen van de groepenkast en het aanpassen van de hoofdaansluiting. Bestaande groepen en leidingen blijven intact, tenzij de isolatie of beveiliging verouderd is.',
      },
    ],
  },

  'elektra-renovatie-nieuwbouw': {
    metaTitle: 'Elektra bij renovatie & nieuwbouw | ElektRickificatie',
    metaDescription:
      'Volledige elektrotechnische installatie voor nieuwbouw, verbouwing, keuken of badkamer. Van leidingwerk tot domotica. Plan een vrijblijvend adviesgesprek.',
    keywords:
      'elektra nieuwbouw, elektra renovatie, elektra verbouwing, complete installatie woning, elektricien nieuwbouw Maasbommel, elektrotechnisch installateur',
    subheading:
      'Bij nieuwbouw of een ingrijpende verbouwing is de elektra het zenuwstelsel van uw woning. Wij ontwerpen en realiseren de complete elektrotechnische installatie — van leidingwerk en schakelmateriaal tot data, verlichting en slimme domotica.',
    benefits: [
      'Eén aanspreekpunt voor alle elektrotechnische disciplines',
      'Afstemming met uw aannemer en andere bouwpartners',
      'Toekomstbestendig ontwerp met voldoende reserveruimte',
      'Integratie van zonnepanelen, laadpaal en domotica vooraf meegenomen',
      'Strakke afwerking in splijtbuis of free-of-charge ingefreesd',
      'Oplevering volgens NEN 1010 met meetrapport',
    ],
    sections: [
      {
        id: 'ontwerpfase',
        heading: 'Van plattegrond naar elektrisch ontwerp',
        paragraphs: [
          'Wij vertalen uw plattegrond naar een doordacht elektrisch schema: waar komen de wandcontactdozen, waar hangt de verlichting, waar loopt data en waar moet ruimte zijn voor toekomstige verbruikers. Deze fase bepaalt het gebruikscomfort van de komende decennia.',
          'We kijken verder dan de basis. Denk aan een aparte groep voor een toekomstige laadpaal, een leidingvoering richting dak voor zonnepanelen en een centrale plek voor een thuisbatterij of slimme meterkast. Dat soort voorbereiding is achteraf niet meer goedkoop in te halen.',
        ],
        bullets: [
          'Schakel- encontactdozenschema per ruimte',
          'Datavoorzieningen en UTP-netwerk ingepland',
          'Reserveruimte in de groepenkast voor uitbreiding',
          'Leidingvoering richting dak en technische ruimte',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Strakke uitvoering in de bouw',
        paragraphs: [
          'Tijdens de ruwbouwfase freesen of sawen wij de leidingen in, monteren wij inbouwdozen en leggen wij de kabeltrajecten. In de afbouwfase volgen schakelmateriaal, armaturen en de uiteindelijke aansluiting op de groepenkast.',
          'Wij stemmen ons werk af met uw aannemer, timmerlieden en installateurs, zodat er geen wachttijden of dubbel werk ontstaat. Na oplevering testen wij elke groep, elke schakelaar en elk stopcontact.',
        ],
      },
      {
        id: 'keuken-badkamer',
        heading: 'Keuken, badkamer en andere sfeergebieden',
        paragraphs: [
          'De keuken en badkamer vragen bijzondere aandacht: vochtige ruimtes hebben eigen eisen aan beveiliging, IP-waarde en afstand tot waterpunten. Wij ontwerpen deze ruimtes conform de norm en met oog voor afwerking.',
          'Ook aanbouwen, zolders en garages leggen wij compleet aan, inclusief buitenverlichting, waterdichte stopcontacten en eventuele laadinfrastructuur bij een carport.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Op welk moment in de bouw moet ik jullie inschakelen?',
        answer:
          'Het beste moment is vóór het plaatsen van de vloeren en wanden, zodat leidingen nog mooi ingefreesd kunnen worden. Maar ook bij een lopende verbouwing kunnen wij vaak nog slim meeschuiven.',
      },
      {
        question: 'Leveren jullie ook het schakelmateriaal?',
        answer:
          'Ja, wij leveren en monteren schakelmateriaal van gerenommeerde merken. Heeft u een eigen smaak of merkvoorkeur, dan stemmen wij daar onze inkoop op af.',
      },
      {
        question: 'Kunnen jullie ook domotica integreren in de nieuwbouw?',
        answer:
          'Zeker. Van slimme verlichting en verwarming tot een volledige Home Assistant-installatie. We adviseren vooraf welke kabels en voorzieningen er dan nodig zijn.',
      },
      {
        question: 'Krijgen wij een certificaat bij oplevering?',
        answer:
          'Ja, na oplevering ontvangt u een meetrapport en installatiecertificaat. Dat is belangrijk voor verzekeringen, garantie en een latere verkoop van de woning.',
      },
    ],
  },

  'stopcontacten-schakelaars-bedrading': {
    metaTitle: 'Stopcontacten en bedrading aanleggen | ElektRickificatie',
    metaDescription:
      'Nieuwe wandcontactdozen, schakelmateriaal en veilige vervanging van verouderde bedrading. Netjes weggewerkt en gekeurd. Vraag vandaag een offerte aan.',
    keywords:
      'stopcontacten aanleggen, schakelaar vervangen, bedrading vervangen, nieuwe wandcontactdoos, verouderde bedrading vervangen, elektricien Maasbommel',
    subheading:
      'Te weinig stopcontacten, oude schakelaars of bedrading uit de jaren zeventig: het zijn kleine ingrepen met groot effect op comfort en veiligheid. Wij leggen nieuwe wandcontactdozen en schakelingen aan en vervangen verouderde bedrading vakkundig.',
    benefits: [
      'Extra stopcontacten precies waar u ze nodig heeft',
      'Vervanging van verouderde of onveilige bedrading',
      'Nette afwerking in splijtbuis, plintkanaal of ingefreesd',
      'Moderne schakelmateriaal in elke stijl',
      'Geschikt voor schakelschema’s zoals hotelschakeling',
      'Keuring en meting na oplevering',
    ],
    sections: [
      {
        id: 'verouderde-bedrading',
        heading: 'Verouderde bedrading herkennen en vervangen',
        paragraphs: [
          'Bedrading met rubberen of papieren isolatie, kabels zonder aardgeleider en losse schakelmateriaal zonder kinderveiligheid zijn tekenen van een installatie uit een vroegere bouwperiode. Deze bedrading verliest isolatiewaarde en kan bij belasting warm worden.',
          'Wij vervangen de kabels gecontroleerd, per ruimte of in één keer door de hele woning. Daarbij leggen we tegelijkertijd een aardgeleider aan en maken we de installatie klaar voor aardlekbeveiliging volgens de huidige norm.',
        ],
        bullets: [
          'Rubber- of papiergeïsoleerde kabels vervangen',
          'Aanleggen van aardgeleiders waar die ontbreken',
          'Vervanging van oude schakelmateriaal en dozen',
          'Aansluiten op moderne aardlekautomaten',
        ],
      },
      {
        id: 'schakelschema',
        heading: 'Denk aan het juiste schakelschema',
        paragraphs: [
          'Een enkele schakeling volstaat niet altijd. Voor gangen, trappen en grote ruimtes zijn wisselschakelingen of kruisschakelingen comfortabeler. Voor kamers met twee deuren of bij slaapkamers met nachtverlichting is een hotelschakeling handig.',
          'Wij bespreken met u per ruimte wat het prettigste schema is en leggen het daarop aan. Ook dimmers, bewegingssensoren en timersystemen behoren tot de mogelijkheden.',
        ],
      },
      {
        id: 'afwerking',
        heading: 'Strakke afwerking, geen gedoe',
        paragraphs: [
          'Wij werken zo mogelijk met ingefreesde leidingen of met splijtbuis die strak langs plinten en hoeken loopt. Na afloop wordt alles netjes bijgewerkt zodat u nauwelijks ziet waar we gewerkt hebben.',
          'Ook buiten leggen wij waterdichte stopcontacten en schakelaars aan, bijvoorbeeld voor een tuinhuis, carport of terrasverlichting.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook in bewoonde staat vervangen?',
        answer:
          'Ja, wij werken zo veel mogelijk kamer voor kamer, zodat u gedurende de werkzaamheden gewoon kunt blijven wonen. Wij beschermen meubels en vloeren en ruimen ons werk netjes op.',
      },
      {
        question: 'Wat kost het aanleggen van één extra stopcontact?',
        answer:
          'Dat hangt af van de afstand tot de groepenkast en de gewenste afwerking. Tijdens een korte inventarisatie geven wij direct een heldere prijsindicatie.',
      },
      {
        question: 'Moeten nieuwe stopcontacten een aardgeleider hebben?',
        answer:
          'Ja, moderne wandcontactdozen worden aangesloten op een aardgeleider en aardlekbeveiliging. Dat is een veiligheidseis uit NEN 1010 die wij altijd in acht nemen.',
      },
      {
        question: 'Kunnen jullie ook USB-stopcontacten plaatsen?',
        answer:
          'Zeker, wij monteren ook wandcontactdozen met ingebouwde USB-lading, handig voor nightstands, bureaus en keukenbladen.',
      },
    ],
  },

  'spoed-storingsdienst-24-7': {
    metaTitle: '24/7 Spoedservice bij stroomstoring | ElektRickificatie',
    metaDescription:
      'Dag en nacht direct hulp bij stroomuitval, kortsluiting of uitslaande aardlekschakelaar. Snelle storingsdiagnose en herstel. Bel onze 24/7-lijn nu.',
    keywords:
      'elektricien spoed, stroomuitval hulp, kortsluiting elektricien, aardlek stroom uit, 24/7 elektricien, spoed storingsdienst Gelderland',
    subheading:
      'Plotseling stroom uit, brandlucht in de meterkast of een aardlekschakelaar die steeds opnieuw uitslaat: dit zijn situaties waarin u niet kunt wachten. Onze storingsdienst is dag en nacht bereikbaar en komt zo snel mogelijk ter plaatse om uw installatie weer veilig werkend te maken.',
    benefits: [
      '24/7 bereikbaar, ook ’s nachts en in weekenden',
      'Snelle storingsdiagnose met professionele meetapparatuur',
      'Directe herstelmogelijkheden ter plaatse',
      'Veilige werkwijze volgens NEN 3140',
      'Heldere communicatie over oorzaak en oplossing',
      'Opvolgend onderhoudsadvies om herhaling te voorkomen',
    ],
    sections: [
      {
        id: 'eerste-hulp',
        heading: 'Wat u zelf al kunt controleren',
        paragraphs: [
          'Wanneer de stroom uitvalt, controleer dan eerst of de hoofdschakelaar en de aardlekautomaten in uw groepenkast omhoog staan. Reset nooit herhaaldelijk een aardlekschakelaar die steeds uitslaat: dat is vaak een teken van een isolatiefout of een defect apparaat.',
          'Koppel verdachte apparaten — wasmachine, droger, boiler, laadpaal — los en probeer opnieuw. Blijft de stroom uit of ruikt u brandlucht, schakel dan de hoofdschakelaar uit en bel direct onze storingsdienst.',
        ],
        bullets: [
          'Controleer hoofdschakelaar en aardlekautomaten',
          'Ontkoppel zware apparaten en probeer opnieuw',
          'Reset nooit herhaaldelijk een uitslaande aardlek',
          'Bij brandlucht: hoofdschakelaar uit en direct bellen',
        ],
      },
      {
        id: 'onze-diagnose',
        heading: 'Gerichte diagnose in plaats van gokken',
        paragraphs: [
          'Met isolatieweerstandsmeters, installatietesters en thermografische camera’s lokaliseren wij de storing doorgaans binnen korte tijd. Vaak zit het probleem in een losse klem, een defect apparaat, beschadigde bedrading of een verouderde aardlek.',
          'Wij herstellen niet alleen de acute storing, maar lichten ook toe wat de onderliggende oorzaak was. Zo voorkomt u dat u over twee weken weer voor hetzelfde probleem staat.',
        ],
      },
      {
        id: 'nazorg',
        heading: 'Na de spoed: preventie en advies',
        paragraphs: [
          'Na herstel ontvangt u indien gewenst een adviesrapport met aanbevelingen. Denk aan het vervangen van een verouderde groepenkast, het verdelen van belasting over extra groepen of het plaatsen van een overspanningsbeveiliging.',
          'Voor bedrijven en VvE’s bieden wij ook preventief onderhoudscontracten aan, zodat storingen zoveel mogelijk worden voorkomen.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunnen jullie er zijn bij een spoedstoring?',
        answer:
          'Wij streven ernaar om bij spoed binnen een uur ter plaatse te zijn in onze directe omgeving. In de ruime regio Maas en Waal, Nijmegen en Arnhem hanteren wij een snelle opkomsttijd.',
      },
      {
        question: 'Wat kost een spoedoproep?',
        answer:
          'Voor spoed buiten kantoortijden hanteren wij een hoger uurtarief. U hoort vooraf precies waar u aan toe bent; wij werken nooit zonder dat u de prijs kent.',
      },
      {
        question: 'Kan ik zelf een aardlekschakelaar resetten?',
        answer:
          'Eenmalig resetten mag, maar als de aardlek steeds opnieuw uitslaat is er een onderliggende oorzaak. Herhaaldelijk resetten kan schade veroorzaken; bel dan onze storingsdienst.',
      },
      {
        question: 'Werken jullie ook op zondag en feestdagen?',
        answer:
          'Ja, onze storingsdienst is 24/7 actief, dus ook op zondagen en feestdagen. U kunt ons altijd bellen op ons normale telefoonnummer.',
      },
    ],
  },

  'elektrotechnisch-onderhoud-diagnose': {
    metaTitle: 'Elektrotechnisch onderhoud en diagnose | ElektRickificatie',
    metaDescription:
      'Isolatiefouten gericht doormeten, installaties vakkundig hersteld en preventief onderhoud. Zo blijft uw installatie betrouwbaar. Plan een onderhoudsbeurt.',
    keywords:
      'elektra onderhoud, storingsdiagnose elektrische installatie, isolatieweerstand meten, installatie reparatie elektricien, preventief onderhoud elektra',
    subheading:
      'Niet elke storing is acuut; veel problemen ontstaan sluipend door losse klemmen, verouderde isolatie of overbelaste groepen. Wij doormeten uw installatie gericht, herstellen wat nodig is en houden uw installatie met periodiek onderhoud betrouwbaar.',
    benefits: [
      'Gerichte meting in plaats van zoeken op gevoel',
      'Isolatieweerstand-, continuïteits- en impedantiemetingen',
      'Thermografische inspectie van klemmen en rails',
      'Preventief aandraaien en vervangen van slijtageonderdelen',
      'Digitaal meetrapport als onderleg voor later',
      'Onderhoudscontracten voor bedrijven en VvE’s',
    ],
    sections: [
      {
        id: 'diagnose',
        heading: 'Gerichte diagnose met professionele meetapparatuur',
        paragraphs: [
          'Wij meten isolatieweerstand, aardloopimpedantie, circuitimpedantie en belastingsstromen volgens NEN 3140. Die waarden vertellen ons of een kabel, apparaat of beveiliging nog binnen de aanvaardbare grenzen opereert.',
          'Daarnaast maken wij thermografische opnames van de groepenkast en verdeelinstallaties. Warme klemmen of overbelaste rails worden zo zichtbaar voordat ze uitvallen.',
        ],
        bullets: [
          'Isolatieweerstandsmeting per kring',
          'Aardloop- en lusimpedantiemeting',
          'Thermografie van verdeelkasten',
          'Belastingsmeting bij zware verbruikers',
        ],
      },
      {
        id: 'herstel',
        heading: 'Vakkundig herstel van gevonden punten',
        paragraphs: [
          'Gevonden afwijkingen herstellen wij direct waar mogelijk: losse klemmen aandraaien, beschadigde kabels vervangen, verouderde aardlekautomaten vervangen door moderne exemplaren of een verdeelinrichting opnieuw indelen.',
          'Bij grotere aanpassingen ontvangt u eerst een heldere offerte. Kleine herstellingen voeren wij in hetzelfde bezoek uit, zodat u niet dubbel betalend bent voor een monteursbezoek.',
        ],
      },
      {
        id: 'onderhoudsplan',
        heading: 'Periodiek onderhoud op maat',
        paragraphs: [
          'Voor woningen volstaat doorgaans een periodieke controle elke paar jaar. Voor bedrijfspanden, installaties met zware motoren of installaties met veel schakelcycli is jaarlijks onderhoud verstandig.',
          'Onze onderhoudscontracten omvatten vaste bezoekmomenten, thermografie en een digitaal onderhoudsdossier. Zo zit u altijd goed bij een verzekering, keuring of verkoop.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe vaak moet een elektrische installatie gecontroleerd worden?',
        answer:
          'Voor woningen geldt geen wettelijk verplicht interval, maar elke drie tot vijf jaar is verstandig. Voor zakelijke installaties volgt het interval uit de Arbowet en NEN 3140, vaak jaarlijks of tweejaarlijks.',
      },
      {
        question: 'Wat meet u precies bij een diagnosebeurt?',
        answer:
          'Onder meer isolatieweerstand, aardloopimpedantie, circuitimpedantie, aardlektesttijden en belastingsstromen. Die waarden leggen wij naast de normwaarden uit NEN 1010 en NEN 3140.',
      },
      {
        question: 'Kan thermografie ook preventief schade voorkomen?',
        answer:
          'Absoluut. Warme klemmen en overbelaste rails zijn vóór uitval zichtbaar op een thermische opname. Zo voorkomt u stilstand, schade en dure spoedoproepen.',
      },
      {
        question: 'Bieden jullie onderhoudscontracten voor VvE’s?',
        answer:
          'Ja, wij onderhouden verdeelinstallaties, trappenhuisverlichting, deurentelefoon en gemeenschappelijke ruimtes voor VvE’s, met vaste bezoekmomenten en digitaal dossier.',
      },
    ],
  },

  'zonnepanelen-installeren': {
    metaTitle: 'Zonnepanelen laten plaatsen Maasbommel | ElektRickificatie',
    metaDescription:
      'Maatwerk PV-systemen voor schuin en plat dak, inclusief omvormer, monitoring en meterkastaansluiting. Reken met onze besparingscheck uw voordeel uit.',
    keywords:
      'zonnepanelen plaatsen Maasbommel, PV-installatie laten leggen, zonnepanelen elektricien, omvormer installeren, zonnepanelen Gelderland, zonne-energie thuis',
    subheading:
      'Zonnepanelen zijn pas interessant als het complete systeem klopt: dak, omvormer, meterkastaansluiting en monitoring. Wij ontwerpen en plaatsen PV-systemen op maat, van zes panelen op een schuin dak tot een volwaardige installatie met thuisbatterij.',
    benefits: [
      'Eigen montage door gediplomeerde elektriciens',
      'Maatwerkontwerp op basis van uw dak en verbruik',
      'Omvormer, monitoring en meterkastaansluiting inbegrepen',
      'Geschikt voor koppeling met thuisbatterij of laadpaal',
      'Strakke dakmontage met hoogwaardige montagesystemen',
      'Inbedrijfstelling met meetrapport en uitleg',
    ],
    sections: [
      {
        id: 'ontwerp',
        heading: 'Een systeem dat bij uw woning past',
        paragraphs: [
          'We starten met een dakanalyse: richting, hellingshoek, schaduwval en constructie bepalen het maximaal rendabele aantal panelen. Daarnaast kijken we naar uw verbruiksprofiel, zodat het systeem aansluit bij wat u werkelijk gebruikt.',
          'Op basis daarvan kiezen wij panelen, omvormer en eventuele opslag. Wij werken met gerenommeerde merken en geven eerlijk advies over wat zinvol is — en wat niet.',
        ],
        bullets: [
          'Dakanalyse en schaduwstudie vooraf',
          'Afstemming op uw verbruik en toekomstige verbruikers',
          'Keuze uit hoogrendamentele panelen en hybride omvormers',
          'Optie voor uitbreiding met thuisbatterij of laadpaal',
        ],
      },
      {
        id: 'montage',
        heading: 'Vakkundige montage op elk daktype',
        paragraphs: [
          'Op een schuin dak werken wij met dakpanhaken en aluminium rails die strak in het pannendak verankeren. Op een plat dak gebruiken wij ballastbakken met de juiste windbelastingberekening en optimale hellingshoek.',
          'De leidingvoering van dak naar omvormer en groepenkast leggen wij netjes en duurzaam aan. Na montage configureren wij de omvormer, koppelen wij monitoring en controleren wij de veiligheid volgens NEN 1010.',
        ],
      },
      {
        id: 'na-plaatsing',
        heading: 'Rendement bewaken en uitbreiden',
        paragraphs: [
          'Via de monitoring ziet u dagelijks wat uw systeem produceert. Wij leggen uit hoe u die data leest en wanneer een afwijking reden is om contact op te nemen.',
          'Wilt u later uitbreiden met een thuisbatterij, laadpaal of extra panelen? Dan is dat met een goede voorbereiding meestal eenvoudig mogelijk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel panelen passen op mijn dak?',
        answer:
          'Dat hangt af van uw dakoppervlak, richting en schaduwval. Tijdens de dakanalyse berekenen wij het maximaal zinvolle aantal, rekening houden met uw verbruik en eventuele toekomstige uitbreiding.',
      },
      {
        question: 'Is een omgekeerde meter nodig na de salderingsafschaffing?',
        answer:
          'Richting 2027 verandert de regelgeving rond teruglevering. Wij adviseren u over de juiste configuratie van uw omvormer en over de zinvolheid van een thuisbatterij in uw situatie.',
      },
      {
        question: 'Kunnen jullie ook bestaande installaties uitbreiden?',
        answer:
          'Ja, wij breiden bestaande systemen uit met extra panelen, een nieuwere omvormer of opslag. Wij toetsen daarbij of uw meterkast en omvormer voldoende capaciteit hebben.',
      },
      {
        question: 'Verzorgen jullie ook de aanmelding bij de netbeheerder?',
        answer:
          'Ja, wij melden uw installatie aan bij de netbeheerder en zorgen dat de meterconfiguratie klopt voordat het systeem in bedrijf gaat.',
      },
    ],
  },

  'zonnepanelen-zakelijk-b2b': {
    metaTitle: 'Zakelijke zonnepanelen & PV B2B | ElektRickificatie',
    metaDescription:
      'Grootschalige zonnedaken, omvormervervanging, monitoring en PV-storingsdienst voor bedrijven. Verlaag uw energielast structureel. Plan een adviesgesprek.',
    keywords:
      'zakelijke zonnepanelen, PV-installatie bedrijf, zonnedak bedrijfshal, omvormer vervangen zakelijk, B2B zonne-energie, PV-storingsdienst',
    subheading:
      'Voor bedrijven is zonnestroom een directe verlaging van de energierekening én een stap in uw CO2-rapportage. Wij realiseren en onderhouden zakelijke PV-installaties op bedrijfshallen, schuren en daken, van tientallen tot duizenden panelen.',
    benefits: [
      'Complete projectrealisatie van ontwerp tot inbedrijfstelling',
      'Omvormervervanging en modernisering van bestaande systemen',
      'Monitoring en prestatiemeting voor rapportage',
      'PV-storingsdienst met snelle opkomsttijd',
      'Gecombineerd met zakelijke BESS en laadinfrastructuur',
      'Afstemming met uw accountant over fiscale regelingen',
    ],
    sections: [
      {
        id: 'businesscase',
        heading: 'Wat zonne-energie voor uw organisatie doet',
        paragraphs: [
          'Met een goed ontworpen zonnedak verlaagt u uw inkoop van netstroom aanzienlijk, vooral in de zomermaanden wanneer uw koeling of productie draait. Het rendement hangt af van uw verbruiksprofiel, dakcapaciteit en eventuele opslag.',
          'Wij maken vooraf een heldere businesscase met verwachte productie, terugverdientijd en aandachtspunten rondom netcongestie ofgridcapaciteit. Zo weet u wat u kunt verwachten voordat u investeert.',
        ],
        bullets: [
          'Verbruiksanalyse en productiesimulatie',
          'Beoordeling van dakconstructie en windbelasting',
          'Advies over netcapaciteit en transportverzwaring',
          'Businesscase met terugverdientijd',
        ],
      },
      {
        id: 'service',
        heading: 'Onderhoud, monitoring en storingsdienst',
        paragraphs: [
          'Een zakelijk PV-systeem leeft: omvormers slijten, klemmen kunnen losraken en meetfouten ontstaan. Met periodieke inspectie, thermografie en monitoring houden wij het rendement op niveau.',
          'Bij storing zijn wij snel ter plaatse. Voor grotere installaties bieden wij servicecontracten met vaste reactietijden en jaarlijkse prestatiemetingen.',
        ],
      },
      {
        id: 'combinaties',
        heading: 'Combineren met batterijopslag en laadpalen',
        paragraphs: [
          'Zakelijke zonnestroom is nóg waardevoller in combinatie met batterijopslag (BESS) voor peak shaving of met laadinfrastructuur voor uw vloot. Wij ontwerpen deze combinaties als één geïntegreerd energiesysteem.',
          'Ook koppelingen met energiemangement-systemen (EMS) en dynamische uurtarieven verzorgen wij volledig.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook een bestaand systeem van een andere partij overnemen?',
        answer:
          'Ja, wij doen regelmatig serviceovernames. Wij inspecteren het systeem, doen een prestatiemeting en stellen een onderhoudsplan op. Ook omvormervervanging en modernisering behoren tot de mogelijkheden.',
      },
      {
        question: 'Wat als ons dak nog niet geschikt is?',
        answer:
          'Dan adviseren wij over constructieve maatregelen of alternatieven zoals een zonnedak op een bijgebouw of grondmontage. Wij geven altijd eerlijk advies over wat wel en niet zinvol is.',
      },
      {
        question: 'Kunnen jullie ook grootschalige projecten aan?',
        answer:
          'Ja, wij realiseren ook grotere zakelijke zonnedaken van honderden panelen, eventueel in fasen samen met uw bouwpartners.',
      },
      {
        question: 'Hoe zit het met garantie en verzekering?',
        answer:
          'Wij werken met gerenommeerde merken met volledige fabrieksgarantie en geven zelf garantie op het montagewerk. Voor bedrijfsrisico’s verwijzen wij u graag naar uw eigen verzekeraar voor een passende dekking.',
      },
    ],
  },

  'thuisbatterij-installeren': {
    metaTitle: 'Thuisbatterij installeren Gelderland | ElektRickificatie',
    metaDescription:
      'Slimme thuisopslag gekoppeld aan zonnepanelen, laadpaal en dynamische tarieven. Bereken met onze check wat u kunt besparen. Offerte binnenkort.',
    keywords:
      'thuisbatterij installeren, thuisbatterij kopen, BESS thuis, energieopslag woning, thuisbatterij bij zonnepanelen, elektricien thuisbatterij Gelderland',
    subheading:
      'Met een thuisbatterij bewaart u uw eigen zonnestroom voor de momenten dat u hem werkelijk gebruikt. Wij leveren en installeren slimme thuisbatterijen, gekoppeld aan uw zonnepanelen, laadpaal en dynamische energietarieven.',
    benefits: [
      'Onafhankelijk advies over capaciteit en merk',
      'Integratie met zonnepanelen, laadpaal en EMS',
      'Geschikt voor dynamische uurtarieven',
      'Veilige installatie volgens NEN 1010',
      'Monitoring van rendement en eigen gebruik',
      'Schaalbaar: uitbreiden met extra modules mogelijk',
    ],
    sections: [
      {
        id: 'waarom-batterij',
        heading: 'Waarom een thuisbatterij richting 2027',
        paragraphs: [
          'Met de afschaffing van saldering wordt uw eigen zonnestroom meer waard dan ooit. Zonder opslag levert u overdag goedkoop terug en koopt u ’s avonds duur in. Een thuisbatterij klap die beweging om.',
          'Bovendien verlaagt u met opslag uw piekbelasting, wat handig is bij netcongestie of als u een laadpaal of warmtepomp wilt toevoegen zonder te verzwaren.',
        ],
        bullets: [
          'Eigen zonnestroom ’s avonds zelf gebruiken',
          'Laden op goedkope uren bij een dynamisch contract',
          'Minder piekbelasting op uw aansluiting',
          'Ruimte voor laadpaal of warmtepomp zonder verzwaring',
        ],
      },
      {
        id: 'capaciteit',
        heading: 'Welke capaciteit past bij u?',
        paragraphs: [
          'De juiste capaciteit hangt af van uw verbruik, uw zonneproductie en uw gewenste eigen gebruik. Als vuistregel: een huishouden met 12 panelen en 4.000 kWh verbruik zit vaak goed met 10 kWh opslag.',
          'Onze besparingscheck op deze website geeft u direct een eerste indicatie. Daarna stemmen wij in een persoonlijk gesprek de exacte capaciteit en het merk af op uw situatie.',
        ],
      },
      {
        id: 'installatie',
        heading: 'Veilige installatie en integratie',
        paragraphs: [
          'Wij monteren de batterij in een geschikte technische ruimte, leggen de voeding en communicatiekabels aan en koppelen de opslag aan uw omvormer of EMS. Bij een 3-fase systeem wordt de batterij met een aparte groep aangesloten.',
          'Na installatie configureren wij de laad- en ontlaadstrategie: op zonne-energie, op dynamische uurtarieven of op een combinatie daarvan. U krijgt uitleg over monitoring en eventuele toekomstige uitbreiding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waar mag een thuisbatterij geplaatst worden?',
        answer:
          'In een koele, droge, goed geventileerde ruimte zoals een garage, technische ruimte of schuur. In een woonkamer of slaapkamer raden wij af; ook de brandveiligheid speelt een rol bij de keuze van de locatie.',
      },
      {
        question: 'Hoeveel jaar gaat een thuisbatterij mee?',
        answer:
          'Moderne lithium-ijzer-fosfaat (LiFePO4) batterijen gaan doorgaans 10 tot 15 jaar mee, met een garantie van vaak 10 jaar op het aantal laadcycli.',
      },
      {
        question: 'Kan een thuisbatterij ook als noodstroom dienen?',
        answer:
          'Sommige systemen bieden back-upfuncties, maar dat vereist extra schakelapparatuur. Wij adviseren u over de mogelijkheden per merk en situatie.',
      },
      {
        question: 'Kan ik later uitbreiden met extra capaciteit?',
        answer:
          'Bij modulaire systemen is dat meestal goed mogelijk. Wij nemen uitbreidingsruimte al mee in het eerste ontwerp, zodat u later alleen modules toevoegt.',
      },
    ],
  },

  'zakelijke-energieopslag-bess-noodstroom': {
    metaTitle: 'Zakelijke BESS & noodstroom | ElektRickificatie',
    metaDescription:
      'Bedrijfsbatterijopslag voor peak shaving, EMS-vermogensmanagement en betrouwbare back-upvoorzieningen. Van advies tot inbedrijfstelling. Vraag advies.',
    keywords:
      'zakelijke energieopslag, BESS bedrijf, peak shaving batterij, noodstroom bedrijf, EMS vermogensmanagement, bedrijfsbatterij installeren',
    subheading:
      'Netcongestie, transportkosten en piekbelasting: zakelijke batterijopslag lost meerdere problemen tegelijk op. Wij ontwerpen en realiseren BESS-systemen voor peak shaving, EMS-vermogensmanagement en betrouwbare noodstroom.',
    benefits: [
      'Peak shaving verlaagt uw transport- en nettarieven',
      'EMS-vermogensmanagement op uw verbruiksprofiel',
      'Noodstroom voor kritische processen',
      'Combinatie met zakelijke PV en laadinfrastructuur',
      'Schaalbaar in modules, van tientallen tot honderden kWh',
      'Onderhoudscontract met monitoring en prestatiemeting',
    ],
    sections: [
      {
        id: 'peak-shaving',
        heading: 'Peak shaving: pieken afvlakken, kosten verlagen',
        paragraphs: [
          'Bij veel bedrijven bepaalt het kortste piekmoment de transportcapaciteit waarvoor u betaalt. Door die pieken met een batterij af te vlakken verlaagt u uw transportkosten en creëert u ruimte op uw bestaande aansluiting.',
          'Wij meten uw verbruiksprofiel, berekenen de benodigde capaciteit en configureren het EMS zo dat uw piek consequent onder de gewenste grens blijft.',
        ],
        bullets: [
          'Verbruiksanalyse en capaciteitsberekening',
          'EMS-configuratie op uw productieprofiel',
          'Monitoring met rapportage voor uw energierekening',
          'Uitbreidbaar met extra modules bij groei',
        ],
      },
      {
        id: 'noodstroom',
        heading: 'Noodstroom voor kritische processen',
        paragraphs: [
          'Voor koelcellen, productielijnen, servers of medische apparatuur kan een korte stroomonderbreking al aanzienlijke schade betekenen. Een BESS met back-upfunctie neemt die zorg weg.',
          'Wij ontwerpen de back-upoplossing inclusief schakelapparatuur en testen de overgeschakelde situatie during inbedrijfstelling, zodat het systeem werkt wanneer u het nodig heeft.',
        ],
      },
      {
        id: 'integratie',
        heading: 'Integratie met PV, laadpalen en netbeheerder',
        paragraphs: [
          'Batterijopslag is het krachtigst als één geïntegreerd energiesysteem met uw zonnepanelen, laadinfrastructuur en energiemangement. Wij ontwerpen die koppelingen volledig en verzorgen de aanmeldingen bij de netbeheerder.',
          'Voor companies met netcongestie adviseren wij over slimme oplossingen zoals flexibele transportcontracten en load balancing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat is het verschil tussen BESS en een thuisbatterij?',
        answer:
          'Technisch vergelijkbaar, maar zakelijke systemen zijn groter in capaciteit en vermogen, vaker in gestapelde racks opgesteld en gekoppeld aan een EMS met bedrijfsrapportages. Ook de veiligheids- en normeisen zijn strenger.',
      },
      {
        question: 'Hoe snel verdient een zakelijke batterij zich terug?',
        answer:
          'Dat hangt sterk af van uw verbruiksprofiel, transporttarieven en eventuele netcongestie. In onze businesscase rekenen wij dit vooraf precies door, zodat u een onderbouwde investeringsbeslissing kunt maken.',
      },
      {
        question: 'Kan een BESS ook meegekocht worden met zonnepanelen?',
        answer:
          'Zeker, en dat is vaak voordeliger. Wij ontwerpen PV en opslag als één geïntegreerd systeem, inclusief omvormers, EMS en monitoring.',
      },
      {
        question: 'Verzorgen jullie ook het onderhoud na installatie?',
        answer:
          'Ja, via onze servicecontracten met monitoring, thermografie en vaste inspectiemomenten. Zo blijft uw systeem rendabel en betrouwbaar presteren.',
      },
    ],
  },

  'laadpaal-thuis-installeren': {
    metaTitle: 'Laadpaal thuis laten installeren | ElektRickificatie',
    metaDescription:
      'Complete thuislaadpaal van 3,7 tot 22 kW met dynamic load balancing en zonnestroomkoppeling. Vakkundig gemonteerd. Vraag vandaag uw offerte aan.',
    keywords:
      'laadpaal thuis installeren, laadpaal laten plaatsen, thuislader elektrische auto, load balancing laadpaal, laadpaal Maasbommel, elektricien laadpaal',
    subheading:
      'Een laadpaal thuis is comfortabeler en vaak voordeliger dan publiek laden. Wij leveren en installeren complete thuislaadpalen van 3,7 tot 22 kW, met dynamic load balancing en optionele koppeling op uw zonnepanelen.',
    benefits: [
      'Volledig verzorgde montage, van groep tot laadpunt',
      'Dynamic load balancing voorkomt overbelasting',
      'Koppeling met zonnepanelen mogelijk',
      'Geschikt voor alle gangbare merkauto’s',
      'Strakke muur- of paalmontage op uw oprit',
      'Registratie bij de netbeheerder door ons geregeld',
    ],
    sections: [
      {
        id: 'welke-paal',
        heading: 'Welke laadpaal past bij uw situatie?',
        paragraphs: [
          'Bij een 1-fase aansluiting laadt u maximaal rond 3,7 kW, bij een 3-fase aansluiting tot 22 kW. Welke optie het beste past hangt af van uw aansluiting, uw rijgedrag en de mogelijkheden van uw meterkast.',
          'Wij adviseren onafhankelijk over merk en vermogen, op basis van wat werkelijk rendabel is. Soms is verzwaring naar 3-fase een betere investering dan een zwaardere laadpaal; wij leggen dat eerlijk uit.',
        ],
        bullets: [
          '1-fase of 3-fase laadpunt op maat',
          'Dynamic load balancing tegen overbelasting',
          'Zonnestroomkoppeling mogelijk',
          'Kwaliteitsmerken met garantie en updates',
        ],
      },
      {
        id: 'montage',
        heading: 'Strak gemonteerd, netjes afgewerkt',
        paragraphs: [
          'Wij monteren uw laadpaal aan de muur of op een vrijstaande paal, leggen de leiding vanaf de groepenkast — eventueel door de kruipruimte of via een grastraject — en zorgen voor de juiste beveiliging in de meterkast.',
          'Na montage registreren wij het laadpunt bij de netbeheerder, testen wij de installatie en lichten wij het gebruik toe, inclusief eventuele app-koppeling.',
        ],
      },
      {
        id: 'laadbeheer',
        heading: 'Slim laden op uw eigen voorwaarden',
        paragraphs: [
          'Met dynamic load balancing verdeelt uw installatie de beschikbare capaciteit slim over laadpaal, kookplaat, warmtepomp en andere verbruikers. U kunt nooit overbelast raken.',
          'Combineert u met zonnepanelen? Dan stemmen wij de laadstrategie af op uw productie, zodat u zoveel mogelijk op eigen zonnestroom rijdt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet ik de laadpaal registreren bij de netbeheerder?',
        answer:
          'Ja, elk laadpunt moet aangemeld worden bij de netbeheerder. Dat verzorgen wij volledig voor u als onderdeel van de installatie.',
      },
      {
        question: 'Kan ik ook laden zonder eigen oprit?',
        answer:
          'Ja, met een kabelgoot over een privépad of met een muurunit aan de gevel is dat vaak mogelijk. Wij beoordelen uw situatie ter plaatse en adviseren over de beste oplossing.',
      },
      {
        question: 'Wat is dynamic load balancing precies?',
        answer:
          'Een slimme stuursysteem dat de laadstroom aanpast aan het beschikbare vermogen van uw aansluiting. Zo kunt u laden terwijl de kookplaat, wasdroger en warmtepomp tegelijk draaien zonder dat de automaten uitslaan.',
      },
      {
        question: 'Kan mijn laadpaal ook op zonnepanelen draaien?',
        answer:
          'Ja, met een geschikte laadpaal en eventueel een EMS kan de laadstroom afgestemd worden op uw zonneproductie. Wij configureren dit tijdens de installatie.',
      },
    ],
  },

  'zakelijke-laadinfrastructuur-snelladers': {
    metaTitle: 'Zakelijke laadpalen & snelladers | ElektRickificatie',
    metaDescription:
      'Laadpleinen voor bedrijven, AC- en DC-snelladers, slim laadbeheer en storingsonderhoud. Van haalbaarheid tot inbedrijfstelling. Plan een adviesgesprek.',
    keywords:
      'zakelijke laadpalen, laadplein bedrijf, DC snellader installeren, AC laadstations bedrijfshal, laadbeheer zakelijk, laadinfrastructuur B2B',
    subheading:
      'Voor bedrijven met een eigen vloot of bezoekersverkeer is goede laadinfrastructuur steeds vaker een must. Wij realiseren laadpleinen met AC- en DC-snelladers, slim laadbeheer en betrouwbaar storingsonderhoud.',
    benefits: [
      'Haalbaarheidsonderzoek en netcapaciteitsanalyse',
      'Laadpleinontwerp met slim laadbeheer',
      'AC-laders, DC-snelladers en combinaties',
      'Koppeling met zakelijke PV en BESS',
      'Gebruiksbewaking en rapportage voor beheer',
      'Onderhoudscontract met snelle storingsdienst',
    ],
    sections: [
      {
        id: 'haalbaarheid',
        heading: 'Van haalbaarheid tot laadpleinontwerp',
        paragraphs: [
          'Elk laadplein begint met een netcapaciteitsanalyse: hoeveel transportcapaciteit heeft u, wat vraagt uw bestaande verbruik en wat kan er gereserveerd worden voor laden. Op basis daarvan bepalen wij het aantal en type laadpunten.',
          'Daarna ontwerpen wij de layout, de kabelinfrastructuur en het laadbeheer. Bij grotere projecten stemmen wij af met uw netbeheerder over transportverzwaring of alternatieve oplossingen zoals batterijopslag.',
        ],
        bullets: [
          'Netcapaciteits- en verbruiksanalyse',
          'Layout- en kabelinfrastructuurontwerp',
          'Afstemming met netbeheerder en gridoperator',
          'Combinatie met zakelijke PV of BESS',
        ],
      },
      {
        id: 'realisatie',
        heading: 'Realisatie en inbedrijfstelling',
        paragraphs: [
          'Wij realiseren het laadplein compleet: verdeelkasten, ondergrondse kabelinfrastructuur, laadpalen en beheersysteem. Bij DC-snelladers coördineren wij de zwaardere aansluiting met de netbeheerder.',
          'Na oplevering configureren wij het laadbeheer, koppelen wij eventueel uw toegangsysteem en lichten wij het gebruik aan uw medewerkers of bezoekers toe.',
        ],
      },
      {
        id: 'beheer',
        heading: 'Beheer, rapportage en onderhoud',
        paragraphs: [
          'Met een beheerplatform ziet u per laadpunt het verbruik en kunt u tarieven of toegang instellen. Voor bedrijfsvoertuigen is dat de basis voor correcte intern verrekeningen.',
          'Via een onderhoudscontract houden wij uw laadinfrastructuur betrouwbaar, met snelle storingsdienst en periodieke inspectie van palen, kabels en verdeelkasten.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wanneer kies ik voor DC-snelladers in plaats van AC?',
        answer:
          'DC-snelladers zijn zinvol bij korte parkeertijden, hoge omloopsnelheid of wanneer AC-laders niet voldoende capaciteit bieden. Voor langere parkeerduren zijn AC-laders meestal voordeliger en eenvoudiger.',
      },
      {
        question: 'Kunnen jullie ook laden koppelen aan zonnepanelen?',
        answer:
          'Ja, wij koppelen laadinfrastructuur aan zakelijke PV-installaties en eventueel aan batterijopslag, zodat u zoveel mogelijk op eigen energie rijdt.',
      },
      {
        question: 'Wie betaalt bij gastgebruik, en hoe wordt dat geregistreerd?',
        answer:
          'Met een laadbeheerplatform kunt u tarieven en toegang per groep instellen, met automatische registratie van verbruik. Wij helpen u bij het kiezen van een platform dat bij uw situatie past.',
      },
      {
        question: 'Kunnen jullie ook in fases uitbreiden?',
        answer:
          'Ja, wij ontwerpen laadinfrastructuur graag modulair, zodat u in fases kunt uitbreiden naarmate uw vloot of vraag groeit.',
      },
    ],
  },

  'energiemanagement-ems-dynamische-tarieven': {
    metaTitle: 'Energiemanagement EMS en slimme meters | ElektRickificatie',
    metaDescription:
      'Eigen zonnestroom maximaal benutten en slim aansturen op dynamische uurtarieven. EMS, slimme meting en automatisering door experts. Plan advies.',
    keywords:
      'energiemanagement systeem, EMS installeren, slimme energiemeter, dynamische uurtarieven benutten, slim energiemanagement, elektricien EMS',
    subheading:
      'Energie slim managen is de goedkoopste manier om te besparen: geen nieuwe installatie, maar slim sturen op wat u al heeft. Wij installeren energiemanagementsystemen die uw verbruik, opslag en productie automatisch afstemmen op dynamische uurtarieven.',
    benefits: [
      'Maximaal rendement uit uw eigen zonnestroom',
      'Automatisch laden bij lage uurtarieven',
      'Integratie met batterij, laadpaal en warmtepomp',
      'Inzicht in real-time verbruik per kring',
      'Geschikt voor woningen en zakelijke panden',
      'Open standaarden, geen lock-in bij één leverancier',
    ],
    sections: [
      {
        id: 'wat-is-ems',
        heading: 'Wat doet een energiemanagementsysteem?',
        paragraphs: [
          'Een EMS leest continu uw productie, verbruik en de actuele energietarieven uit en stuurt daarop uw verbruikers aan. Denk aan een thuisbatterij die laadt op goedkope uren, een laadpaal die draait op zonnestroom of een boiler die verhit als de stroom goedkoop is.',
          'Het resultaat is een lager energieverbruik bij dezelfde comfort, zonder dat u er omkijken naar heeft. En met een dynamisch contract verdient het systeem zichzelf vaak verrassend snel terug.',
        ],
        bullets: [
          'Slim laden van batterij op lage uurtarieven',
          'Zonnestroom direct sturen naar laadpaal of boiler',
          'Warmtepomp aansturen op het gunstigste moment',
          'Real-time inzicht in productie en verbruik',
        ],
      },
      {
        id: 'installatie',
        heading: 'Van meting tot automatisering',
        paragraphs: [
          'Wij leggen de nodige meetvoorzieningen aan in de meterkast, configureren de EMS-software en koppelen uw verbruikers. Waar nodig upgraden we de communicatie of voegen we extra sensoren toe.',
          'U ontvangt een korte instructie over de app of het dashboard, en wij stellen samen met u de automatiseringsregels in die bij uw gezin of bedrijf passen.',
        ],
      },
      {
        id: 'open-standaarden',
        heading: 'Open standaarden, eigen keuzevrijheid',
        paragraphs: [
          'Wij werken graag met open standaarden zoals Home Assistant en gangbare energiemeters, zodat u niet vastzit aan één leverancier. Uw data blijft van u.',
          'Wilt u later uitbreiden met een thuisbatterij, extra laadpaal of meer verbruikers? Dan is dat met een open EMS eenvoudig te integreren.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Heb ik een dynamisch energiecontract nodig voor een EMS?',
        answer:
          'Nee, ook met een vast of variabel contract profiteert u van slim inzetten van eigen zonnestroom. Met een dynamisch contract worden de besparingen groter, omdat het systeem dan op uurtarieven kan sturen.',
      },
      {
        question: 'Werkt een EMS ook zonder zonnepanelen?',
        answer:
          'Ja, bijvoorbeeld om te laden op goedkope nachturen of om piekbelasting af te vlakken. Zonnepanelen maken het verhaal interessanter, maar zijn geen voorwaarde.',
      },
      {
        question: 'Kan ik zelf meekijken in het systeem?',
        answer:
          'Zeker, via een app of dashboard ziet u real-time wat er geproduceerd, verbruikt en opgeslagen wordt. Wij leggen u precies uit hoe u dat leest.',
      },
      {
        question: 'Ondersteunen jullie ook Home Assistant?',
        answer:
          'Ja, wij installeren en configureren ook Home Assistant als centraal platform voor uw energiemanagement en domotica.',
      },
    ],
  },

  'installatie-voorbereiden-warmtepomp': {
    metaTitle: 'Installatie klaarmaken voor warmtepomp | ElektRickificatie',
    metaDescription:
      'Aansluitcapaciteit optimaliseren, warmtepomp-voedingen aanleggen en slimme oplossingen bij netcongestie. Klaar voor uw verduurzaming. Vraag advies.',
    keywords:
      'elektra warmtepomp voorbereiden, krachtstroom warmtepomp, meterkast klaarmaken verduurzaming, netcongestie oplossing, warmtepomp elektricien',
    subheading:
      'Een warmtepomp vraagt aanzienlijk meer elektrische capaciteit dan een CV-ketel. Wij bereiden uw installatie hierop voor: verzwaring, aparte voedingen en slimme oplossingen wanneer de netbeheerder met netcongestie de deuren dichtgooit.',
    benefits: [
      'Aansluitcapaciteit berekend en geoptimaliseerd',
      'Aparte warmtepompgroep volgens NEN 1010',
      'Advies over verzwaring bij de netbeheerder',
      'Alternatieve oplossingen bij netcongestie',
      'Coördinatie met uw installateur warmte',
      'Klaar voor all-electric of hybride oplossing',
    ],
    sections: [
      {
        id: 'wat-vraagt-warmtepomp',
        heading: 'Wat vraagt een warmtepomp van uw elektra?',
        paragraphs: [
          'Een hybride warmtepomp past vaak binnen een bestaande 1-fase aansluiting, mits er een aparte groep wordt aangelegd. Een all-electric warmtepomp vraagt in veel gevallen 3-fase, zeker bij een groter vermogen of met aanvullende verbruikers zoals een laadpaal.',
          'Wij berekenen de benodigde capaciteit op basis van het warmteverlies van uw woning, het gekozen type warmtepomp en uw overige verbruik. Dat voorkomt verrassingen op het moment van installatie.',
        ],
        bullets: [
          'Warmteverliesberekening in combinatie met uw warmte-installateur',
          'Keuze tussen hybride en all-electric scenario',
          'Aansluitcapaciteit en verzwaringsopties',
          'Extra groepen en beveiliging in de meterkast',
        ],
      },
      {
        id: 'netcongestie',
        heading: 'Slim omgaan met netcongestie',
        paragraphs: [
          'In sommige gebieden is er onvoldoende netcapaciteit om direct te verzwaren. Wij kennen de alternatieve oplossingen: load balancing, batterijopslag als piekbuffer, of het uitstellen van verzwaring door slimme aansturing van verbruikers.',
          'Wij bespreken deze opties eerlijk en concreet, zodat u weet wat er vandaag mogelijk is en wat eventueel later aan de orde komt.',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Van voorbereiding tot koppelingsmoment',
        paragraphs: [
          'Wij leggen de benodigde groepen, leidingen en beveiligingen aan in uw meterkast, eventueel in een keer samen met een verzwaring. Uw warmte-installateur vindt een volledig voorbereide elektrische situatie aan.',
          'Na installatie van de warmtepomp controleren wij de elektrotechnische aansluiting en doen wij de eindmeting. Zo zit de hele keten goed in elkaar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Heb ik 3-fase nodig voor een warmtepomp?',
        answer:
          'Niet altijd. Hybride warmtepompen passen vaak binnen 1-fase met een aparte groep. All-electric systemen vragen doorgaans 3-fase, zeker bij grotere woningen of met extra verbruikers zoals een laadpaal.',
      },
      {
        question: 'Wat is netcongestie en hoe beïnvloedt dat mijn plannen?',
        answer:
          'Netcongestie betekent dat het elektriciteitsnet in uw gebied vol zit. De netbeheerder kan dan geen verzwaring toestaan. Wij kennen de alternatieve oplossingen en adviseren u over wat er mogelijk is.',
      },
      {
        question: 'Kunnen jullie samenwerken met mijn warmte-installateur?',
        answer:
          'Ja, wij werken regelmatig samen met warmte-installateurs en verwarmingsbedrijven. Wij zorgen voor de elektrische voorbereiding, zij voor de warmteinstallatie zelf.',
      },
      {
        question: 'Kan ik ook eerst voorbereiden en later verzwaren?',
        answer:
          'Ja, wij kunnen de voorbereiding zó aanleggen dat een latere verzwaring eenvoudig is in te tekenen. Zo verspreidt u de investering over meerdere jaren.',
      },
    ],
  },

  'binnen-buitenverlichting-led': {
    metaTitle: 'LED-verlichting binnen & buiten | ElektRickificatie',
    metaDescription:
      'Sfeervolle LED-inbouwspots, gevel- en tuinverlichting en waterdichte buitenstopcontacten. Strak gemonteerd en veilig. Vraag vandaag een offerte aan.',
    keywords:
      'LED inbouwspots plaatsen, tuinverlichting laten aanleggen, buitenverlichting elektricien, gevellampen installeren, verlichting Maasbommel, LED spots keuken',
    subheading:
      'Goede verlichting maakt het verschil tussen een huis en een thuis. Wij ontwerpen en monteren LED-inbouwspots, gevel- en tuinverlichting en waterdichte buitenstopcontacten, met oog voor sfeer en strakke afwerking.',
    benefits: [
      'Advies over kleurtemperatuur en lichtopbrengst',
      'Strakke montage van inbouwspots in plafond of keuken',
      'Waterdichte oplossingen voor buiten (IP44 en hoger)',
      'Dimbare en scènegerichte verlichting mogelijk',
      'Duurzame LED-oplossingen met laag verbruik',
      'Nette afwerking zonder kabels zichtbaar',
    ],
    sections: [
      {
        id: 'binnen',
        heading: 'Binnenverlichting met karakter',
        paragraphs: [
          'In de keuken werken inbouwspots boven het aanrecht prettig, in de woonkamer is een combinatie van indirect licht en gerichte spots sfeervoller. Wij denken mee over kleurtemperatuur, lichtsterkte en het aantal spots per ruimte.',
          'Dimmers, bewegingssensoren en timers maken het geheel compleet. Ook het vervangen van oude spots door efficiënte LED-exemplaren behoort tot de mogelijkheden.',
        ],
        bullets: [
          'LED-inbouwspots in keuken, badkamer en woonkamer',
          'Dimmers en scènegroepen voor sfeerregeling',
          'Bewegingssensoren in gang, toilet en kast',
          'Vervanging van oude spots door efficiënte LED',
        ],
      },
      {
        id: 'buiten',
        heading: 'Buitenverlichting die jaar na jaar blijft werken',
        paragraphs: [
          'Buiten is de norm strenger: vocht, vorst en UV vragen om waterdichte materialen en correcte aansluitingen. Wij werken met IP44 of hoger en leggen ondergrondse kabels in beschermde buizen.',
          'Denk aan gevelverlichting aan de entree, padverlichting langs het tuinpad en waterdichte stopcontacten bij het terras of de carport. Alles netjes geschakeld en eventueel gecombineerd met bewegingssensoren of timers.',
        ],
      },
      {
        id: 'slim-licht',
        heading: 'Slimme verlichting en automatisering',
        paragraphs: [
          'Wilt u dat uw verlichting meebeweegt met uw dagritme? Met slimme schakelingen en domotica kunt u scènes aanmaken, automatisch dimmen bij avondlicht of verlichting aan laten gaan bij beweging.',
          'Wij integreren uw verlichting in een domotica-oplossing of werken met losse slimme schakelaars — precies zoals het bij u past.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoeveel LED-inbouwspots heb ik per ruimte nodig?',
        answer:
          'Dat hangt af van de oppervlakte, de plafondhoogte en de gewenste sfeer. Vuistregel voor een woonkamer is één spot per 1,5 tot 2 m², maar wij rekenen het vooraf precies uit op basis van uw situatie.',
      },
      {
        question: 'Kunnen jullie ook buitenverlichting op zonnepanelen aansluiten?',
        answer:
          'Direct op zonnepanelen niet, maar via een EMS of thuisbatterij kunt u uw buitenverlichting indirect op eigen zonnestroom laten draaien. Wij adviseren over de mogelijkheden.',
      },
      {
        question: 'Werken jullie ook met bestaande armaturen?',
        answer:
          'Ja, wij kunnen bestaande armaturen heraansluiten of vervangen. Is een armatuur niet geschikt voor LED, dan adviseren we over een passend alternatief.',
      },
      {
        question: 'Moeten buitenstopcontacten een aardlek hebben?',
        answer:
          'Ja, alle buiteninstallaties worden aangesloten op een aardlekbeveiliging en hebben een waterdichte uitvoering. Dat is een veiligheidseis die wij altijd in acht nemen.',
      },
    ],
  },

  'smart-home-domotica-home-assistant': {
    metaTitle: 'Smart home & Home Assistant | ElektRickificatie',
    metaDescription:
      'Slimme schakelingen, geautomatiseerde scènes en lokale Home Assistant-koppelingen op maat. Uw data blijft van u. Plan een vrijblijvend advies.',
    keywords:
      'smart home installatie, domotica elektricien, Home Assistant installeren, slim huis automatisering, slimme schakelaar, domotica Maasbommel',
    subheading:
      'Domotica is pas echt slim als het u werk uit handen neemt in plaats van omkeert. Wij bouwen slimme woningen met lokale automatisering, waarbij uw data bij u blijft en uw huis blijft werken — ook als de cloud het laat afweten.',
    benefits: [
      'Lokale automatisering, geen verplichte cloud',
      'Home Assistant als open platform, volledig uw eigendom',
      'Integratie van verlichting, verwarming, energiemanagement',
      'Werkt met gangbare merken en protocollen',
      'Persoonlijke instructie en nazorg',
      'Uitbreidbaar naarmate uw wensen groeien',
    ],
    sections: [
      {
        id: 'mogelijkheden',
        heading: 'Wat is er allemaal mogelijk met domotica?',
        paragraphs: [
          'Van eenvoudige automatisering — verlichting die dimt bij zonsondergang, verwarming die zich terugtrekt als niemand thuis is — tot complete scènes voor aanwezigheid, veiligheid en energiemanagement.',
          'Wij koppelen uw verlichting, gordijnen, verwarming, camera’s en energiemanagement tot één samenhangend geheel dat u bedient vanuit één app of met uw stem.',
        ],
        bullets: [
          'Slimme verlichting met scènes en schema’s',
          'Verwarming en koeling automatisch sturen',
          'Energiemanagement: batterij, laadpaal, zonnepanelen',
          'Beveiliging met camera’s, sensoren en notificaties',
        ],
      },
      {
        id: 'home-assistant',
        heading: 'Waarom wij fan zijn van Home Assistant',
        paragraphs: [
          'Home Assistant is een open platform dat lokaal draait, op een klein apparaat in uw eigen woning. U bent niet afhankelijk van cloudabonnementen en uw data verlaat uw huis niet.',
          'Het platform ondersteunt duizenden integraties, waardoor u vrij blijft kiezen welke merken u gebruikt. Wij installeren, configureren en onderhouden het voor u.',
        ],
      },
      {
        id: 'aanpak',
        heading: 'Van wensenlijst naar werkend slim huis',
        paragraphs: [
          'We starten met uw wensen en gebruiken in plaats van met gadgets. Wat wilt u dat uw huis automatisch doet, en wat vindt u juist irritant? Die vragen staan centraal.',
          'Daarna ontwerpen we de automatisering, leggen we eventueel extra bedrading of sensoren aan en configureren we het geheel. U ontvangt een korte instructie en wij blijven beschikbaar voor onderhoud en uitbreiding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Werkt domotica ook zonder internet?',
        answer:
          'Bij lokale automatisering zoals Home Assistant ja, de basisfuncties blijven werken. Cloudafhankelijke systemen vallen uit zonder internet; daarom adviseren wij vaak lokale oplossingen.',
      },
      {
        question: 'Kunnen jullie ook bestaande slimme apparaten integreren?',
        answer:
          'Meestal wel. Home Assistant ondersteunt duizenden integraties. We toetsen vooraf welke apparaten geschikt zijn en adviseren over eventuele vervanging.',
      },
      {
        question: 'Is domotica geschikt voor oudere woningen?',
        answer:
          'Zeker, met slimme schakelaars en draadloze sensoren kunt u ook zonder grootschalige verbouwing veel automatiseren. Waar nodig combineren we draadloze en bedrade oplossingen.',
      },
      {
        question: 'Wat kost een slim huis gemiddeld?',
        answer:
          'Dat hangt sterk af van uw wensen. Wij maken een voorstel op basis van uw wensenlijst, zodat u zelf kunt kiezen welke onderdelen u eerst wilt realiseren.',
      },
    ],
  },

  'beveiliging-camera-utp-rookmelders': {
    metaTitle: 'Camera, UTP & rookmelders | ElektRickificatie',
    metaDescription:
      "PoE-camera's, slimme deurbellen, bedrade rook- en CO-melders en stabiele UTP-bekabeling. Vakkundig aangelegd en geconfigureerd. Vraag advies.",
    keywords:
      "camerabeveiliging huis, PoE camera installeren, UTP netwerk aanleggen, rookmelder aansluiten, CO-melder plaatsen, intercom deurbel elektricien",
    subheading:
      "Een veilig huis begint met betrouwbare infrastructuur: bedrade camera's die altijd werken, een stabiel UTP-netwerk en rook- en CO-melders die aangesloten zijn op uw installatie in plaats van op batterijen alleen.",
    benefits: [
      "Bedrade PoE-camera's, geen wifiproblemen",
      'Stabiel UTP-netwerk met gestructureerde bekabeling',
      'Bedrade rook- en CO-melders conform de norm',
      'Slimme deurbel en intercomintegratie',
      'Beelden lokaal opgeslagen, geen cloudplicht',
      'Nette afwerking en configuratie inbegrepen',
    ],
    sections: [
      {
        id: 'cameras',
        heading: "Camerabeveiliging die er ook écht staat",
        paragraphs: [
          "Bedrade PoE-camera's zijn betrouwbaarder dan wifi-exemplaren en leveren consistente beelden, ook bij slecht weer. Wij bepalen samen met u de beste posities, leggen de bekabeling aan en configureren de opslag lokaal.",
          'Bedenk wel: cameragebruik is aan regels gebonden, zeker richting openbare weg of buren. Wij wijzen u op de relevante aandachtspunten zodat u binnen de wet blijft.',
        ],
        bullets: [
          "PoE-camera's met lokale opslag",
          'Toegangsdeuren en oprit gedekt',
          'Nachtzicht en bewegingsdetectie geconfigureerd',
          'Integratie met domotica of deurbel mogelijk',
        ],
      },
      {
        id: 'utp',
        heading: 'Een stabiel netwerk als fundament',
        paragraphs: [
          'Streaming, werken vanuit huis, domotica en camera’s: alles vraagt om een stabiel netwerk. Wij leggen UTP-bekabeling aan naar de plekken waar wifi alleen niet volstaat en monteren netwerkpunten op de juiste plekken.',
          'Ook een centrale netwerkkast met switch, router en eventuele access points behoort tot de mogelijkheden. Zo bouwt u een fundament dat jaren meegaat.',
        ],
      },
      {
        id: 'melders',
        heading: 'Rook- en CO-melders die erop toegeletend worden',
        paragraphs: [
          'Bedrade rook- en CO-melders zijn betrouwbaarder dan losse batterijmodellen en koppelen met elkaar: gaat er één af, dan gaan ze allemaal af. Wij monteren ze op de juiste plekken conform de norm.',
          'Wij testen alle melders na installatie en geven u een onderhoudsadvies, zodat u erop kunt vertrouwen dat ze werken wanneer het telt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Mag ik zomaar camera’s plaatsen richting de straat?',
        answer:
          'Richting eigen terrein is doorgaans toegestaan. Richting openbare weg of buren gelden privacyregels. Wij wijzen u op de aandachtspunten, maar bent u zelf verantwoordelijk voor de uiteindelijke plaatsing.',
      },
      {
        question: 'Waar moeten rookmelders geplaatst worden?',
        answer:
          'Standaard in de hal, op de overloop en in elke slaapkamer. Bij meerdere verdiepingen per verdieping minimaal één. Wij plaatsen ze conform de geldende norm en koppelen ze onderling.',
      },
      {
        question: 'Is een UTP-netwerk nodig als ik al goede wifi heb?',
        answer:
          'Voor camera’s, werkplekken en domotica is bedraad vrijwel altijd stabieler en sneller. Wifi blijft bestaan voor mobiele apparaten, maar het fundament wordt bedraad.',
      },
      {
        question: 'Kunnen jullie mijn beveiliging koppelen aan domotica?',
        answer:
          'Ja, met een open platform zoals Home Assistant kunt u camera’s, deurbel, verlichting en melders in één systeem samenbrengen met automatisering en notificaties.',
      },
    ],
  },

  'montage-bedrijfshal-industriele-elektra': {
    metaTitle: 'Elektro bedrijfshal & industrie | ElektRickificatie',
    metaDescription:
      'Complete AC/DC-installaties, lichtlijnen, verdeelinrichtingen en inbedrijfstelling voor bedrijfspanden. Van ontwerp tot keuring. Vraag een offerte aan.',
    keywords:
      'elektra bedrijfshal, industriële installatie, elektrotechniek bedrijfspand, verdeelinrichting bedrijf, lichtlijnen hal, inbedrijfstelling elektra',
    subheading:
      'Bedrijfshallen en industriële installaties vragen meer dan woningen: hogere stromen, strikte normen en minimale stilstandtijd. Wij ontwerpen, realiseren en onderhouden complete elektrotechnische installaties voor bedrijfspanden.',
    benefits: [
      'Complete AC/DC-installaties op maat',
      'Lichtlijnen, LED-verlichting en daglichtkoppeling',
      'Verdeelinrichtingen en onderverdeling per afdeling',
      'Inbedrijfstelling met meetrapport en documentatie',
      'Minimale productieonderbreking tijdens uitvoering',
      'Onderhouds- en servicecontracten mogelijk',
    ],
    sections: [
      {
        id: 'ontwerp',
        heading: 'Ontwerp op maat van uw productieproces',
        paragraphs: [
          'Wij starten met een inventarisatie van uw machines, verbruiksprofiel en toekomstplannen. Daarna ontwerpen wij de verdeelinrichting, de kabelinfrastructuur en de beveiliging die bij uw proces past.',
          'Aandachtspunten zijn onder meer piekbelasting, vermogensfactor, noodstroomvereisten en uitbreidingsruimte. Wij documenteren het ontwerp volledig, zodat u er ook later nog mee verder kunt.',
        ],
        bullets: [
          'Verbruiksanalyse en capaciteitsberekening',
          'Verdeelinrichting met duidelijke onderverdeling',
          'Kabelinfrastructuur en goten op maat',
          'Noodstroom en back-up indien gewenst',
        ],
      },
      {
        id: 'uitvoering',
        heading: 'Uitvoering met minimale stilstand',
        paragraphs: [
          'Wij plannen de uitvoering zó dat uw productie zo min mogelijk stilvalt: in weekends, avonduren of in fasen per afdeling. Wij werken met uw planning mee in plaats van tegenin.',
          'Na montage volgt een zorgvuldige inbedrijfstelling met metingen, testen en opleverdocumentatie conform NEN 1010 en NEN 3140.',
        ],
      },
      {
        id: 'verlichting',
        heading: 'Bedrijfsverlichting en LED-modernisering',
        paragraphs: [
          'Oude TL-armaturen kosten onnodig veel stroom en onderhoud. Met LED-lichtlijnen en daglichtkoppeling verlaagt u uw verbruik aanzienlijk en verbetert u de werkomstandigheden.',
          'Wij berekenen de juiste lux-waarden per werkplek, leveren en monteren de armaturen en verzorgen de eventuele aanpassing van de verdeelkast.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie ook werken buiten productietijden?',
        answer:
          'Ja, wij plannen regelmatig in de avonduren, weekenden of tijdens bedrijfsvakanties om stilstand te beperken. Wij stemmen de planning af op uw productieagenda.',
      },
      {
        question: 'Verzorgen jullie ook de keuring en documentatie?',
        answer:
          'Ja, wij leveren meetrapporten en installatiedocumentatie op conform NEN 1010 en NEN 3140, zodat u goed zit bij verzekeringskeuringen en Arbo-inspecties.',
      },
      {
        question: 'Kunnen jullie mijn bestaande installatie moderniseren?',
        answer:
          'Zeker. Van gedeeltelijke vervanging van een verdeelinrichting tot een complete modernisering in fasen tijdens de productie. Wij maken een plan dat bij uw situatie past.',
      },
      {
        question: 'Werken jullie ook met onze eigen onderhoudsdienst?',
        answer:
          'Ja, wij werken graag samen met uw eigen technici en delen documentatie en meetgegevens, zodat onderhoud en storingen goed gecoördineerd kunnen worden.',
      },
    ],
  },

  'besturingskasten-plc-techniek': {
    metaTitle: 'Besturingskasten & PLC-techniek | ElektRickificatie',
    metaDescription:
      'Ontwerp, aanpassing en storingsdiagnose van besturingskasten, PLC-automatisering en industriële bussystemen. Snel en vakkundig. Vraag een offerte.',
    keywords:
      'besturingskast bouwen, PLC-automatisering, industriële storingsdiagnose, bussystemen industrie, besturingskast aanpassen, PLC programmeur',
    subheading:
      'Een besturingskast is het brein van uw machine of installatie. Wij ontwerpen, bouwen en passen besturingskasten aan, programmeren PLC’s en lokaliseren storingen in industriële bussystemen snel en gericht.',
    benefits: [
      'Ontwerp en bouw van besturingskasten op maat',
      'PLC-programmering en aanpassing van bestaande software',
      'Industriële bussystemen: Modbus, Profinet, Canopen en meer',
      'Gerichte storingsdiagnose met meetapparatuur',
      'Documentatie en schema’s bij elke levering',
      'Ondersteuning op locatie bij storing of uitbreiding',
    ],
    sections: [
      {
        id: 'kasten-bouw',
        heading: 'Besturingskasten ontworpen en gebouwd op maat',
        paragraphs: [
          'Wij bouwen besturingskasten voor machinebouw, procesinstallaties en gebouwautomatisering. Van een eenvoudige motorstuurkast tot een complexe kast met PLC, frequentieregelaars, veiligheidsrelais en netvoedingen.',
          'Elke kast wordt opgebouwd met duidelijke labeling, strakke kabelvoering en volledige documentatie. Dat maakt latere uitbreiding of diagnose aanzienlijk eenvoudiger.',
        ],
        bullets: [
          'Schemaontwerp en componentselectie',
          'Opbouw met DIN-rails, klemmen en kabelgoten',
          'PLC, frequentieregelaars en veiligheidscircuits',
          'Testopstelling vóór levering op locatie',
        ],
      },
      {
        id: 'plc',
        heading: 'PLC-programmering en automatisering',
        paragraphs: [
          'Wij programmeren en passen PLC-software aan in de courante omgevingen. Denk aan het aanpassen van machinecycli, het toevoegen van sensoren of het koppelen van een machine aan een bussysteem of SCADA-omgeving.',
          'Wij werken altijd met backup en versiebeheer, zodat u nooit software verliest en eventuele terugval mogelijk blijft.',
        ],
      },
      {
        id: 'storingsdiagnose',
        heading: 'Gerichte diagnose bij productiestilstand',
        paragraphs: [
          'Bij een storing in een besturingskast telt elke minuut. Met gerichte meting op sensoren, uitgangen, voedingen en bussystemen lokaliseren wij de fout snel — in plaats van componenten blindelings te vervangen.',
          'Wij komen met de juiste meetapparatuur en reserveonderdelen op locatie, zodat de meeste storingen in één bezoek verholpen worden.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Welke PLC-merken ondersteunen jullie?',
        answer:
          'Wij werken met de meest courante merken en omgevingen. Heeft u een specifiek merk of type, neem dan contact op — wij laten u weten wat wij voor u kunnen betekenen.',
      },
      {
        question: 'Kunnen jullie ook noodhulp bij machineuitval geven?',
        answer:
          'Ja, onze storingsdienst is ook voor industriële storingen beschikbaar. Voor bedrijven met kritische processen bieden wij servicecontracten met vaste reactietijden.',
      },
      {
        question: 'Leveren jullie ook schema’s en documentatie?',
        answer:
          'Altijd. Bij elke levering ontvangt u schema’s, labeling, componentenlijst en een korte testrapportage. Dat is essentieel voor latere onderhoud en uitbreiding.',
      },
      {
        question: 'Kunnen jullie oude kasten omzetten naar moderne techniek?',
        answer:
          'Ja, wij moderniseren regelmatig verouderde kasten met nieuwe PLC’s, veiligheidsrelais en communicatie, zonder dat uw complete machine vervangen hoeft te worden.',
      },
    ],
  },

  'freelance-elektricien-projectondersteuning': {
    metaTitle: 'Freelance elektricien inhuuren | ElektRickificatie',
    metaDescription:
      'Flexibele zakelijke inzet van een gediplomeerde elektricien voor industriële projecten, DC-techniek, BESS, PV en laadinfrastructuur. Plan een kennismaking.',
    keywords:
      'freelance elektricien inhuuren, elektricien projectondersteuning, elektricien inhuren B2B, DC-techniek specialist, freelance monteur elektrotechniek',
    subheading:
      'Een extra paar handen met vakkennis wanneer uw project het vraagt: dat is wat onze freelance-projectondersteuning biedt. Wij springen bij op industriële projecten, DC-techniek, BESS, PV en laadinfrastructuur — gediplomeerd en met eigen gereedschap.',
    benefits: [
      'Flexibele inzet per dag, week of projectfase',
      'Gediplomeerde elektricien met eigen gereedschap en PBM',
      'Ervaring met industriële en zakelijke projecten',
      'Direct productief zonder lange inwerktijd',
      'Werkt onder uw leiding of zelfstandig met rapportage',
      'Heldere uurtarieven en duidelijke afspraken',
    ],
    sections: [
      {
        id: 'inzet',
        heading: 'Waar wij u mee kunnen ontzorgen',
        paragraphs: [
          'Denk aan piekbelasting op uw project, vakanties of ziekte in uw team, of specialistische werkzaamheden waarvoor u tijdelijk extra capaciteit nodig heeft. Wij schuiven in op uw project met de ervaring die daarvoor nodig is.',
          'Ook voor specifieke nichekennis — DC-techniek, batterijopslag, laadinfrastructuur of PLC — kunt u ons inhuren zonder dat u zelf specialisten in dienst hoeft te nemen.',
        ],
        bullets: [
          'Industriële installaties en bedrijfshallen',
          'DC-techniek en industriële bussystemen',
          'BESS, PV en laadinfrastructuur',
          'Ondersteuning bij inbedrijfstelling en keuringen',
        ],
      },
      {
        id: 'samenwerking',
        heading: 'Werken onder uw regie of zelfstandig',
        paragraphs: [
          'U bepaalt de vorm van samenwerking: werken onder uw uitvoering, zelfstandig een afgebakende taak oppakken, of als verlengstuk van uw eigen team met rapportage aan uw projectleider.',
          'Wij zijn gewend aan professionele bouwplaatsen, werkvergunningen en LMRA-afspraken, en beschikken over eigen vervoer en gereedschap.',
        ],
      },
      {
        id: 'tarieven',
        heading: 'Transparante afspraken, geen verrassingen',
        paragraphs: [
          'Wij werken met heldere uurtarieven en duidelijke afspraken over reistijd, overwerk en materiaal. U weet vooraf waar u aan toe bent.',
          'Voor langere projecten bieden wij voordeelgunstige dagtarieven. Neem contact op voor een voorstel op maat.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Op welke termijn kunnen jullie beschikbaar zijn?',
        answer:
          'Dat hangt af van onze lopende projecten, maar we streven ernaar om binnen enkele dagen te kunnen schuiven. Voor langere projecten plannen we graag vooruit met u.',
      },
      {
        question: 'Brengen jullie eigen gereedschap en meetapparatuur mee?',
        answer:
          'Ja, wij beschikken over eigen professioneel gereedschap, meetapparatuur en persoonlijke beschermingsmiddelen. U hoeft niets te lenen.',
      },
      {
        question: 'Kunnen jullie ook op basis van een raamcontract werken?',
        answer:
          'Ja, voor bedrijven met regelmatige vraag kunnen wij een raamovereenkomst opstellen met voordeelgunstige tarieven en vaste beschikbaarheid.',
      },
      {
        question: 'Zijn jullie ook beschikbaar buiten de regio?',
        answer:
          'Onze focus ligt op Gelderland en omliggende provincies. Voor langere projecten buiten de regio kunnen we in overleg wel beschikbaar zijn, mits reistijd en logistiek redelijk zijn.',
      },
    ],
  },

  'scope-10-nen-1010-nen-3140-inspecties': {
    metaTitle: 'Scope 10 & NEN 3140 inspectie | ElektRickificatie',
    metaDescription:
      'Opleverings- en veiligheidskeuringen, afkeurpunten uit Scope 10 vakkundig hersteld en meetrapportages. Snel opgelost door specialisten. Vraag advies.',
    keywords:
      'Scope 10 inspectie, NEN 1010 keuring, NEN 3140 inspectie, Scope 10 afkeurpunten herstellen, elektrische veiligheidskeuring, installatiekeuring bedrijf',
    subheading:
      'Een afkeuring op een Scope 10-inspectie of een constatering tijdens een NEN 3140-keuring legt uw bedrijfsvoering stil. Wij herstellen afkeurpunten snel en vakkundig, leveren meetrapportages en zorgen dat uw installatie weer de norm haalt.',
    benefits: [
      'Snel herstel van Scope 10-afkeurpunten',
      'Volledige NEN 1010- en NEN 3140-toetsing',
      'Opleveringskeuring bij nieuwbouw of verbouwing',
      'Meetrapportages ter onderbouwing richting keurder',
      'Coördinatie met uw inspectie-instelling',
      'Herstel met minimale productieonderbreking',
    ],
    sections: [
      {
        id: 'scope-10',
        heading: 'Wat betekent een Scope 10-afkeuring?',
        paragraphs: [
          'Scope 10 is een veelgebruikte inspectiemethode voor bestaande elektrische installaties, met genummerde aandachtspunten. Een afkeuring betekent dat een of meer punten niet aan de norm voldoen en hersteld moeten worden om veilig te kunnen blijven werken.',
          'Wij analyseren het inspectierapport, lokaliseren de afkeurpunten in uw installatie en herstellen ze met de juiste materialen en methoden. Na herstel ontvangt u een meetrapport waarmee u de herinspectie in kunt.',
        ],
        bullets: [
          'Analyse van het Scope 10-inspectierapport',
          'Lokaliseren en herstellen van afkeurpunten',
          'Meetrapportage na herstel',
          'Coördinatie met de herinspectie',
        ],
      },
      {
        id: 'nen-normen',
        heading: 'NEN 1010 en NEN 3140 in de praktijk',
        paragraphs: [
          'NEN 1010 beschrijft hoe een elektrische installatie aangelegd moet zijn; NEN 3140 beschrijft hoe u deze veilig exploiteert, onderhoudt en keurt. Voor bedrijven is NEN 3140 onderdeel van de Arbowet-verplichtingen.',
          'Wij toetsen uw installatie aan beide normen, doen de benodigde metingen en rapporteren helder wat er klopt en wat er verbeterd moet worden.',
        ],
      },
      {
        id: 'preventie',
        heading: 'Voorkomen is beter dan afkeuren',
        paragraphs: [
          'Met periodieke inspectie en preventief onderhoud voorkomt u dat afkeurpunten zich oplopen en dat uw installatie plotseling stilgelegd wordt. Wij stellen samen met u een inspectie- en onderhoudsplan op.',
          'Zo zit u altijd goed bij verzekeringskeuringen, Arbo-inspecties en eventuele audits van uw afnemers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe snel kunnen jullie afkeurpunten herstellen?',
        answer:
          'Dat hangt af van het aantal en de aard van de punten, maar wij plannen Scope 10-herstel met prioriteit in. Bij productiekritische installaties doen wij onze uiterste best om snel ter plaatse te zijn.',
      },
      {
        question: 'Mag de installatie blijven draaien tijdens herstel?',
        answer:
          'Soms wel, soms niet — dat hangt af van het soort afkeurpunt. Wij geven vooraf aan wat er nodig is en plannen de stilstand zó dat de overlast voor u minimaal is.',
      },
      {
        question: 'Werken jullie samen met inspectie-instellingen?',
        answer:
          'Ja, wij werken regelmatig samen met inspectie-instellingen en leveren meetrapportages in het formaat dat zij verwachten, zodat de herinspectie vlot loopt.',
      },
      {
        question: 'Wat kost een volledige NEN 3140-keuring?',
        answer:
          'Dat hangt af van de grootte en complexiteit van uw installatie. Wij maken vooraf een heldere prijsindicatie op basis van het aantal verdeelkasten en kringen.',
      },
    ],
  },

  'aardpen-slaan-elektrotechnische-metingen': {
    metaTitle: 'Aardpen slaan & elektro metingen | ElektRickificatie',
    metaDescription:
      'Aardverspreidings-, isolatie- en impedantiemetingen, aardlekschakelaartesten en vermogensanalyse. Vakkundig uitgevoerd en gerapporteerd. Plan meting.',
    keywords:
      'aardpen slaan, aardverspreidingsmeting, aardingsvoorziening aanleggen, isolatieweerstand meten, aardlek testen, netkwaliteit meting elektricien',
    subheading:
      'Een goede aarding is het fundament van elke veilige installatie, en metingen vertellen u of dat fundament klopt. Wij slaan aardpennen, leggen aardingsvoorzieningen aan en doen de bijbehorende metingen volgens de norm.',
    benefits: [
      'Aardpennen slaan met professionele materiaalkeuze',
      'Aardverspreidingsmeting met erkende methoden',
      'Isolatie-, impedantie- en aardlekmetingen',
      'Netkwaliteits- en vermogensanalyse',
      'Meetrapportage volgens de geldende normen',
      'Advies bij verbetering van uw aardingsysteem',
    ],
    sections: [
      {
        id: 'aarding',
        heading: 'Waarom een goede aarding zo belangrijk is',
        paragraphs: [
          'De aarding zorgt ervoor dat bij een fout in uw installatie de stroom een veilige weg volgt en de beveiliging aanslaat. Zonder goede aarding slaat uw aardlek niet of te laat aan, met alle risico’s van dien.',
          'Wij slaan aardpennen op de juiste diepte en locatie, verbinden ze met de hoofdaardedrail en meten de aardverspreidingsweerstand om te bevestigen dat de waarde binnen de norm ligt.',
        ],
        bullets: [
          'Aardpennen in de juiste grondlaag geslagen',
          'Correcte verbinding met de hoofdaardedrail',
          'Aardverspreidingsmeting met rapportage',
          'Advies bij onvoldoende aardingswaarde',
        ],
      },
      {
        id: 'metingen',
        heading: 'Welke metingen doen wij?',
        paragraphs: [
          'Naast aardverspreiding meten wij isolatieweerstand, circuitimpedantie, aardlooptesttijden en belastingsstromen. Bij zakelijke installaties doen wij ook netkwaliteitsanalyses met vermogensmetingen.',
          'Alle metingen leggen wij vast in een rapport, nuttig voor keuringen, verzekeringen of als basis voor latere uitbreidingen van uw installatie.',
        ],
        bullets: [
          'Isolatieweerstand per kring',
          'Aardloop- en lusimpedantie',
          'Aardlek- en beveiligingstests',
          'Netkwaliteit en vermogensanalyse (B2B)',
        ],
      },
      {
        id: 'toepassing',
        heading: 'Wanneer zijn deze metingen zinvol?',
        paragraphs: [
          'Bij nieuwbouw en renovatie als onderdeel van de oplevering, bij een verzwaring of uitbreiding van uw installatie, bij terugkerende storingen zonder duidelijke oorzaak of als onderdeel van een periodieke zakelijke keuring.',
          'Wij adviseren welke metingen in uw situatie zinvol zijn en welke niet — eerlijk en zonder onnodige kosten.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe diep wordt een aardpen geslagen?',
        answer:
          'Dat hangt af van de grondsoort en de benodigde weerstandswaarde. Vaak is een paar meter voldoende, maar in droge of rotsachtige grond kan meerdere pennen in serie of een diepere plaatsing nodig zijn.',
      },
      {
        question: 'Kunnen jullie ook meten bij een bestaande installatie zonder graafwerk?',
        answer:
          'Ja, voor veel metingen is geen graafwerk nodig. Voor het slaan van een nieuwe aardpen moet er weliswaar gegraven of geslagen worden, maar wij werken zo minimaal mogelijk ingrijpend.',
      },
      {
        question: 'Wat als de aardingswaarde te hoog is?',
        answer:
          'Dan adviseren wij over verbetering: extra pennen, een aardlint, geleidend materiaal of een andere locatie. Wij leggen de opties en bijbehorende kosten vooraf helder uit.',
      },
      {
        question: 'Kunnen jullie ook netkwaliteit meten bij mijn bedrijf?',
        answer:
          'Ja, met vermogensanalyzers meten wij spanning, harmonischen, cos-phi en piekbelasting over een langere periode. Dat geeft inzicht in uw netkwaliteit en potentieel besparingspotentieel.',
      },
    ],
  },
};
